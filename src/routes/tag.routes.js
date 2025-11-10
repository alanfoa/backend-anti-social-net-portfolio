const { Router } = require('express');
const router = Router();

const tagController = require('../controllers/tag.controller');
const { validTag } = require('../middlewares/tag.middleware');
const { validId } = require('../middlewares/validId.middleware');
const { validateSchemas } = require('../middlewares/validarSchema.middleware'); 

const { tagSchema } = require('../schemas/tag.schema')

//CRUD
router.get('/', tagController.obtenerTags);
router.get('/:id',validId, validTag, tagController.obtenerTag);
router.post('/', validateSchemas(tagSchema), tagController.crearTag);
router.put('/:id', validId, validTag, validateSchemas(tagSchema), tagController.modificarTag);
router.delete('/:id', validId, validTag, tagController.eliminarTag);

//Rutas Tag
router.get('/:id/posts', tagController.obtenerPostsPorTag);

module.exports = router;
