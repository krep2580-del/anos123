<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once 'includes/db_connect.php';

$input = json_decode(file_get_contents('php://input'), true);
if (!$input) {
    $input = $_POST;
}

$fullname = trim($input['fullname'] ?? '');
$phone = trim($input['phone'] ?? '');
$email = trim($input['email'] ?? '');
$level = trim($input['level'] ?? '');

if (empty($fullname) || empty($phone) || empty($level)) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "กรุณากรอกข้อมูลที่จำเป็นให้ครบถ้วน"]);
    exit;
}

// Split fullname into first and last name
$nameParts = explode(' ', $fullname, 2);
$firstName = $nameParts[0];
$lastName = $nameParts[1] ?? '';

// Map level to department_id
// We'll call the api to get departments or just map manually for simplicity.
$deptResponse = callApi('get_departments.php');
$departmentId = 1; // Default
if (isset($deptResponse['status']) && $deptResponse['status'] === 'success') {
    foreach ($deptResponse['data'] as $dept) {
        if ($level === 'voc' && stripos($dept['name'], 'ปวช') !== false) {
            $departmentId = $dept['id'];
            break;
        } elseif ($level === 'hvoc' && stripos($dept['name'], 'ปวส') !== false) {
            $departmentId = $dept['id'];
            break;
        } elseif ($level === 'bachelor' && stripos($dept['name'], 'ปริญญา') !== false) {
            $departmentId = $dept['id'];
            break;
        }
    }
}

// Now we need to insert into the database. Wait, backend uses callApi to talk to API.
// Let's call api/enroll.php internally.
$response = callApi('enroll.php', 'POST', [
    'first_name' => $firstName,
    'last_name' => $lastName,
    'email' => $email,
    'phone' => $phone,
    'department_id' => $departmentId
]);

if (isset($response['success'])) {
    if ($response['success']) {
        echo json_encode(["success" => true, "message" => "ส่งใบสมัครสำเร็จ รอการอนุมัติจากเจ้าหน้าที่"]);
    } else {
        http_response_code(400);
        echo json_encode(["success" => false, "message" => $response['message'] ?? 'Enrollment failed']);
    }
} else {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Internal API Error"]);
}
?>
