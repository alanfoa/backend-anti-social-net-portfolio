const { Router } = require('express');
const router = Router();

const userController = require('../controllers/user.controller');

router.get('/', userController.obtenerUsuarios);
router.post('/', userController.crearUsuarios);

module.exports = router;