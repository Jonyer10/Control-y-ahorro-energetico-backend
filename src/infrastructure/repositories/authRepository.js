const db = require('../config/db');

class authRepository {
    static findByEmail(email, callback) {
        const query = 'SELECT * FROM users WHERE email = ?';
        db.get(query, [email], callback);
    }
    static createUser(email, password, callback) {
        const query = 'INSERT INTO users (email, password) VALUES (?, ?)';
        db.run(query, [email, password, role], function(err) {
            callback(err, {id: this?.lastID, username, email, role});
        });
    }   
}
module.exports = authRepository;