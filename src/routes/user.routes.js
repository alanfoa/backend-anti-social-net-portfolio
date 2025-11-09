const { Router } = require('express');
const router = Router();

const userController = require('../controllers/user.controller');
const { eliminarComentario } = require('../controllers/comment.controller');

//CRUD
router.get('/', userController.obtenerUsuarios);
router.get('/:id', userController.obtenerUsuario);
router.put('/:id', userController.modificarUsuario);
router.post('/', userController.crearUsuario);
router.delete('/:id', userController.eliminarUsuario);

//User routes
router.post('/:userId',userController.crearPostDeUsuario );
router.put('/:userId/:postId',userController.modificarPostDeUsuario );
router.post('/:userId/:postId', userController.crearComentarioPropioEnPost);
router.delete('/:userId/:postId', userController.eliminarComentarioDeUsuario)

module.exports = router;