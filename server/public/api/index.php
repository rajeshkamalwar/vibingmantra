<?php
declare(strict_types=1);

require dirname(__DIR__, 2) . '/private/app/bootstrap.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');

function respond(int $status, array $body): never
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

try {
    $method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
    $path = '/' . trim((string) ($_SERVER['PATH_INFO'] ?? parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH)), '/');
    $path = preg_replace('#^/api#', '', $path) ?: '/';
    $db = vm_db();

    if ($method === 'GET' && $path === '/health') {
        respond(200, ['status' => 'ok']);
    }
    if ($method === 'GET' && $path === '/products') {
        respond(200, ['products' => vm_list_products($db)]);
    }
    if ($method === 'POST' && $path === '/orders') {
        $length = (int) ($_SERVER['CONTENT_LENGTH'] ?? 0);
        if ($length > 32768) {
            respond(413, ['error' => ['code' => 'PAYLOAD_TOO_LARGE', 'message' => 'Checkout request is too large.']]);
        }
        $raw = file_get_contents('php://input');
        $input = json_decode($raw ?: '', true, 32, JSON_THROW_ON_ERROR);
        if (!is_array($input)) {
            throw new InvalidArgumentException('Checkout data is invalid.');
        }
        respond(201, ['order' => vm_create_order($db, $input)]);
    }
    respond(404, ['error' => ['code' => 'NOT_FOUND', 'message' => 'API route not found.']]);
} catch (InvalidArgumentException | JsonException $error) {
    respond(422, ['error' => ['code' => 'VALIDATION_ERROR', 'message' => $error->getMessage()]]);
} catch (Throwable $error) {
    error_log('Vibing Mantra API error: ' . $error->getMessage());
    respond(500, ['error' => ['code' => 'SERVER_ERROR', 'message' => 'The order service is temporarily unavailable.']]);
}
