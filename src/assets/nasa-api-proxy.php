<?php
function loadEnv(string $file)
{
    if (file_exists($file)) {
        $lines = file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
        foreach ($lines as $line) {
            if (strpos($line, "=") !== false) {
                list($key, $value) = explode("=", $line, 2);
                $key = trim($key);
                $value = trim($value);
                if (
                    !array_key_exists($key, $_SERVER) &&
                    !array_key_exists($key, $_ENV)
                ) {
                    putenv("$key=$value");
                    $_ENV[$key] = $value;
                    $_SERVER[$key] = $value;
                }
            }
        }
    }
}

loadEnv(".env");

$allowedOrigins = [
    "https://frontenddevelopment.tech",
    "https://services.frontenddevelopment.tech",
    "http://localhost:4200",
    "https://localhost",
];
$origin = isset($_SERVER["HTTP_ORIGIN"]) ? $_SERVER["HTTP_ORIGIN"] : null;

if ($origin && in_array($origin, $allowedOrigins)) {
    header("Access-Control-Allow-Origin: " . $origin);
    header("Access-Control-Allow-Credentials: true");
} else {
    header("HTTP/1.1 403 Forbidden");
    echo json_encode(["error" => "Origin not allowed"]);
    exit();
}

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET");
header("Access-Control-Max-Age: 1000");
header(
    "Access-Control-Allow-Headers: Origin, Content-Type, X-Auth-Token , Authorization"
);

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit();
}

// Load API key from environment variable
$apiKey = getenv("NASA_API_KEY");

// Validate and sanitize input
$date = isset($_GET["date"])
    ? filter_var($_GET["date"], FILTER_SANITIZE_STRING)
    : null;
$count = isset($_GET["count"])
    ? filter_var($_GET["count"], FILTER_VALIDATE_INT)
    : null;

// The endpoint for the NASA Photo of the Day API
$url = "https://api.nasa.gov/planetary/apod?api_key=" . $apiKey;

// Add date parameter if provided
if ($date) {
    $url .= "&date=" . $date;
}

// Add count parameter if provided
if ($count) {
    $url .= "&count=" . $count;
}

// Initialize cURL session
$ch = curl_init($url);

// Set cURL options
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ["Content-Type: application/json"]);

// Execute the request
$response = curl_exec($ch);

// Check for errors
if ($response === false) {
    http_response_code(500);
    echo json_encode(["error" => "Failed to fetch data from NASA API"]);
} else {
    // Set the response content type to JSON
    header("Content-Type: application/json");
    echo $response;
}

// Close the cURL session
curl_close($ch);
?>
