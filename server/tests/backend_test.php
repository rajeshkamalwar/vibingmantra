<?php
declare(strict_types=1);

putenv('VM_DB_PATH=' . sys_get_temp_dir() . '/vibingmantra-test-' . bin2hex(random_bytes(4)) . '.sqlite');
require dirname(__DIR__) . '/private/app/bootstrap.php';

$db = vm_db();
$products = vm_list_products($db);
assert(count($products) === 12);

$order = vm_create_order($db, [
    'email' => 'customer@example.com',
    'firstName' => 'Asha',
    'lastName' => 'Shah',
    'phone' => '+91 98765 43210',
    'address1' => '12 Temple Road',
    'address2' => '',
    'city' => 'Mumbai',
    'state' => 'Maharashtra',
    'postalCode' => '400001',
    'giftNote' => '',
    'ritualWrapping' => false,
    'items' => [['productId' => 'moonlit-sandalwood-candle', 'quantity' => 2]],
]);

assert(str_starts_with($order['orderNumber'], 'VM-'));
assert($order['subtotal'] === 1598);
assert($order['shipping'] === 0);
assert($order['total'] === 1598);
assert($order['paymentMethod'] === 'cod');

$remaining = vm_list_products($db);
$candle = array_values(array_filter($remaining, fn(array $product) => $product['id'] === 'moonlit-sandalwood-candle'))[0];
assert($candle['stock'] === 98);

try {
    vm_create_order($db, [
        'email' => 'invalid',
        'items' => [['productId' => 'missing', 'quantity' => 1]],
    ]);
    assert(false, 'Invalid checkout must be rejected');
} catch (InvalidArgumentException) {
}

echo "backend checks passed\n";
