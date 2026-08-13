<?php
require_once 'includes/session_config.php';
session_unset();
session_destroy();
// Clear the frontend cookie
setcookie("is_logged_in", "", time() - 3600, "/");

// ถ้าเรียกผ่าน AJAX (เช่นจากหน้าเว็บหลัก)
if (isset($_GET['ajax']) && $_GET['ajax'] == '1') {
    header('Content-Type: application/json');
    header("Access-Control-Allow-Origin: *");
    echo json_encode(["success" => true, "message" => "Logged out"]);
    exit;
}

header("Location: login.php?msg=You have successfully logged out.");
exit;
?>
