<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, PUT, POST, DELETE, OPTIONS, post, get');
header('Access-Control-Max-Age: 3600');
header('Access-Control-Allow-Headers: Origin, Content-Type, X-Auth-Token');
header('Access-Control-Allow-Credentials: true');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    // Return 200 OK for preflight requests
    http_response_code(200);
    exit;
}

// Your NASA API key
$apiKey = '&apikey=2a8aca86';

// Get the date parameter from the request
$date = isset($_GET['date']) ? $_GET['date'] : null;

// The endpoint for the NASA Photo of the Day API
$url = "https://www.omdbapi.com/?t=" . $apiKey . ($date ? "&date=" . $date : "");

// Initialize cURL session
$ch = curl_init($url);

// Set cURL options
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Content-Type: application/json'
]);

// Execute the request
$response = curl_exec($ch);

// Check for errors
if ($response === false) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to fetch data from NASA API']);
} else {
    // Set the response content type to JSON
    header('Content-Type: application/json');
    echo json_encode($response);
}

// Close the cURL session
curl_close($ch);
?>