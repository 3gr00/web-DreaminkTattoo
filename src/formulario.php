<?php
// Si quieres procesar el formulario en este mismo archivo:
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $nombre = $_POST["nombre"];
    $email = $_POST["email"];
    $descripcion = $_POST["descripcion"];

    // Aquí puedes guardar en BD, enviar correo, etc.
    echo "<h2>Gracias, $nombre. Hemos recibido tu solicitud.</h2>";
    exit;
}
?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Formulario de tatuaje</title>
</head>
<body>

<h1>Formulario para tatuarte</h1>

<form action="formulario.php" method="POST">
    <label>Nombre:</label><br>
    <input type="text" name="nombre" required><br><br>

    <label>Email:</label><br>
    <input type="email" name="email" required><br><br>

    <label>Describe tu idea:</label><br>
    <textarea name="descripcion" rows="5" required></textarea><br><br>

    <button type="submit">Enviar solicitud</button>
</form>

</body>
</html>
