const { Router } = require('express');
const router = Router();

const userController = require('../controllers/user.controller');

router.get('/', userController.obtenerUsuarios);
router.get('/:id', userController.obtenerUsuario);
router.put('/:id', userController.modificarUsuario);
router.post('/', userController.crearUsuario);
router.delete('/:id', userController.eliminarUsuario);

module.exports = router;