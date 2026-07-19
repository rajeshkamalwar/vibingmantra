<?php
declare(strict_types=1);

const VM_ORDER_STATUSES = ['pending', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled'];

function vm_db(): PDO
{
    static $db;
    if ($db instanceof PDO) {
        return $db;
    }

    $path = getenv('VM_DB_PATH') ?: dirname(__DIR__) . '/vibingmantra.sqlite';
    $directory = dirname($path);
    if (!is_dir($directory) && !mkdir($directory, 0700, true) && !is_dir($directory)) {
        throw new RuntimeException('Database directory is unavailable.');
    }

    $db = new PDO('sqlite:' . $path, null, null, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
    $db->exec('PRAGMA foreign_keys = ON');
    $db->exec('PRAGMA busy_timeout = 5000');
    vm_migrate($db);
    return $db;
}

function vm_migrate(PDO $db): void
{
    $db->exec(
        'CREATE TABLE IF NOT EXISTS products (
            id TEXT PRIMARY KEY,
            slug TEXT NOT NULL UNIQUE,
            name TEXT NOT NULL,
            category TEXT NOT NULL,
            price INTEGER NOT NULL CHECK(price >= 0),
            stock INTEGER NOT NULL DEFAULT 100 CHECK(stock >= 0),
            active INTEGER NOT NULL DEFAULT 1 CHECK(active IN (0, 1)),
            image TEXT NOT NULL,
            updated_at TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            order_number TEXT NOT NULL UNIQUE,
            email TEXT NOT NULL,
            first_name TEXT NOT NULL,
            last_name TEXT NOT NULL,
            phone TEXT NOT NULL,
            address_1 TEXT NOT NULL,
            address_2 TEXT NOT NULL DEFAULT "",
            city TEXT NOT NULL,
            state TEXT NOT NULL,
            postal_code TEXT NOT NULL,
            gift_note TEXT NOT NULL DEFAULT "",
            ritual_wrapping INTEGER NOT NULL DEFAULT 0,
            subtotal INTEGER NOT NULL,
            shipping INTEGER NOT NULL,
            wrapping INTEGER NOT NULL,
            total INTEGER NOT NULL,
            status TEXT NOT NULL DEFAULT "pending",
            payment_method TEXT NOT NULL DEFAULT "cod",
            created_at TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS order_items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
            product_id TEXT NOT NULL,
            product_name TEXT NOT NULL,
            unit_price INTEGER NOT NULL,
            quantity INTEGER NOT NULL CHECK(quantity > 0),
            line_total INTEGER NOT NULL
        );'
    );

    $seed = require __DIR__ . '/products.php';
    $statement = $db->prepare(
        'INSERT INTO products (id, slug, name, category, price, stock, active, image, updated_at)
         VALUES (:id, :slug, :name, :category, :price, 100, 1, :image, :updated_at)
         ON CONFLICT(id) DO UPDATE SET
           slug = excluded.slug,
           name = excluded.name,
           category = excluded.category,
           image = excluded.image'
    );
    foreach ($seed as $product) {
        $statement->execute($product + ['updated_at' => gmdate(DATE_ATOM)]);
    }
}

function vm_list_products(PDO $db): array
{
    return $db->query(
        'SELECT id, slug, name, category, price, stock, active, image
         FROM products ORDER BY name'
    )->fetchAll();
}

function vm_required_string(array $input, string $key, int $max): string
{
    $value = trim((string) ($input[$key] ?? ''));
    if ($value === '' || mb_strlen($value) > $max) {
        throw new InvalidArgumentException("Invalid {$key}.");
    }
    return $value;
}

function vm_create_order(PDO $db, array $input): array
{
    $email = strtolower(vm_required_string($input, 'email', 254));
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        throw new InvalidArgumentException('Enter a valid email address.');
    }
    $firstName = vm_required_string($input, 'firstName', 80);
    $lastName = vm_required_string($input, 'lastName', 80);
    $phone = vm_required_string($input, 'phone', 24);
    if (!preg_match('/^[0-9+() -]{8,24}$/', $phone)) {
        throw new InvalidArgumentException('Enter a valid phone number.');
    }
    $address1 = vm_required_string($input, 'address1', 160);
    $address2 = trim((string) ($input['address2'] ?? ''));
    $city = vm_required_string($input, 'city', 80);
    $state = vm_required_string($input, 'state', 80);
    $postalCode = vm_required_string($input, 'postalCode', 6);
    if (!preg_match('/^[1-9][0-9]{5}$/', $postalCode)) {
        throw new InvalidArgumentException('Enter a valid six-digit Indian PIN code.');
    }
    $giftNote = trim((string) ($input['giftNote'] ?? ''));
    if (mb_strlen($giftNote) > 500 || mb_strlen($address2) > 160) {
        throw new InvalidArgumentException('Checkout text is too long.');
    }
    $items = $input['items'] ?? null;
    if (!is_array($items) || $items === [] || count($items) > 50) {
        throw new InvalidArgumentException('Your cart is empty or invalid.');
    }

    $quantities = [];
    foreach ($items as $item) {
        $productId = is_array($item) ? (string) ($item['productId'] ?? '') : '';
        $quantity = is_array($item) ? filter_var($item['quantity'] ?? null, FILTER_VALIDATE_INT) : false;
        if (!preg_match('/^[a-z0-9-]{2,100}$/', $productId) || $quantity === false || $quantity < 1 || $quantity > 10) {
            throw new InvalidArgumentException('A cart item is invalid.');
        }
        $quantities[$productId] = ($quantities[$productId] ?? 0) + $quantity;
        if ($quantities[$productId] > 10) {
            throw new InvalidArgumentException('Maximum quantity per product is 10.');
        }
    }

    $db->beginTransaction();
    try {
        $lookup = $db->prepare('SELECT id, name, price, stock FROM products WHERE id = :id AND active = 1');
        $resolved = [];
        $subtotal = 0;
        foreach ($quantities as $productId => $quantity) {
            $lookup->execute(['id' => $productId]);
            $product = $lookup->fetch();
            if (!$product || (int) $product['stock'] < $quantity) {
                throw new InvalidArgumentException('An item is unavailable or out of stock.');
            }
            $lineTotal = (int) $product['price'] * $quantity;
            $subtotal += $lineTotal;
            $resolved[] = $product + ['quantity' => $quantity, 'line_total' => $lineTotal];
        }

        $shipping = $subtotal >= 1499 ? 0 : 99;
        $wrapping = !empty($input['ritualWrapping']) ? 149 : 0;
        $total = $subtotal + $shipping + $wrapping;
        $orderNumber = 'VM-' . gmdate('Ymd') . '-' . strtoupper(bin2hex(random_bytes(3)));
        $insertOrder = $db->prepare(
            'INSERT INTO orders (
                order_number, email, first_name, last_name, phone, address_1, address_2,
                city, state, postal_code, gift_note, ritual_wrapping, subtotal, shipping,
                wrapping, total, status, payment_method, created_at
             ) VALUES (
                :order_number, :email, :first_name, :last_name, :phone, :address_1, :address_2,
                :city, :state, :postal_code, :gift_note, :ritual_wrapping, :subtotal, :shipping,
                :wrapping, :total, "pending", "cod", :created_at
             )'
        );
        $insertOrder->execute([
            'order_number' => $orderNumber,
            'email' => $email,
            'first_name' => $firstName,
            'last_name' => $lastName,
            'phone' => $phone,
            'address_1' => $address1,
            'address_2' => $address2,
            'city' => $city,
            'state' => $state,
            'postal_code' => $postalCode,
            'gift_note' => $giftNote,
            'ritual_wrapping' => $wrapping > 0 ? 1 : 0,
            'subtotal' => $subtotal,
            'shipping' => $shipping,
            'wrapping' => $wrapping,
            'total' => $total,
            'created_at' => gmdate(DATE_ATOM),
        ]);
        $orderId = (int) $db->lastInsertId();
        $insertItem = $db->prepare(
            'INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity, line_total)
             VALUES (:order_id, :product_id, :product_name, :unit_price, :quantity, :line_total)'
        );
        $decrement = $db->prepare('UPDATE products SET stock = stock - :quantity WHERE id = :id AND stock >= :quantity');
        foreach ($resolved as $item) {
            $insertItem->execute([
                'order_id' => $orderId,
                'product_id' => $item['id'],
                'product_name' => $item['name'],
                'unit_price' => $item['price'],
                'quantity' => $item['quantity'],
                'line_total' => $item['line_total'],
            ]);
            $decrement->execute(['quantity' => $item['quantity'], 'id' => $item['id']]);
            if ($decrement->rowCount() !== 1) {
                throw new RuntimeException('Inventory changed during checkout.');
            }
        }
        $db->commit();
        return [
            'orderNumber' => $orderNumber,
            'subtotal' => $subtotal,
            'shipping' => $shipping,
            'wrapping' => $wrapping,
            'total' => $total,
            'status' => 'pending',
            'paymentMethod' => 'cod',
        ];
    } catch (Throwable $error) {
        if ($db->inTransaction()) {
            $db->rollBack();
        }
        throw $error;
    }
}

