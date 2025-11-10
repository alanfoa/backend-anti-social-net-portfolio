const { Router } = require('express');
const router = Router();
const { userSchema } = require('../schemas/user.schema'); 

const userController = require('../controllers/user.controller');


const { validId } = require('../middlewares/validId.middleware'); 
const { validUser } = require('../middlewares/user.middleware'); 
const { validatePostSchemas } = require('../middlewares/post.middleware'); 

router.get('/', userController.obtenerUsuarios);
router.get('/:id', validId, validUser, userController.obtenerUsuario);
router.post('/', validatePostSchemas(userSchema), userController.crearUsuario);
router.put('/:id', validId, validUser, validatePostSchemas(userSchema), userController.modificarUsuario);
router.delete('/:id', validId, validUser, userController.eliminarUsuario);
router.post('/:userId', validId, validUser, userController.crearPostDeUsuario);
router.put('/:userId/:postId', validId, validUser, userController.modificarPostDeUsuario);
router.post('/:userId/:postId', validId, validUser, userController.crearComentarioPropioEnPost);
router.delete('/:userId/:postId', validId, validUser, userController.eliminarComentarioDeUsuario)

module.exports = router;