<?php
header('Content-Type: application/json');
require 'db.php';

try {
    // ดึงข้อมูลนักเรียนพร้อมชื่อแผนก
    $stmt = $pdo->query("
        SELECT s.id, s.first_name, s.last_name, s.email, s.phone, s.status, d.name AS department_name, s.department_id 
        FROM students s 
        LEFT JOIN departments d ON s.department_id = d.id
        ORDER BY s.id ASC
    ");
    $students = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    // ส่งค่ากลับเป็น JSON
    echo json_encode(["status" => "success", "data" => $students]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "Database error: " . $e->getMessage()]);
}
?>
