const users = [
    { id: 1, username: "admin", password: "admin123", role: "admin" },
    { id: 2, username: "user1", password: "user123", role: "usuario" }
];

// Servicio de autenticación
function login  (username, password) {
    const user = users.find(u => u.username === username && u.password === password);
    return user || null;
};


module.exports = {  login };