USE department;

CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    phone VARCHAR(20) NULL,
    department_id INT NOT NULL,
    status ENUM('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE CASCADE
);

-- Insert dummy data
INSERT INTO students (first_name, last_name, email, phone, department_id, status) VALUES 
('Nadech', 'Kugimiya', 'nadech@example.com', '0811111111', 1, 'approved'),
('Mario', 'Maurer', 'mario@example.com', '0822222222', 2, 'pending'),
('Davika', 'Hoorne', 'davika@example.com', '0833333333', 3, 'approved'),
('Baifern', 'Pimchanok', 'baifern@example.com', '0844444444', 4, 'rejected'),
('Urussaya', 'Sperbund', 'yaya@example.com', '0855555555', 1, 'pending');
