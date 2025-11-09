const validId = (req, res, next) => {
    if(req.params.id <= 0) { 
        return res.status(400).json('El id es invalido')
    } else {
        next()
    }
}

module.exports = { validId };