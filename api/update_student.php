<?php
header('Content-Type: application/json');
require 'db.php';

$input = json_decode(file_get_contents('php://input'), true);
if (!$input) {
    $input = $_POST;
}

$id = $input['id'] ?? '';
$firstName = $input['first_name'] ?? '';
$lastName = $input['last_name'] ?? '';
$email = $input['email'] ?? '';
$departmentId = $input['department_id'] ?? '';

if (empty($id) || empty($firstName) || empty($lastName) || empty($departmentId)) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "ID, first name, last name, and department are required."]);
    exit;
}

try {
    $stmt = $pdo->prepare("UPDATE students SET first_name = :fn, last_name = :ln, email = :em, department_id = :dept WHERE id = :id");
    $stmt->execute([
        ':fn' => $firstName,
        ':ln' => $lastName,
        ':em' => $email,
        ':dept' => $departmentId,
        ':id' => $id
    ]);
    
    echo json_encode(["success" => true, "message" => "Student updated successfully"]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Database error: " . $e->getMessage()]);
}
?>
