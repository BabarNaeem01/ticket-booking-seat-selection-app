CREATE DATABASE IF NOT EXISTS assignment3_app8;
USE assignment3_app8;

CREATE TABLE IF NOT EXISTS seats (
  id INT AUTO_INCREMENT PRIMARY KEY,
  label VARCHAR(10) NOT NULL,
  status ENUM('available', 'booked') NOT NULL
);

INSERT INTO seats (label, status) VALUES
('A1', 'available'),
('A2', 'booked'),
('A3', 'available'),
('A4', 'available'),
('B1', 'available'),
('B2', 'booked'),
('B3', 'available'),
('B4', 'available');
