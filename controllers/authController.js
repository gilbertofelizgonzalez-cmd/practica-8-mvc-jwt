const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Usuario = require('../models/Usuario')

// POST /auth/registro - Crear un usuario nuevo
const registro = async (req, res) => {
    try {
        const { nombre, email, password } = req.body

        // Validar que vengan los tres campos
        if (!nombre || !email || !password) {
            return res.status(400).json({ mensaje: 'Por favor completa el nombre, el email y la contraseña' })
        }

        // No permitir dos cuentas con el mismo email
        const existe = await Usuario.findOne({ email })
        if (existe) {
            return res.status(409).json({ mensaje: 'Ya existe una cuenta con ese email' })
        }

        // Guardar la contraseña encriptada, nunca en texto plano
        const passwordHash = await bcrypt.hash(password, 10)
        const usuario = await Usuario.create({ nombre, email, password: passwordHash })

        // Responder sin la contraseña
        res.status(201).json({
            mensaje: 'Usuario registrado',
            usuario: { _id: usuario._id, nombre: usuario.nombre, email: usuario.email }
        })
    } catch (error) {
        console.error('Error en POST /auth/registro:', error.message)
        res.status(400).json({ mensaje: 'No pudimos crear la cuenta. Revisa los datos e intenta de nuevo' })
    }
}

// POST /auth/login - Iniciar sesión y devolver un token
const login = async (req, res) => {
    try {
        const { email, password } = req.body

        // Validar que vengan los dos campos
        if (!email || !password) {
            return res.status(400).json({ mensaje: 'Por favor escribe tu email y tu contraseña' })
        }

        // Mismo mensaje si el email no existe o si la contraseña no coincide
        const usuario = await Usuario.findOne({ email })
        if (!usuario) {
            return res.status(401).json({ mensaje: 'Credenciales invalidas' })
        }

        const coincide = await bcrypt.compare(password, usuario.password)
        if (!coincide) {
            return res.status(401).json({ mensaje: 'Credenciales invalidas' })
        }

        // Crear el token con el id del usuario; vence en 1 hora
        const token = jwt.sign({ id: usuario._id }, process.env.JWT_SECRET, { expiresIn: '1h' })

        res.json({
            mensaje: 'Login exitoso',
            token,
            usuario: { _id: usuario._id, nombre: usuario.nombre, email: usuario.email }
        })
    } catch (error) {
        console.error('Error en POST /auth/login:', error.message)
        res.status(500).json({ mensaje: 'El servicio está tardando más de lo normal. Intenta de nuevo en unos minutos.' })
    }
}

module.exports = { registro, login }
