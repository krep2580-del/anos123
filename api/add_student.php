<?php
header('Content-Type: application/json');
require 'db.php';

// รับค่าจาก POST body (รองรับทั้ง JSON และ Form-data)
$input = json_decode(file_get_contents('php://input'), true);
if (!$input) {
    $input = $_POST;
}

$firstName = trim((string)($input['first_name'] ?? ''));
$lastName = trim((string)($input['last_name'] ?? ''));
$email = trim((string)($input['email'] ?? ''));
$phone = trim((string)($input['phone'] ?? ''));
$departmentId = $input['department_id'] ?? '';
$status = $input['status'] ?? 'pending';

// ตรวจสอบค่าว่าง
if (empty($firstName) || empty($lastName) || empty($departmentId)) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "First name, last name, and department are required."]);
    exit;
}

try {
    $stmt = $pdo->prepare("INSERT INTO students (first_name, last_name, email, phone, department_id, status) VALUES (:fn, :ln, :em, :phone, :dept, :status)");
    $stmt->execute([
        ':fn' => $firstName,
        ':ln' => $lastName,
        ':em' => $email,
        ':phone' => $phone !== '' ? $phone : null,
        ':dept' => $departmentId,
        ':status' => in_array($status, ['pending', 'approved', 'rejected'], true) ? $status : 'pending'
    ]);
    
    echo json_encode([
        "success" => true, 
        "message" => "Student added successfully", 
        "id" => $pdo->lastInsertId()
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Database error: " . $e->getMessage()]);
}
?>
