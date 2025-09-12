const authService = require('../application/authService');

exports.register = (req, res) => {
    const { username, email, password, role } = req.body;
    authService.register(username, email, password, role, (err, user) => {
        if (err) return res.status(500).json({error: err.message });
        res.status(201).json({ message: "Usuario registrado", user });
    });
}

exports.login = (req, res) => {
    const { email, password } = req.body;
    authService.login(email, password, (err, user) => {
        if (err) return res.status(401).json(err);
        res.json({ message: "Login exitoso", user });
    });
}
