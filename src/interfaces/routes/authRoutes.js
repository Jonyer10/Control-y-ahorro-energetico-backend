const express = require('express');
const router = express.Router();

// Ejemplo de ruta GET de usuarios
router.get('/', (req, res) => {
  res.json({ message: "Lista de usuarios (ejemplo)" });
});

module.exports = router;