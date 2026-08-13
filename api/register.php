<?php
header('Content-Type: application/json');
require 'db.php';

$input = json_decode(file_get_contents('php://input'), true);
if (!$input) {
    $input = $_POST;
}

$username = $input['username'] ?? '';
$password = $input['password'] ?? '';
$confirm_password = $input['confirm_password'] ?? '';

// 1. ตรวจสอบข้อมูลเบื้องต้น
if (empty($username) || empty($password)) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "กรุณากรอก Username และ Password"]);
    exit;
}

if (strlen($password) < 6) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร"]);
    exit;
}

if ($password !== $confirm_password) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "รหัสผ่านและยืนยันรหัสผ่านไม่ตรงกัน"]);
    exit;
}

try {
    // 2. เช็คว่ามี username นี้อยู่ในระบบแล้วหรือยัง
    $stmt = $pdo->prepare("SELECT COUNT(*) as count FROM users WHERE username = :usr");
    $stmt->execute([':usr' => $username]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($row['count'] > 0) {
        http_response_code(409); // 409 Conflict
        echo json_encode(["success" => false, "message" => "Username นี้มีผู้ใช้งานแล้ว"]);
        exit;
    }

    // 3. เข้ารหัสรหัสผ่าน (Hash)
    $hashed_password = password_hash($password, PASSWORD_DEFAULT);

    // 4. บันทึกข้อมูล (กำหนด role เป็น user เสมอ)
    $stmtInsert = $pdo->prepare("INSERT INTO users (username, password, role) VALUES (:usr, :pwd, 'user')");
    $result = $stmtInsert->execute([
        ':usr' => $username,
        ':pwd' => $hashed_password
    ]);

    if ($result) {
        http_response_code(201); // 201 Created
        echo json_encode(["success" => true, "message" => "สมัครสมาชิกสำเร็จ"]);
    } else {
        http_response_code(500);
        echo json_encode(["success" => false, "message" => "ไม่สามารถสมัครสมาชิกได้"]);
    }

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Database error: " . $e->getMessage()]);
}
?>
