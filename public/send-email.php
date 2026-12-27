<?php
// ---- Configuración ----
// A quién le llegan las consultas. Para probar, poné tu correo;
// cuando funcione, cambialo por el de ESPI.
$destinatario = "matiasbiasioli@gmail.com, espi.consultas@gmail.com"; 

header("Content-Type: application/json; charset=utf-8");

// Solo aceptamos envíos del formulario (POST)
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["ok" => false, "error" => "Método no permitido"]);
    exit;
}

// El formulario manda los datos como JSON
$datos = json_decode(file_get_contents("php://input"), true);

// Anti-b
if (!isset($datos["sitio_web"]) || $datos["sitio_web"] !== "") {
    echo json_encode(["ok" => true]); // le decimos "ok" para no darle pistas
    exit;
}

$nombre  = trim($datos["nombre"] ?? "");
$email   = trim($datos["email"] ?? "");
$mensaje = trim($datos["mensaje"] ?? "");

// Validaciones básicas
if ($nombre === "" || $mensaje === "" || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(["ok" => false, "error" => "Datos incompletos o inválidos"]);
    exit;
}

// Sin saltos de línea en el nombre (evita que lo usen para colar encabezados)
$nombre = str_replace(["\r", "\n"], " ", $nombre);

// El remitente es una dirección del propio dominio del sitio (ej: no-reply@tudominio.com)
$dominio   = preg_replace("/^www\./", "", $_SERVER["SERVER_NAME"]);
$remitente = "no-reply@" . $dominio;

// Asunto codificado para que se vean bien las tildes
$asunto = "=?UTF-8?B?" . base64_encode("Nueva consulta desde la web: " . $nombre) . "?=";

$cuerpo = "Nombre: $nombre\n"
        . "Email: $email\n\n"
        . "Mensaje:\n$mensaje\n";

$encabezados = implode("\r\n", [
    "From: ESPI Web <$remitente>",
    "Reply-To: $email", // al tocar "Responder", le contestás al que escribió
    "Content-Type: text/plain; charset=UTF-8",
]);

if (mail($destinatario, $asunto, $cuerpo, $encabezados)) {
    echo json_encode(["ok" => true]);
} else {
    http_response_code(500);
    echo json_encode(["ok" => false, "error" => "No se pudo enviar"]);
}