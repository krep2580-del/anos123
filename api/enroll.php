<?php
header('Content-Type: application/json');
require 'db.php';

$input = json_decode(file_get_contents('php://input'), true);
if (!$input) {
    $input = $_POST;
}

$firstName = trim($input['first_name'] ?? '');
$lastName = trim($input['last_name'] ?? '');
$email = trim($input['email'] ?? '');
$phone = trim($input['phone'] ?? '');
$departmentId = $input['department_id'] ?? 1;

if (empty($firstName) || empty($phone)) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "First name and phone are required."]);
    exit;
}

try {
    $stmt = $pdo->prepare("INSERT INTO students (first_name, last_name, email, phone, department_id, status) VALUES (:fn, :ln, :email, :phone, :dept_id, 'pending')");
    $stmt->execute([
        ':fn' => $firstName,
        ':ln' => $lastName,
        ':email' => $email,
        ':phone' => $phone,
        ':dept_id' => $departmentId
    ]);
    
    echo json_encode(["success" => true, "message" => "Student enrolled successfully."]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Database error: " . $e->getMessage()]);
}
?>
