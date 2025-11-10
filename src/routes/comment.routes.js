const { Router } = require('express');
const router = Router();

const commentController = require('../controllers/comment.controller');
const { commentSchema } = require('../schemas/comment.schema'); 

const { validId } = require('../middlewares/validId.middleware'); 
const { validComment } = require('../middlewares/coment.middleware'); // Tu archivo se llama 'coment.middleware.js'
const { validateSchemas } = require('../middlewares/validarSchema.middleware');
//CRUD
router.get('/', commentController.obtenerComentarios);
router.get('/:id', validId, validComment, commentController.obtenerComentario);
router.post('/', validateSchemas(commentSchema), commentController.crearComentario);
router.put('/:id', validId, validComment, validateSchemas(commentSchema), commentController.modificarComentario);
router.delete('/:id', validId, validComment, commentController.eliminarComentario);

module.exports = router ;