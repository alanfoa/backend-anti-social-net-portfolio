const { Tag } = require('../models/tag.model');

const validTag = async (req, res, next) => {
    try {
        const { id } = req.params;
        const tag = await Tag.findById(id);

        if (!tag) {
            return res.status(404).json({ message: `Tag con ID ${id} no encontrado` });
        }
        next();
    } catch (err) {
        return res.status(500).json({ message: "Servidor: Error al validar el Tag" });
    }
}


module.exports = {
    validTag
};