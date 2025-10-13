const mongoose = require('mongoose');

// ========================
// DATABASE UTILITY MODULE
// ========================

/**
 * Conecta a MongoDB Atlas usando la URI del entorno
 * @returns {Promise<boolean>} - true si la conexión es exitosa, false si falla
 */
async function connectToMongoDB() {
    const MONGODB_URI = process.env.MONGODB_URI;
    
    if (!MONGODB_URI) {
        console.log('⚠️  No se encontró MONGODB_URI en el archivo .env');
        return false;
    }

    try {
        console.log('🔧 Conectando a MongoDB Atlas...');
        
        await mongoose.connect(MONGODB_URI, {
            serverSelectionTimeoutMS: 10000,
            retryWrites: true,
            w: 'majority'
        });
        
        console.log('✅ Conectado exitosamente a MongoDB Atlas');
        return true;
        
    } catch (err) {
        console.error('❌ Error conectando a MongoDB:', err.message);
        return false;
    }
}

/**
 * Cierra la conexión a MongoDB
 */
async function disconnectFromMongoDB() {
    try {
        await mongoose.connection.close();
        console.log('🔌 Conexión a MongoDB cerrada correctamente');
    } catch (error) {
        console.error('❌ Error cerrando conexión:', error.message);
    }
}

/**
 * Verifica el estado de la conexión
 * @returns {string} - Estado de la conexión
 */
function getConnectionStatus() {
    const states = {
        0: 'Disconnected',
        1: 'Connected',
        2: 'Connecting',
        3: 'Disconnecting'
    };
    
    return states[mongoose.connection.readyState] || 'Unknown';
}

module.exports = {
    connectToMongoDB,
    disconnectFromMongoDB,
    getConnectionStatus
};