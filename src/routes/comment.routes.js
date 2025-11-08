const { Router } = require('express');
const router = Router();

const commentController = require('../controllers/comment.controller');

router.get('/', commentController.obtenerComentarios);
router.get('/:id', commentController.obtenerComentario);
router.post('/', commentController.crearComentario);
router.put('/:id', commentController.modificarComentario);
router.delete('/:id', commentController.eliminarComentario);

module.exports = router ;