<?php
require_once '../includes/session_config.php';
require_once '../includes/db_connect.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = $_POST['username'] ?? '';
    $password = $_POST['password'] ?? '';

    $response = callApi('login.php', 'POST', [
        'username' => $username,
        'password' => $password
    ]);

    if (isset($response['success']) && $response['success'] === true) {
        // ตั้งค่า Session เพื่อระบุว่าเข้าสู่ระบบสำเร็จแล้ว
        $_SESSION['admin_logged_in'] = true;
        $_SESSION['admin_username'] = $username;
        $_SESSION['role'] = $response['role'] ?? 'user';
        
        // Set cookie for frontend JS to read (valid for session only, 0 = expire on browser close)
        setcookie("is_logged_in", "true", 0, "/");

        if ($_SESSION['role'] === 'admin') {
            header("Location: ../dashboard.php");
        } else {
            header("Location: http://localhost:8080/#contact");
        }
    } else {
        // กลับไปหน้า Login พร้อมส่ง Error กลับไปแสดง
        $errorMsg = $response['message'] ?? 'Login failed. Please try again.';
        header("Location: ../login.php?error=" . urlencode($errorMsg));
    }
    exit;
}
header("Location: ../login.php");
?>
