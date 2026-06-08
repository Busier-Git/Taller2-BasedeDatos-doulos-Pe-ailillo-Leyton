const express = require('express');
const router = express.Router();
const CopiaLibroController = require('../controller/copiaLibroController');
const verificarToken = require('../middleware/authMiddleware');

router.post('/registrar', verificarToken, CopiaLibroController.crear);
router.get('/libro/:libroid', CopiaLibroController.obtenerPorLibro);
router.put('/deshabilitar/:id', verificarToken, CopiaLibroController.deshabilitar);

module.exports = router;