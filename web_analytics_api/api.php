<?php
include 'db.php';

// Cabeceras CORS esenciales para que React pueda comunicarse con PHP
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

$method = $_SERVER['REQUEST_METHOD'];

// Manejo de la petición OPTIONS (Preflight request de los navegadores)
if ($method == 'OPTIONS') {
    http_response_code(200);
    exit();
}

$input = json_decode(file_get_contents('php://input'), true);

switch ($method) {
    case 'GET':
        if (isset($_GET['id'])) {
            $id = intval($_GET['id']);
            // Usamos prepared statements por seguridad
            $stmt = $conn->prepare("SELECT * FROM empleados WHERE id = ?");
            $stmt->bind_param("i", $id);
            $stmt->execute();
            $result = $stmt->get_result();
            $data = $result->fetch_assoc();
            echo json_encode($data);
        } else {
            $result = $conn->query("SELECT * FROM empleados");
            $empleados = [];
            while ($row = $result->fetch_assoc()) {
                $empleados[] = $row;
            }
            echo json_encode($empleados);
        }
        break;

    case 'POST':
        // Extraemos los datos del JSON (con valores por defecto por si vienen vacíos)
        $nombre = $input['nombre'] ?? '';
        $email = $input['email'] ?? '';
        $telefono = $input['telefono'] ?? null;
        $tipo = $input['tipo'] ?? '';
        $departamento = $input['departamento'] ?? null;
        $puesto = $input['puesto'] ?? null;
        $fecha_contratacion = $input['fecha_contratacion'] ?? null;
        $estado = $input['estado'] ?? 'activo';

        $stmt = $conn->prepare("INSERT INTO empleados (nombre, email, telefono, tipo, departamento, puesto, fecha_contratacion, estado) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
        
        // Las "s" significan que estamos pasando strings
        $stmt->bind_param("ssssssss", $nombre, $email, $telefono, $tipo, $departamento, $puesto, $fecha_contratacion, $estado);
        
        if ($stmt->execute()) {
            echo json_encode(["message" => "Empleado agregado exitosamente"]);
        } else {
            http_response_code(500);
            echo json_encode(["error" => "Error al agregar: " . $stmt->error]);
        }
        break;

    case 'PUT':
        if (!isset($_GET['id'])) {
            http_response_code(400);
            echo json_encode(["error" => "ID no proporcionado"]);
            break;
        }
        $id = intval($_GET['id']);
        $nombre = $input['nombre'] ?? '';
        $email = $input['email'] ?? '';
        $telefono = $input['telefono'] ?? null;
        $tipo = $input['tipo'] ?? '';
        $departamento = $input['departamento'] ?? null;
        $puesto = $input['puesto'] ?? null;
        $fecha_contratacion = $input['fecha_contratacion'] ?? null;
        $estado = $input['estado'] ?? 'activo';

        $stmt = $conn->prepare("UPDATE empleados SET nombre=?, email=?, telefono=?, tipo=?, departamento=?, puesto=?, fecha_contratacion=?, estado=? WHERE id=?");
        // Las 8 "s" son strings, la "i" final es el id que es integer
        $stmt->bind_param("ssssssssi", $nombre, $email, $telefono, $tipo, $departamento, $puesto, $fecha_contratacion, $estado, $id);
        
        if ($stmt->execute()) {
            echo json_encode(["message" => "Empleado actualizado exitosamente"]);
        } else {
            http_response_code(500);
            echo json_encode(["error" => "Error al actualizar: " . $stmt->error]);
        }
        break;

    case 'DELETE':
        if (!isset($_GET['id'])) {
            http_response_code(400);
            echo json_encode(["error" => "ID no proporcionado"]);
            break;
        }
        $id = intval($_GET['id']);
        $stmt = $conn->prepare("DELETE FROM empleados WHERE id=?");
        $stmt->bind_param("i", $id);
        
        if ($stmt->execute()) {
            echo json_encode(["message" => "Empleado eliminado exitosamente"]);
        } else {
            http_response_code(500);
            echo json_encode(["error" => "Error al eliminar: " . $stmt->error]);
        }
        break;

    default:
        http_response_code(405);
        echo json_encode(["error" => "Método no permitido"]);
        break;
}

$conn->close();
?>