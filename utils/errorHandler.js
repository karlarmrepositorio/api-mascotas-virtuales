// ========================
// ERROR HANDLING UTILITIES
// ========================

/**
 * Maneja errores comunes de Mongoose y devuelve una respuesta apropiada
 * @param {Error} error - Error de Mongoose
 * @param {Object} res - Objeto response de Express
 * @param {string} operation - Descripción de la operación que falló
 */
function handleMongooseError(error, res, operation = 'Operation') {
    console.error(`Error in ${operation}:`, error);

    // Error de validación
    if (error.name === 'ValidationError') {
        const errors = Object.values(error.errors).map(err => err.message);
        return res.status(400).json({
            success: false,
            message: 'Validation error',
            errors: errors
        });
    }

    // Error de cast (ID inválido)
    if (error.name === 'CastError') {
        return res.status(400).json({
            success: false,
            message: 'Invalid ID format',
            id: error.value
        });
    }

    // Documento no encontrado
    if (error.name === 'DocumentNotFoundError') {
        return res.status(404).json({
            success: false,
            message: 'Document not found'
        });
    }

    // Error de duplicado (E11000)
    if (error.code === 11000) {
        const field = Object.keys(error.keyPattern)[0];
        return res.status(400).json({
            success: false,
            message: `Duplicate value for field: ${field}`,
            field: field
        });
    }

    // Error genérico del servidor
    return res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message
    });
}

/**
 * Wrapper para funciones async que maneja errores automáticamente
 * @param {Function} fn - Función async a ejecutar
 * @returns {Function} - Función que maneja errores
 */
function asyncHandler(fn) {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
}

/**
 * Valida que un ID de MongoDB sea válido
 * @param {string} id - ID a validar
 * @returns {boolean} - true si es válido, false si no
 */
function isValidObjectId(id) {
    const mongoose = require('mongoose');
    return mongoose.Types.ObjectId.isValid(id);
}

/**
 * Crea una respuesta de éxito estándar
 * @param {Object} res - Response object
 * @param {string} message - Mensaje de éxito
 * @param {any} data - Datos a retornar
 * @param {number} status - Código de status (default: 200)
 */
function sendSuccessResponse(res, message, data = null, status = 200) {
    const response = {
        success: true,
        message: message
    };

    if (data !== null) {
        response.data = data;
    }

    res.status(status).json(response);
}

/**
 * Crea una respuesta de error estándar
 * @param {Object} res - Response object
 * @param {string} message - Mensaje de error
 * @param {number} status - Código de status (default: 400)
 * @param {any} additionalData - Datos adicionales
 */
function sendErrorResponse(res, message, status = 400, additionalData = {}) {
    res.status(status).json({
        success: false,
        message: message,
        ...additionalData
    });
}

module.exports = {
    handleMongooseError,
    asyncHandler,
    isValidObjectId,
    sendSuccessResponse,
    sendErrorResponse
};