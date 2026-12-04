const express = require('express')
const verificarToken = require('../middlewares/auth')
const {
    obtenerProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} = require('../controllers/productoController')

const router = express.Router()

// Rutas públicas: cualquiera puede ver los productos
router.get('/', obtenerProductos)
router.get('/:id', obtenerProducto)

// Rutas protegidas: hace falta un token válido
router.post('/', verificarToken, crearProducto)
router.put('/:id', verificarToken, actualizarProducto)
router.delete('/:id', verificarToken, eliminarProducto)

module.exports = router
