const mongoose = require('mongoose')

// Schema del producto: campos obligatorios y precio no negativo
const productoSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    descripcion: { type: String, required: true },
    precio: { type: Number, required: true, min: 0 }
})

// Exportar el modelo (se guarda en la colección "productos")
module.exports = mongoose.model('Producto', productoSchema)
