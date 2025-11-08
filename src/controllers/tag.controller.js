const { Tag } = require('../models/Tag.model');

const obtenerTags = async (req, res) => {
    try {
        const tags = await Tag.find();
        res.status(200).json(tags);
    } catch (error) {
        console.log(error)
        res.status(500).json({ mensaje: "Servidor: Error al obtener los tags" });
    }
}


const obtenerTag = async (req, res) => {
    try {
        const { id } = req.params;
        const tag = await Tag.findById(id);
        res.status(200).json(tag);
    } catch (error) {
        console.log(error)
        res.status(500).json({ mensaje: "Servidor: Error al obtener el tag" });
    }
}

const modificarTag = async (req, res) => {
    try {
        const { id } = req.params;
        const tag = await Tag.findByIdAndUpdate(id, req.body);
        res.status(200).json(tag);
    } catch (error) {
        res.status(500).json({ mensaje: "Servidor: Error al modificar el tag" });
    }
}

const crearTag = async (req, res) => {
    try {
        const newTag = await new Tag(req.body);
        const guardado = await newUsuario.save();
        res.status(201).json(guardado);
    } catch (error) {
        console.log(error);
        res.status(500).json("Servidor: Error al crear tag");
    }
}

const eliminarTag = async (req, res) => {
    try {
        const { id } = req.params;
        await Tag.findByIdAndDelete(id);
        res.status(200).json({ mensaje: 'Tag eliminado con exito' });
    } catch (error) {
        console.log(error);
        res.status(500).json("Servidor: Error al eliminar tag");
    }
}

module.exports = {
    obtenerTags,
    obtenerTag,
    crearTag,
    modificarTag,
    eliminarTag
}