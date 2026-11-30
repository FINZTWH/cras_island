<?php
header("Content-Type: text/plain");

$data = json_decode(file_get_contents("php://input"), true);

$name = $data["name"];
$email = $data["email"];
$subject = $data["subject"];
$message = $data["message"];

$to = "finidiebiogoh242@gmail.com";  // YOUR EMAIL
$fullMessage =
"Name: $name\n".
"Email: $email\n".
"Subject: $subject\n\n".
"Message:\n$message";

$headers = "From: $email";

if (mail($to, $subject, $fullMessage, $headers)) {
    echo "Your message has been sent successfully!";
} else {
    echo "Error sending message!";
}
?>
