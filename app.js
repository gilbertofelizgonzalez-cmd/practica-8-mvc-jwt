// Cargar las variables del .env (MONGODB_URI, PORT y JWT_SECRET)
require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const productoRoutes = require('./routes/productoRoutes')
const authRoutes = require('./routes/authRoutes')

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

// Rutas de la API
app.use('/productos', productoRoutes)
app.use('/auth', authRoutes)

// Responder con un mensaje sencillo si llega un JSON mal escrito
app.use((error, req, res, next) => {
    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({ mensaje: 'Revisa el formato de los datos e intenta de nuevo' })
    }

    console.error('Error inesperado:', error.message)
    res.status(500).json({ mensaje: 'El servicio está tardando más de lo normal. Intenta de nuevo en unos minutos.' })
})

// Conectar a MongoDB y luego levantar el servidor
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Servicio listo')
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`)
        })
    })
    .catch((error) => {
        console.error('El servicio no pudo iniciar. Detalle:', error.message)
    })
