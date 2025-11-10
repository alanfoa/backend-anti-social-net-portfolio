const { Router } = require('express');
const router = Router();

const postController = require('../controllers/post.controller');

const { validPost } = require('../middlewares/post.middleware');
const { validUser } = require('../middlewares/user.middleware');
const { validId } = require('../middlewares/validId.middleware');
const { validateSchemas } = require('../middlewares/validarSchema.middleware'); 

const { postSchema } = require('../schemas/post.schema');

//rutas CRUD
router.get('/', postController.obtenerPosts);
router.get('/:id', validId, validPost, postController.obtenerPost);
router.post('/', validateSchemas(postSchema), postController.crearPost);
router.put('/:id', validId, validPost, validateSchemas(postSchema), postController.modificarPost);
router.delete('/:id', validId, validPost, postController.eliminarPost);

//rutas de post
router.get('/:id/tags', validId, validPost, postController.obtenerTagsDePost);
router.get('/usuario/:usuarioId', validId, validUser, postController.obtenerPostsPorUsuario);

module.exports = router ;