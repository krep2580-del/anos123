<?php 
require_once 'includes/db_connect.php';
include_once 'includes/header.php'; 

$isEdit = false;
$id = $_GET['id'] ?? '';
$student = [
    'first_name' => '',
    'last_name' => '',
    'email' => '',
    'department_id' => ''
];

// ดึงแผนกมาใส่ Dropdown
$deptResponse = callApi('get_departments.php');
$departments = $deptResponse['status'] === 'success' ? $deptResponse['data'] : [];

// ถ้าโหมด Edit ให้ดึงข้อมูลเดิม
if ($id) {
    $isEdit = true;
    $stuResponse = callApi('get_students.php');
    if (isset($stuResponse['status']) && $stuResponse['status'] === 'success') {
        foreach ($stuResponse['data'] as $s) {
            if ($s['id'] == $id) {
                $student = $s;
                break;
            }
        }
    }
}
?>

<div class="card shadow" style="max-width: 600px; margin: auto;">
    <div class="card-header">
        <h5 class="mb-0 text-white"><?php echo $isEdit ? 'Edit Student' : 'Add New Student'; ?></h5>
    </div>
    <div class="card-body">
        <form action="handlers/save_student.php" method="POST">
            <?php if ($isEdit): ?>
                <input type="hidden" name="id" value="<?php echo htmlspecialchars($id); ?>">
            <?php endif; ?>
            
            <div class="mb-3">
                <label class="form-label">First Name</label>
                <input type="text" name="first_name" class="form-control" required value="<?php echo htmlspecialchars($student['first_name']); ?>">
            </div>
            
            <div class="mb-3">
                <label class="form-label">Last Name</label>
                <input type="text" name="last_name" class="form-control" required value="<?php echo htmlspecialchars($student['last_name']); ?>">
            </div>

            <div class="mb-3">
                <label class="form-label">Email</label>
                <input type="email" name="email" class="form-control" required value="<?php echo htmlspecialchars($student['email']); ?>">
            </div>

            <div class="mb-3">
                <label class="form-label">Department</label>
                <select name="department_id" class="form-select" required>
                    <option value="" disabled <?php echo empty($student['department_id']) ? 'selected' : ''; ?>>Select a department...</option>
                    <?php foreach ($departments as $dept): ?>
                        <option value="<?php echo htmlspecialchars($dept['id']); ?>" <?php echo ($student['department_id'] == $dept['id']) ? 'selected' : ''; ?>>
                            <?php echo htmlspecialchars($dept['name']); ?>
                        </option>
                    <?php endforeach; ?>
                </select>
            </div>

            <div class="d-flex justify-content-between">
                <a href="students.php" class="btn btn-secondary">Cancel</a>
                <button type="submit" class="btn btn-primary">Save</button>
            </div>
        </form>
    </div>
</div>

<?php include_once 'includes/footer.php'; ?>
