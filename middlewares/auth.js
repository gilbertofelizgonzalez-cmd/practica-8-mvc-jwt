const jwt = require('jsonwebtoken')

// Revisa que la petición traiga un token válido en el header Authorization
const verificarToken = (req, res, next) => {
    const header = req.headers.authorization

    // El header debe tener la forma "Bearer <token>"
    if (!header || !header.startsWith('Bearer ')) {
        return res.status(401).json({ mensaje: 'Debes iniciar sesión para hacer esto' })
    }

    const token = header.split(' ')[1]

    try {
        // Si el token es válido, guardar sus datos para el controlador
        req.usuario = jwt.verify(token, process.env.JWT_SECRET)
        next()
    } catch (error) {
        // Token alterado o vencido
        return res.status(401).json({ mensaje: 'Tu sesión no es válida o ya venció. Inicia sesión de nuevo' })
    }
}

module.exports = verificarToken
