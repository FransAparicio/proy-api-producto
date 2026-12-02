function listarProcuctos(req, res) {
    res.send("Listar productos");
}

function guardarProducto(req, res) {
    res.send("Guardar producto");
}

function mostrarProducto(req, res) {
    res.send("Mostrar producto");
}

function modificarProducto(req, res) {
    res.send("Modificar producto");
}

function eliminarProducto(req, res) {
    res.send("Eliminar producto");
}


module.exports = {
    listarProcuctos,
    guardarProducto,
    mostrarProducto,
    modificarProducto,
    eliminarProducto
}