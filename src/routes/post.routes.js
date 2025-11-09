const { Router } = require('express');
const router = Router();
//Controller
const postController = require('../controllers/post.controller');

//middleWares
const { validPost, validatePostSchemas} = require('../middlewares/post.middleware');
const { validId } = require('../middlewares/validId.middleware');
const { postSchema } = require('../schemas/post.schema');

//rutas CRUD
router.get('/', postController.obtenerPosts);
router.get('/:id', validId, validPost, postController.obtenerPost);
router.post('/', validatePostSchemas(postSchema), postController.crearPost);
router.put('/:id', validId, validPost, validatePostSchemas(postSchema), postController.modificarPost);
router.delete('/:id', validId, validPost, postController.eliminarPost);

router.get('/:id/tags', validId, validPost, postController.obtenerTagsDePost);

module.exports = router ;