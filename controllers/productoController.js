const Producto = require('../models/Producto')

// GET /productos - Listar todos los productos
const obtenerProductos = async (req, res) => {
    try {
        const productos = await Producto.find()
        res.json(productos)
    } catch (error) {
        console.error('Error en GET /productos:', error.message)
        res.status(500).json({ mensaje: 'El servicio está tardando más de lo normal. Intenta de nuevo en unos minutos.' })
    }
}

// GET /productos/:id - Obtener un producto por id
const obtenerProducto = async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id)

        // Si no existe, responder con 404
        if (!producto) {
            return res.status(404).json({ mensaje: 'No encontramos ese producto' })
        }

        res.json(producto)
    } catch (error) {
        // Id con formato no válido
        console.error('Error en GET /productos/:id:', error.message)
        res.status(400).json({ mensaje: 'No encontramos ese producto' })
    }
}

// POST /productos - Crear un nuevo producto
const crearProducto = async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        // Validar que vengan los tres campos
        if (!nombre || !descripcion || precio === undefined) {
            return res.status(400).json({ mensaje: 'Por favor completa el nombre, la descripción y el precio' })
        }

        // Guardar en MongoDB y responder con 201
        const nuevoProducto = await Producto.create({ nombre, descripcion, precio })
        res.status(201).json(nuevoProducto)
    } catch (error) {
        // Datos que no cumplen el schema
        console.error('Error en POST /productos:', error.message)
        res.status(400).json({ mensaje: 'Revisa los datos del producto e intenta de nuevo' })
    }
}

// PUT /productos/:id - Actualizar un producto
const actualizarProducto = async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        // Validar que vengan los tres campos
        if (!nombre || !descripcion || precio === undefined) {
            return res.status(400).json({ mensaje: 'Por favor completa el nombre, la descripción y el precio' })
        }

        // Devolver el producto ya actualizado y aplicar las reglas del schema
        const productoActualizado = await Producto.findByIdAndUpdate(
            req.params.id,
            { nombre, descripcion, precio },
            { returnDocument: 'after', runValidators: true }
        )

        // Si no existe, responder con 404
        if (!productoActualizado) {
            return res.status(404).json({ mensaje: 'No encontramos ese producto' })
        }

        res.json(productoActualizado)
    } catch (error) {
        console.error('Error en PUT /productos/:id:', error.message)
        res.status(400).json({ mensaje: 'No pudimos actualizar el producto. Revisa los datos e intenta de nuevo' })
    }
}

// DELETE /productos/:id - Eliminar un producto
const eliminarProducto = async (req, res) => {
    try {
        const productoEliminado = await Producto.findByIdAndDelete(req.params.id)

        // Si no existe, responder con 404
        if (!productoEliminado) {
            return res.status(404).json({ mensaje: 'No encontramos ese producto' })
        }

        res.json({ mensaje: 'Producto eliminado', producto: productoEliminado })
    } catch (error) {
        console.error('Error en DELETE /productos/:id:', error.message)
        res.status(400).json({ mensaje: 'No encontramos ese producto' })
    }
}

module.exports = { obtenerProductos, obtenerProducto, crearProducto, actualizarProducto, eliminarProducto }
