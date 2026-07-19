<?php
declare(strict_types=1);

require dirname(__DIR__, 2) . '/private/app/bootstrap.php';

ini_set('session.use_strict_mode', '1');
session_set_cookie_params([
    'lifetime' => 0,
    'path' => '/admin',
    'secure' => !empty($_SERVER['HTTPS']),
    'httponly' => true,
    'samesite' => 'Strict',
]);
session_start();
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('Referrer-Policy: no-referrer');
header("Content-Security-Policy: default-src 'self'; style-src 'self' 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'");

function e(mixed $value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

$configFile = dirname(__DIR__, 2) . '/private/admin.json';
$config = is_file($configFile) ? json_decode((string) file_get_contents($configFile), true) : [];
$passwordHash = is_array($config) ? (string) ($config['passwordHash'] ?? '') : '';
$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = (string) ($_POST['action'] ?? '');
    if ($action === 'login') {
        $lockedUntil = (int) ($_SESSION['locked_until'] ?? 0);
        if ($lockedUntil > time()) {
            $error = 'Too many attempts. Try again in 15 minutes.';
        } elseif ($passwordHash !== '' && password_verify((string) ($_POST['password'] ?? ''), $passwordHash)) {
            session_regenerate_id(true);
            $_SESSION['admin'] = true;
            $_SESSION['attempts'] = 0;
            $_SESSION['csrf'] = bin2hex(random_bytes(24));
            header('Location: /admin/');
            exit;
        } else {
            $_SESSION['attempts'] = (int) ($_SESSION['attempts'] ?? 0) + 1;
            if ($_SESSION['attempts'] >= 5) {
                $_SESSION['locked_until'] = time() + 900;
            }
            $error = 'Invalid password.';
        }
    } elseif (!empty($_SESSION['admin'])) {
        if (!hash_equals((string) ($_SESSION['csrf'] ?? ''), (string) ($_POST['csrf'] ?? ''))) {
            http_response_code(403);
            exit('Invalid request.');
        }
        if ($action === 'logout') {
            $_SESSION = [];
            session_destroy();
            header('Location: /admin/');
            exit;
        }
        try {
            $db = vm_db();
            if ($action === 'status') {
                vm_update_order_status($db, (int) ($_POST['orderId'] ?? 0), (string) ($_POST['status'] ?? ''));
            } elseif ($action === 'product') {
                vm_update_product(
                    $db,
                    (string) ($_POST['productId'] ?? ''),
                    (int) ($_POST['price'] ?? -1),
                    (int) ($_POST['stock'] ?? -1),
                    isset($_POST['active'])
                );
            } elseif ($action === 'password') {
                $newPassword = (string) ($_POST['newPassword'] ?? '');
                if (!password_verify((string) ($_POST['currentPassword'] ?? ''), $passwordHash)) {
                    throw new InvalidArgumentException('Current password is incorrect.');
                }
                if (strlen($newPassword) < 12 || $newPassword !== (string) ($_POST['confirmPassword'] ?? '')) {
                    throw new InvalidArgumentException('New passwords must match and contain at least 12 characters.');
                }
                $temporary = $configFile . '.tmp';
                file_put_contents($temporary, json_encode(['passwordHash' => password_hash($newPassword, PASSWORD_DEFAULT)], JSON_THROW_ON_ERROR), LOCK_EX);
                chmod($temporary, 0600);
                rename($temporary, $configFile);
            }
            header('Location: /admin/');
            exit;
        } catch (InvalidArgumentException $exception) {
            $error = $exception->getMessage();
        }
    }
}

