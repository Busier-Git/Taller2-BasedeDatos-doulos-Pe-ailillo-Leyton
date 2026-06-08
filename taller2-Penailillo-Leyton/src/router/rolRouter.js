const express = require('express');
const router = express.Router();
const RolController = require('../controller/rolController');

router.post('/crear', RolController.crear);
router.get('/listar', RolController.listar);

module.exports = router;