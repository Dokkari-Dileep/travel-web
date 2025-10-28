<?php
$servername = "localhost";
$username = "root";      // default MySQL user in XAMPP
$password = "";          // default = empty
$dbname = "travel_booking";

// connect
$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$name = $_POST['name'];
$email = $_POST['email'];
$phone = $_POST['phone'];
$age = $_POST['age'];
$occupation = $_POST['occupation'];
$address = $_POST['address'];
$location = $_POST['location'];
$guest = $_POST['guest'];
$arrivals = $_POST['arrivals'];
$leaving = $_POST['leaving'];

// insert
$sql = "INSERT INTO bookings (name, email, phone, age, occupation, address, location, guest, arrivals, leaving)
        VALUES ('$name', '$email', '$phone', '$age', '$occupation', '$address', '$location', '$guest', '$arrivals', '$leaving')";

if ($conn->query($sql) === TRUE) {
    echo "<script>alert('Booking Successful!'); window.location.href='form.html';</script>";
} else {
    echo "Error: " . $sql . "<br>" . $conn->error;
}

$conn->close();
?>