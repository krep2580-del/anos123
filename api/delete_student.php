<?php
header('Content-Type: application/json');
require 'db.php';

$input = json_decode(file_get_contents('php://input'), true);
if (!$input) {
    $input = $_POST;
}

$id = $input['id'] ?? $_GET['id'] ?? '';

if (empty($id)) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Student ID is required."]);
    exit;
}

try {
    $stmt = $pdo->prepare("DELETE FROM students WHERE id = :id");
    $stmt->execute([':id' => $id]);
    
    echo json_encode(["success" => true, "message" => "Student deleted successfully"]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Database error: " . $e->getMessage()]);
}
?>
