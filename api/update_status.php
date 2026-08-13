<?php
header('Content-Type: application/json');
require 'db.php';

$input = json_decode(file_get_contents('php://input'), true);
if (!$input) {
    $input = $_POST;
}

$id = $input['id'] ?? null;
$status = $input['status'] ?? null;

if (!$id || !$status || !in_array($status, ['approved', 'rejected'])) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Invalid ID or status"]);
    exit;
}

try {
    $stmt = $pdo->prepare("UPDATE students SET status = :status WHERE id = :id");
    $stmt->execute([
        ':status' => $status,
        ':id' => $id
    ]);
    
    echo json_encode(["success" => true, "message" => "Status updated successfully."]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Database error: " . $e->getMessage()]);
}
?>
