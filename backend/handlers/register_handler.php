<?php
require_once '../includes/session_config.php';
require_once '../includes/db_connect.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = $_POST['username'] ?? '';
    $password = $_POST['password'] ?? '';
    $confirm_password = $_POST['confirm_password'] ?? '';

    // เรียกไปที่ API เพื่อทำการ Register
    $response = callApi('register.php', 'POST', [
        'username' => $username,
        'password' => $password,
        'confirm_password' => $confirm_password
    ]);

    if (isset($response['success']) && $response['success'] === true) {
        // ถ้ายิง API สำเร็จ ส่งไปที่ login พร้อม parameter
        header("Location: ../login.php?registered=1");
    } else {
        // ถ้ายิง API ไม่สำเร็จ ส่ง error กลับไปหน้าสมัคร
        $errorMsg = $response['message'] ?? 'Registration failed.';
        header("Location: ../register.php?error=" . urlencode($errorMsg));
    }
    exit;
}
header("Location: ../register.php");
?>