$isAdmin = !empty($_SESSION['admin']);
$orders = $isAdmin ? vm_list_orders(vm_db()) : [];
$products = $isAdmin ? vm_list_products(vm_db()) : [];
$csrf = (string) ($_SESSION['csrf'] ?? '');
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Vibing Mantra Admin</title>
  <style>
    body{margin:0;background:#f7f1e8;color:#472f24;font:15px system-ui,sans-serif}.wrap{max-width:1180px;margin:auto;padding:32px 20px}h1,h2{font-family:Georgia,serif}.card{background:#fff;border:1px solid #e6d8ca;border-radius:18px;padding:20px;margin:18px 0;box-shadow:0 8px 24px #472f2410}.login{max-width:420px;margin:12vh auto}input,select,button{font:inherit;padding:10px 12px;border:1px solid #d8c6b8;border-radius:10px}button{background:#472f24;color:#fff;cursor:pointer}table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:10px;border-bottom:1px solid #eee;vertical-align:top}.grid{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr))}.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.muted{color:#806d63;font-size:13px}.error{background:#fee2e2;color:#991b1b;padding:10px;border-radius:10px}.right{float:right}@media(max-width:700px){table{display:block;overflow:auto}.right{float:none}}
  </style>
</head>
<body>
<main class="wrap">
<?php if (!$isAdmin): ?>
  <section class="card login">
    <h1>Vibing Mantra Admin</h1>
    <p class="muted">Orders, inventory, and catalog pricing.</p>
    <?php if ($error): ?><p class="error"><?= e($error) ?></p><?php endif; ?>
    <form method="post">
      <input type="hidden" name="action" value="login">
      <label>Admin password<br><input type="password" name="password" required autocomplete="current-password"></label>
      <button type="submit">Sign in</button>
    </form>
  </section>
<?php else: ?>
  <form method="post" class="right"><input type="hidden" name="action" value="logout"><input type="hidden" name="csrf" value="<?= e($csrf) ?>"><button>Sign out</button></form>
  <h1>Vibing Mantra Commerce</h1>
  <?php if ($error): ?><p class="error"><?= e($error) ?></p><?php endif; ?>

  <details class="card">
    <summary><strong>Change admin password</strong></summary>
    <form method="post" class="row" style="margin-top:14px"><input type="hidden" name="action" value="password"><input type="hidden" name="csrf" value="<?= e($csrf) ?>"><input name="currentPassword" type="password" required autocomplete="current-password" placeholder="Current password"><input name="newPassword" type="password" required minlength="12" autocomplete="new-password" placeholder="New password"><input name="confirmPassword" type="password" required minlength="12" autocomplete="new-password" placeholder="Confirm new password"><button>Change password</button></form>
  </details>

  <h2>Products</h2>
  <div class="grid">
  <?php foreach ($products as $product): ?>
    <form method="post" class="card">
      <input type="hidden" name="action" value="product"><input type="hidden" name="csrf" value="<?= e($csrf) ?>"><input type="hidden" name="productId" value="<?= e($product['id']) ?>">
      <strong><?= e($product['name']) ?></strong><p class="muted"><?= e($product['category']) ?></p>
      <div class="row"><label>Price ₹<input name="price" type="number" min="0" value="<?= e($product['price']) ?>" required></label><label>Stock <input name="stock" type="number" min="0" value="<?= e($product['stock']) ?>" required></label><label><input name="active" type="checkbox" <?= $product['active'] ? 'checked' : '' ?>> Active</label><button>Save</button></div>
    </form>
  <?php endforeach; ?>
  </div>

  <h2>Recent orders</h2>
  <?php if (!$orders): ?><div class="card">No orders yet.</div><?php endif; ?>
  <?php foreach ($orders as $order): ?>
    <article class="card">
      <div class="row"><h3><?= e($order['order_number']) ?></h3><strong>₹<?= e($order['total']) ?></strong><span class="muted"><?= e($order['created_at']) ?></span></div>
      <p><strong><?= e($order['first_name'] . ' ' . $order['last_name']) ?></strong> · <?= e($order['email']) ?> · <?= e($order['phone']) ?><br><?= e($order['address_1']) ?> <?= e($order['address_2']) ?>, <?= e($order['city']) ?>, <?= e($order['state']) ?> <?= e($order['postal_code']) ?></p>
      <ul><?php foreach ($order['items'] as $item): ?><li><?= e($item['product_name']) ?> × <?= e($item['quantity']) ?> — ₹<?= e($item['line_total']) ?></li><?php endforeach; ?></ul>
      <?php if ($order['gift_note']): ?><p><strong>Gift note:</strong> <?= e($order['gift_note']) ?></p><?php endif; ?>
      <form method="post" class="row"><input type="hidden" name="action" value="status"><input type="hidden" name="csrf" value="<?= e($csrf) ?>"><input type="hidden" name="orderId" value="<?= e($order['id']) ?>"><select name="status"><?php foreach (VM_ORDER_STATUSES as $status): ?><option value="<?= e($status) ?>" <?= $order['status'] === $status ? 'selected' : '' ?>><?= e(ucfirst($status)) ?></option><?php endforeach; ?></select><button>Update status</button><span class="muted">Payment: cash on delivery</span></form>
    </article>
  <?php endforeach; ?>
<?php endif; ?>
</main>
</body>
</html>
