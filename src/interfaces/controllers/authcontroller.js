const authService = require('../../application/authService');

const login = (req, res) => {
    const { username, password } = req.body;
    const user = authService.login(username, password);

    if (!user) {
        return res.status(401).json({ message: 'Credenciales Invalidos' });
    }

    res.json({ message: 'Login Exitoso', user });
};

module.exports = {
    login,
    //register,
};