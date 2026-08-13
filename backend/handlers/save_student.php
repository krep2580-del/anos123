<?php
require_once '../includes/db_connect.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $id = $_POST['id'] ?? '';
    $data = [
        'first_name' => $_POST['first_name'] ?? '',
        'last_name' => $_POST['last_name'] ?? '',
        'email' => $_POST['email'] ?? '',
        'department_id' => $_POST['department_id'] ?? ''
    ];

    if ($id) {
        $data['id'] = $id;
        $response = callApi('update_student.php', 'POST', $data);
    } else {
        $response = callApi('add_student.php', 'POST', $data);
    }

    if (isset($response['success']) && $response['success']) {
        header("Location: ../students.php?msg=" . urlencode($response['message']));
    } else {
        header("Location: ../students.php?error=" . urlencode($response['message'] ?? 'Failed to save student.'));
    }
    exit;
}
header("Location: ../students.php");
?>
