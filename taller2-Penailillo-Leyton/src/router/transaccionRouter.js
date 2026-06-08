const express = require('express');
const router = express.Router();
const TransaccionController = require('../controller/transaccionController');
const verificarToken = require('../middleware/authMiddleware');

router.post('/registrar', verificarToken, TransaccionController.crear);
router.get('/historial', verificarToken, TransaccionController.listarHistorial);
router.get('/semestre/:num', verificarToken, TransaccionController.listarPorSemestre);
router.get('/detalle/:usuarioId/:fecha', verificarToken, TransaccionController.obtenerPorUsuarioYFecha);

module.exports = router;