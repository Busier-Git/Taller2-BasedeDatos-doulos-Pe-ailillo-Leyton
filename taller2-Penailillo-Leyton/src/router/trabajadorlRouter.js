const express = require('express');
const router = express.Router();
const TrabajadorlController = require('../controller/trabajadorlController');
const verificarToken = require('../middleware/authMiddleware');

router.post('/registrar', TrabajadorlController.registrar);
router.post('/login', TrabajadorlController.login);
router.get('/listar', verificarToken, TrabajadorlController.listar);
router.get('/mayor-bono', verificarToken, TrabajadorlController.obtenerMayorBono);
router.put('/sueldo/:id', verificarToken, TrabajadorlController.actualizarSueldo);

module.exports = router;