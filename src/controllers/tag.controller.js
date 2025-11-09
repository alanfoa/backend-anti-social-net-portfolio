const { Tag } = require('../models/tag.model');

const obtenerTags = async (req, res) => {
    try {
        const tags = await Tag.find().populate('posts', 'descripcion');
        res.status(200).json(tags);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: "Error al obtener los tags" });
    }
};

const obtenerTag = async (req, res) => {
    try {
        const { id } = req.params
        const tag = await Tag.findById(id).populate('posts', 'descripcion')
        res.status(200).json(tag);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: "Error al obtener el tag" });
    }
};

const crearTag = async (req, res) => {
    try {
        const tag = new Tag(req.body);
        const guardado = await tag.save();
        res.status(201).json(guardado);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: "Error al crear tag" });
    }
};

const modificarTag = async (req, res) => {
    try {
        const { id } = req.params;
        const actualizado = await Tag.findByIdAndUpdate(id, req.body, { new: true });
        res.status(200).json(actualizado);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: "Error al modificar tag" });
    }
};

const eliminarTag = async (req, res) => {
    try {
        const { id } = req.params;
        await Tag.findByIdAndDelete(id);
        res.status(200).json({ mensaje: "Tag eliminado correctamente" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: "Error al eliminar tag" });
    }
};

const obtenerPostsPorTag = async (req, res) => {
    try {
        const { id } = req.params;
        const tag = await Tag.findById(id).populate('posts');
        res.status(200).json(tag.posts);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: "Error al obtener posts del tag" });
    }
};

module.exports = {
    obtenerTags,
    obtenerTag,
    crearTag,
    modificarTag,
    eliminarTag,
    obtenerPostsPorTag
};
