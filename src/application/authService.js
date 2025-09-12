const bcrypt = require('bcrypt');
const authRepository = require('..repositories/authRepository');

class authService {
    static register(username, email, password, role, callback) {
        const hashedPassword = bcrypt.hashSync(password, 10);
        authRepository.createUser(username, email, hashedPassword, role, callback);
    }

    static login(email, password, callback) {
        authRepository.findByEmail(email, (err, user) => {
            if (err || !user) return callback({error: "usuario no encontrado"});

            const valid = bcrypt.compareSync(password, user.password);
            if (!valid) return callback({error: "contraseña incorrecta"});

            callback(null, {id: user.id, username: user.username, email: user.email, role: user.role});
        });
    }
}

module.exports = authService;