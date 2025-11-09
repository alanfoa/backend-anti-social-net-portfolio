const { Router } = require('express');
const router = Router();

const tagController = require('../controllers/tag.controller');
const { validarCrearTag } = require('../middlewares/tag.middleware');

router.get('/', tagController.obtenerTags);
router.get('/:id', tagController.obtenerTag);
router.post('/', validarCrearTag, tagController.crearTag);
router.put('/:id', tagController.modificarTag);
router.delete('/:id', tagController.eliminarTag);

router.get('/:id/posts', tagController.obtenerPostsPorTag);

module.exports = router;
