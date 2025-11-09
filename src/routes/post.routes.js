const { Router } = require('express');
const router = Router();
//Controller
const postController = require('../controllers/post.controller');

//middleWares
// 🔑 CORRECCIÓN: Se agrega validUsuario a la desestructuración
const { validPost, validatePostSchemas, validUsuario } = require('../middlewares/post.middleware');
const { validId } = require('../middlewares/validId.middleware');
const { postSchema } = require('../schemas/post.schema');

//rutas CRUD
router.get('/', postController.obtenerPosts);
router.get('/:id', validId, validPost, postController.obtenerPost);
router.post('/', validatePostSchemas(postSchema), postController.crearPost);
router.put('/:id', validId, validPost, validatePostSchemas(postSchema), postController.modificarPost);
router.delete('/:id', validId, validPost, postController.eliminarPost);

router.get('/:id/tags', validId, validPost, postController.obtenerTagsDePost);
router.get('/usuario/:usuarioId', validId, validUsuario, postController.obtenerPostsPorUsuario);

module.exports = router ;