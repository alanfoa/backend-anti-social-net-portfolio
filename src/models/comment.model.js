const mongoose = require('mongoose')

const comentarioSchema = new mongoose.Schema({
    fechaComentario: { type: Date, required: true },
    contenido: { type: String, required: true},
    visibilidad: { type: Boolean, required: true, defaultValue: true}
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

comentarioSchema.virtual('posts', {
    ref: 'Post',
    localField: '_id',
    foreignField: 'comentario'
})

const Comentario = mongoose.model('Comentario', comentarioSchema)

module.exports = { Comentario }