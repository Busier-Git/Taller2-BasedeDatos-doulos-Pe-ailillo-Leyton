const express = require('express');
const router = express.Router();
const LibroController = require('../controller/libroController');
const verificarToken = require('../middleware/authMiddleware');

router.post('/registrar', verificarToken, LibroController.crear);
router.put('/actualizar-precio/:id', verificarToken, LibroController.actualizarPrecio);
router.get('/buscar/genero/:genero', LibroController.listarPorGenero);
router.get('/disponibles', LibroController.listarDisponibles);
router.get('/recientes', verificarToken, LibroController.listarRecientes);
router.get('/ventas/anio-actual', verificarToken, LibroController.cantidadVendidasAnioActual);
router.get('/top10/ficcion-s1-2026', verificarToken, LibroController.top10FiccionS1_2026);
router.get('/menos10/comedia-s2-2025', verificarToken, LibroController.menos10ComediaS2_2025);
router.get('/:id/disponibilidad', LibroController.consultarDisponibilidad);

module.exports = router;