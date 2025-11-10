const { Router } = require('express');
const router = Router();
const { userSchema } = require('../schemas/user.schema'); 

const userController = require('../controllers/user.controller');

const { validId } = require('../middlewares/validId.middleware'); 
const { validUser } = require('../middlewares/user.middleware'); 
const { validateSchemas } = require('../middlewares/validarSchema.middleware'); 

//CRUD
router.get('/', userController.obtenerUsuarios);
router.get('/:id', validId, validUser, userController.obtenerUsuario);
router.post('/', validateSchemas(userSchema), userController.crearUsuario);
router.put('/:id', validId, validUser, validateSchemas(userSchema), userController.modificarUsuario);
router.delete('/:id', validId, validUser, userController.eliminarUsuario);

//Rutas de usuario
router.post('/:userId', validId, validUser, validateSchemas(), userController.crearPostDeUsuario);
router.put('/:userId/:postId', validId, validUser, validateSchemas(), userController.modificarPostDeUsuario);
router.post('/:userId/:postId', validId, validUser, validateSchemas(), userController.crearComentarioPropioEnPost);
router.delete('/:userId/:postId', validId, validUser, userController.eliminarComentarioDeUsuario)

module.exports = router;