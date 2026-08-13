<?php include_once 'includes/header.php'; ?>

<h2 class="mb-4 text-white">Employee Management</h2>
<div class="card shadow">
    <div class="card-header">
        <h5 class="mb-0">Employee List</h5>
    </div>
    <div class="card-body">
        <div class="table-responsive">
        <table class="table table-hover mt-3 align-middle">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Department</th>
                </tr>
            </thead>
            <tbody id="employee-table-body">
                <?php
                    // เรียก API ภายใน (Internal)
                    $apiUrl = "http://api/get_employees.php";
                    $json = @file_get_contents($apiUrl);
                    if ($json !== false) {
                        $response = json_decode($json, true);
                        if (isset($response['status']) && $response['status'] === 'success') {
                            foreach ($response['data'] as $emp) {
                                echo "<tr>";
                                echo "<td>" . htmlspecialchars($emp['id']) . "</td>";
                                echo "<td>" . htmlspecialchars($emp['first_name']) . "</td>";
                                echo "<td>" . htmlspecialchars($emp['last_name']) . "</td>";
                                echo "<td>" . htmlspecialchars($emp['department_name']) . "</td>";
                                echo "</tr>";
                            }
                        } else {
                            echo "<tr><td colspan='4' class='text-center text-danger'>Failed to load data or empty data.</td></tr>";
                        }
                    } else {
                        echo "<tr><td colspan='4' class='text-center text-danger'>Cannot connect to API service.</td></tr>";
                    }
                ?>
            </tbody>
        </table>
        </div>
    </div>
</div>

<?php include_once 'includes/footer.php'; ?>