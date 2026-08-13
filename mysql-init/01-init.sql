USE department;

CREATE TABLE IF NOT EXISTS departments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS employees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    department_id INT,
    FOREIGN KEY (department_id) REFERENCES departments(id)
);

-- Insert dummy data
INSERT INTO departments (name) VALUES ('HR'), ('IT'), ('Sales'), ('Marketing');

INSERT INTO employees (first_name, last_name, department_id) VALUES 
('Somchai', 'Jaidee', 2),
('Somsri', 'Rakdee', 1),
('Mana', 'Manee', 3),
('Chai', 'Pattana', 2),
('Yaya', 'Urassaya', 4);
