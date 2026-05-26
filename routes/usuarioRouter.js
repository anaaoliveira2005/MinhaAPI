const express = require('express');
const router = express.Router();
const userController = require('../controllers/usuarioController');

router.get('/', userController.obterTodos);
router.post('/', userController.inserir);

module.exports = router;
