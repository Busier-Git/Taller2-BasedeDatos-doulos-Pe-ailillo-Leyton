const express = require('express');
const router = express.Router();
const UsuarioController = require('../controller/usuarioController');
const verificarToken = require('../middleware/authMiddleware');

router.post('/registrar', UsuarioController.crear);
router.get('/buscar/:rut', UsuarioController.buscarPorRut);
router.put('/desactivar/:id', verificarToken, UsuarioController.desactivar);
router.get('/activos', verificarToken, UsuarioController.listarActivos);
router.get('/todos', verificarToken, UsuarioController.listarTodos);
router.get('/con-transacciones', verificarToken, UsuarioController.listarConTransacciones);
router.get('/todos-y-bibliotecarias', verificarToken, UsuarioController.listarUsuariosYBibliotecarias);

module.exports = router;