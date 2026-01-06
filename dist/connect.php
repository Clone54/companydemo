<?php
// Enable error reporting
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// Retrieve form data
$Username = $_POST['Username'];
$email = $_POST['email'];
$phone_number = $_POST['phone_number'];
$password = $_POST['password'];

// Hash the password before storing it
$hashed_password = password_hash($password, PASSWORD_DEFAULT);

// Database connection
$conn = new mysqli('localhost', 'root', '', 'test');

// Check connection
if ($conn->connect_error) {
    die('Connection Failed: ' . $conn->connect_error);
}

// Prepare the SQL statement
$stmt = $conn->prepare("INSERT INTO registration (Username, email, phone_number, password) VALUES (?, ?, ?, ?)");
if ($stmt === false) {
    die('Prepare failed: ' . $conn->error);
}

// Bind the parameters (assuming phone_number is an integer; use 'ssss' if it is a string)
$stmt->bind_param("ssis", $Username, $email, $phone_number, $hashed_password);

// Execute the statement
$result = $stmt->execute();

if ($result) {
    echo "Registration Successful";
} else {
    echo "Execute failed: " . $stmt->error;
}

// Close the statement and connection
$stmt->close();
$conn->close();
?>
