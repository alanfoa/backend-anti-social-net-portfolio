const validateSchemas = (schema) => {
    return (req, res, next) => {
        const { error, value } = schema.validate(req.body, { abortEarly: false, allowUnknown: false, stripUnknown: true });
        if (error) {
            const messages = error.details.map(e => e.message);
            return res.status(400).json({ errors: messages });
        }
        req.body = value;
        next();
    }
}

module.exports = { validateSchemas };