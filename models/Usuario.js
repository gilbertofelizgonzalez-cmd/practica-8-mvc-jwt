const mongoose = require('mongoose')

// Schema del usuario: el email no se puede repetir
const usuarioSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
})

// Exportar el modelo (se guarda en la colección "usuarios")
module.exports = mongoose.model('Usuario', usuarioSchema)
