const mongoose = require('mongoose');
const {Schema} = mongoose;

const userSchema = new Schema({
    nickName: {
        type: String,
        required: [true, 'El nickName es obligatorio'],
        unique: [true, 'Ese nickName ya esta usado'],
        trim: true,      
        lowercase: true, 
        index: true      
    },

    nombre: { 
        type: String,
        required: [true, 'El nombre es obligatorio'],
        trim: true
    },
    
    apellido: {
        type: String,
        required: [true, 'El apellido es obligatorio'],
        trim: true
    },
}, {
    timestamps: true,
    
    toJSON: {
        strict: true, //Lo agrego por ser mas declarativo
        virtuals: true,
        transform: (_, ret) => {
            ret.userId = ret._id; 
            delete ret._id;
            delete ret.__v;
        }
    }
});

userSchema.virtual('posts', {
    ref: 'Post',
    localField: '_id',
    foreignField: 'usuario'
})

userSchema.virtual('comentarios', {
    ref: 'Comentario',
    localField: '_id',
    foreignField: 'usuario'
})

const User = mongoose.model('User', userSchema);

module.exports = { User };