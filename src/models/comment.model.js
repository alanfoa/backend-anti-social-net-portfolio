const mongoose = require('mongoose')

const comentarioSchema = new mongoose.Schema({
    fechaComentario: { 
        type: Date,
        default: Date.now,  //Quite el defaul para que la fecha sea automatica.
    },
    contenido: { 
        type: String,
        required: true
    },
    visibilidad: { 
        type: Boolean, required: true, defaultValue: true
    },
    post: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Post',
        required: true
    },
    usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
    
}, {
    strict: true,
    toJSON: {
        virtuals: true,
        transform: (_, ret) => {
            ret.id = ret._id
            delete ret._id
            delete ret.__v
        }
    }
})

//El campo virtual iba en el modelo que contine N comentarios. 

const Comentario = mongoose.model('Comentario', comentarioSchema)

module.exports = { Comentario }