USE department;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'user') NOT NULL DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default admin user: username = admin, password = 123456
INSERT INTO users (username, password, role) 
VALUES ('admin', '$2y$10$QfAO4HCK6BRWj42dNnff/eMFCnoMal.C/2QEg4s9XHAb59BZM1qCm', 'admin');

-- Insert default regular user: username = user, password = 123456
INSERT INTO users (username, password, role) 
VALUES ('user', '$2y$10$QfAO4HCK6BRWj42dNnff/eMFCnoMal.C/2QEg4s9XHAb59BZM1qCm', 'user');
