<?php
header('Content-Type: application/json');
require 'db.php';

try {
    // 1. นับจำนวนนักเรียนทั้งหมด
    $stmt1 = $pdo->query("SELECT COUNT(*) AS total FROM students");
    $totalStudents = $stmt1->fetch(PDO::FETCH_ASSOC)['total'];

    // 2. นับจำนวนแยกตามแผนก
    $stmt2 = $pdo->query("
        SELECT d.name AS department_name, COUNT(s.id) AS count 
        FROM departments d 
        LEFT JOIN students s ON d.id = s.department_id 
        GROUP BY d.id
    ");
    $byDepartment = $stmt2->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        "status" => "success",
        "data" => [
            "total_students" => $totalStudents,
            "by_department" => $byDepartment
        ]
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "Database error: " . $e->getMessage()]);
}
?>
