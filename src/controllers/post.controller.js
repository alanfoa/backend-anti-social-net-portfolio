const { Post } = require('../models/post.model');

const obtenerPosts = async (req, res) => {
    try {
        const posts = await Post.find()
            .populate('usuario', 'nickName')
            .populate('tag', 'nombre');
        res.status(200).json(posts);
    } catch (error) {
        console.log(error)
        res.status(500).json({ mensaje: "Servidor: Error al obtener los posteos" });
    }
}

const obtenerPost = async (req, res) => {
    try {
        const { id } = req.params;
        const post = await Post.findById(id)
            .populate('usuario', 'nickName')
            .populate('tag', 'nombre');
        res.status(200).json(post);
    } catch (error) {
        console.log(error)
        res.status(500).json({ mensaje: "Servidor: Error al obtener el posteo" });
    }
}

const modificarPost = async (req, res) => {
    try {
        const { id } = req.params;
        const post = await Post.findByIdAndUpdate(id, req.body);
        res.status(200).json(post);
    } catch (error) {
        res.status(500).json({ mensaje: "Servidor: Error al modificar el post" });
    }
}

const crearPost = async (req, res) => {
    try {
        const newPost = await new Post(req.body);
        const guardado = await newPost.save();
        res.status(201).json(guardado);
    } catch (error) {
        console.log(error);
        res.status(500).json("Servidor: Error al crear post");
    }
}

const eliminarPost = async (req, res) => {
    try {
        const { id } = req.params;
        await Post.findByIdAndDelete(id);
        res.status(200).json({ mensaje: 'Post eliminado con exito' });
    } catch (error) {
        console.log(error);
        res.status(500).json("Servidor: Error al eliminar post");
    }
}

const obtenerTagsDePost = async (req, res) => {
    try {
        const { id } = req.params;
        const post = await Post.findById(id).populate('tag', 'nombre');
        res.status(200).json(post.tag);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: 'Servidor: Error al obtener los tags del post' });
    }
};

const obtenerPostsPorUsuario = async (req, res) => {
    try {
        const { usuarioId } = req.params;

        
        const posts = await Post.find({ usuario: usuarioId })
                                .populate('usuario', 'nickName') 
                                .populate('tag', 'nombre');   
        if (posts.length === 0) {
            return res.status(200).json([]); 
        }

        res.status(200).json(posts);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: "Servidor: Error al obtener los posts del usuario" });
    }
}



module.exports = {
    obtenerPosts,
    obtenerPost,
    modificarPost,
    crearPost,
    eliminarPost,
    obtenerTagsDePost,
    obtenerPostsPorUsuario,
}