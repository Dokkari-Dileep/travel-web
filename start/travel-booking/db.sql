

USE travel_booking;

CREATE TABLE bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(15),
    age INT,
    occupation VARCHAR(100),
    address VARCHAR(255),
    location VARCHAR(100),
    guest INT,
    arrivals DATE,
    leaving DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

