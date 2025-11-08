const { Router } = require('express');
const router = Router();

const postController = require('../controllers/post.controller');

router.get('/', postController.obtenerPosts);
router.get('/:id', postController.obtenerPost);
router.post('/', postController.crearPost);
router.put('/:id', postController.modificarPost);
router.delete('/:id', postController.eliminarPost);

module.exports = router ;