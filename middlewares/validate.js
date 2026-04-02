const { validationResult } = require('express-validator');

module.exports = (req, res, next) => {
    const errors = validationResult(req);
    
    // Якщо є помилки, зупиняємо запит і повертаємо 400
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: 'Validation error',
            errors: errors.array().map(e => ({ field: e.path, msg: e.msg }))
        });
    }
    
    // Якщо все добре - пропускаємо запит далі в контролер
    next();
};