function vm_list_orders(PDO $db): array
{
    $orders = $db->query('SELECT * FROM orders ORDER BY id DESC LIMIT 100')->fetchAll();
    $items = $db->prepare('SELECT * FROM order_items WHERE order_id = :order_id ORDER BY id');
    foreach ($orders as &$order) {
        $items->execute(['order_id' => $order['id']]);
        $order['items'] = $items->fetchAll();
    }
    return $orders;
}

function vm_update_product(PDO $db, string $id, int $price, int $stock, bool $active): void
{
    if (!preg_match('/^[a-z0-9-]{2,100}$/', $id) || $price < 0 || $price > 1000000 || $stock < 0 || $stock > 100000) {
        throw new InvalidArgumentException('Invalid product update.');
    }
    $statement = $db->prepare(
        'UPDATE products SET price = :price, stock = :stock, active = :active, updated_at = :updated_at WHERE id = :id'
    );
    $statement->execute([
        'price' => $price,
        'stock' => $stock,
        'active' => $active ? 1 : 0,
        'updated_at' => gmdate(DATE_ATOM),
        'id' => $id,
    ]);
}

function vm_update_order_status(PDO $db, int $orderId, string $status): void
{
    if ($orderId < 1 || !in_array($status, VM_ORDER_STATUSES, true)) {
        throw new InvalidArgumentException('Invalid order status.');
    }
    $db->beginTransaction();
    try {
        $order = $db->prepare('SELECT status FROM orders WHERE id = :id');
        $order->execute(['id' => $orderId]);
        $previous = $order->fetchColumn();
        if ($previous === false) {
            throw new InvalidArgumentException('Order not found.');
        }
        if ($status === 'cancelled' && $previous !== 'cancelled') {
            $restore = $db->prepare(
                'UPDATE products
                 SET stock = stock + (SELECT quantity FROM order_items WHERE order_id = :order_id AND product_id = products.id)
                 WHERE id IN (SELECT product_id FROM order_items WHERE order_id = :order_id)'
            );
            $restore->execute(['order_id' => $orderId]);
        } elseif ($previous === 'cancelled' && $status !== 'cancelled') {
            throw new InvalidArgumentException('Cancelled orders cannot be reopened.');
        }
        $update = $db->prepare('UPDATE orders SET status = :status WHERE id = :id');
        $update->execute(['status' => $status, 'id' => $orderId]);
        $db->commit();
    } catch (Throwable $error) {
        if ($db->inTransaction()) {
            $db->rollBack();
        }
        throw $error;
    }
}
