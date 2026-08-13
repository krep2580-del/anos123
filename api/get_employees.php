<?php
header('Content-Type: application/json');
require 'db.php';

try {
    $stmt = $pdo->query("
        SELECT e.id, e.first_name, e.last_name, d.name AS department_name 
        FROM employees e 
        LEFT JOIN departments d ON e.department_id = d.id
        ORDER BY e.id ASC
    ");
    $employees = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode(["status" => "success", "data" => $employees]);
} catch (Exception $e) {
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
?>
