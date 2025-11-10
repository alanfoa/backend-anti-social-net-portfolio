const { Post } = require('../models/post.model');
const { User } = require('../models/user.model');

const validPost = async (req, res, next) => {
    try{ 
        const { id } = req.params; 
        const post = await Post.findById(id);
        if(!post) return res.status(400).json({message: `Post ${id} no encontrado`});
        next()
    }catch(err){
        return res.status(500).json({message: "Servidor: Error al validar posteo"})
    }
}

module.exports = { 
    validPost
}