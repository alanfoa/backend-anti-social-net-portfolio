const { Post } = require('../models/post.model');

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

const validatePostSchemas = (schema) => {
    return (req, res, next) => {
        const { error, value } = schema.validate(req.body, { abortEarly: false, allowUnknown: false, stripUnknown: true });
        if (error) {
            const messages = error.details.map(e => e.message);
            return res.status(400).json({ errors: messages });
        }
        // Replace body with validated & sanitized value
        req.body = value;
        next();
    }
}

module.exports = { 
    validPost,
    validatePostSchemas
};