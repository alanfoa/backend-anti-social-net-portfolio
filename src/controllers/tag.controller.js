const { Tag } = require('../models/tag.model');

const obtenerTags = async (req, res) => {
    try {
        const tags = await Tag.find();
        res.status(200).json(tags);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: "Servidor: Error al obtener los tags" });
    }
}

const obtenerTag = async (req, res) => {
    try {
        const { id } = req.params;
        const tag = await Tag.findById(id);
        
        if (!tag) {
             return res.status(404).json({ mensaje: "Tag no encontrado" });
        }
        res.status(200).json(tag);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: "Servidor: Error al obtener el tag" });
    }
}


const crearTag = async (req, res) => {
    try {
        const nombreNormalizado = req.body.nombre ? req.body.nombre.trim().toLowerCase() : null;
        
        if (!nombreNormalizado) {
            return res.status(400).json({ mensaje: "El nombre del tag es obligatorio" });
        }

        const tagExistente = await Tag.findOne({ nombre: nombreNormalizado });
        if (tagExistente) {
            return res.status(400).json({ mensaje: "Ya existe un tag con ese nombre", tag: tagExistente });
        }

        const newTag = new Tag({ ...req.body, nombre: nombreNormalizado });
        const guardado = await newTag.save();
        res.status(201).json(guardado);
    } catch (error) {
        console.log(error);
        if (error.code === 11000) {
             return res.status(400).json({ mensaje: "Ya existe un tag con ese nombre" });
        }
        res.status(500).json({ mensaje: "Servidor: Error al crear tag" });
    }
}


const modificarTag = async (req, res) => {
    try {
        const { id } = req.params;
        const tag = await Tag.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
        
        if (!tag) {
             return res.status(404).json({ mensaje: "Tag no encontrado" });
        }
        res.status(200).json(tag);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: "Servidor: Error al modificar el tag" });
    }
}


const eliminarTag = async (req, res) => {
    try {
        const { id } = req.params;
        const tagEliminado = await Tag.findByIdAndDelete(id);
        
        if (!tagEliminado) {
             return res.status(404).json({ mensaje: "Tag no encontrado" });
        }
        res.status(200).json({ mensaje: 'Tag eliminado con exito' });
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: "Servidor: Error al eliminar tag" });
    }
}

const obtenerPostsPorTag = async (req, res) => {
    try {
        const { id } = req.params;
        const tagConPosts = await Tag.findById(id).populate('posts');

        if (!tagConPosts) {
             return res.status(404).json({ mensaje: "Tag no encontrado" });
        }
        
        
        res.status(200).json(tagConPosts.posts);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: "Servidor: Error al obtener los posts del tag" });
    }
}

module.exports = {
    obtenerTags,
    obtenerTag,
    crearTag,
    modificarTag,
    eliminarTag,
    obtenerPostsPorTag 
};