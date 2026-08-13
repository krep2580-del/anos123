<?php
$host = 'mysql';
$db = 'department';
$user = 'admin';
$pass = 'admin123';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$db;charset=utf8", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // Ensure schema compatibility for older database instances.
    $columns = $pdo->query("SHOW COLUMNS FROM students")->fetchAll(PDO::FETCH_COLUMN);
    if (!in_array('phone', $columns, true)) {
        $pdo->exec("ALTER TABLE students ADD COLUMN phone VARCHAR(20) NULL AFTER email");
    }
    if (!in_array('status', $columns, true)) {
        $pdo->exec("ALTER TABLE students ADD COLUMN status ENUM('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending' AFTER department_id");
    }
} catch (PDOException $e) {
    die(json_encode(["error" => "Database connection failed: " . $e->getMessage()]));
}
?>
