<?php
// backend/includes/session_config.php
if (session_status() === PHP_SESSION_NONE) {
    session_set_cookie_params([
        'lifetime' => 0,       // 0 = หมดอายุเมื่อปิด browser
        'path' => '/',
        'httponly' => true,    // ป้องกัน JS อ่าน cookie (กัน XSS)
        'samesite' => 'Lax'
    ]);
    session_start();
}
?>
