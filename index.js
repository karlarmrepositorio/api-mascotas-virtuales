// ========================
// IMPORTACIONES Y CONFIGURACIÓN
// ========================

// Configurar variables de entorno ANTES que todo
require('dotenv').config();

// Módulos principales de terceros
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

// Utilidades internas
const { connectToMongoDB, getConnectionStatus } = require('./utils/database');

// Crear aplicación Express
const app = express();
const PORT = process.env.PORT || 3000;

// ========================
// CONFIGURACIÓN DE BASE DE DATOS
// ========================
// La función de conexión se encuentra en ./utils/database.js

// ========================
// MIDDLEWARES
// ========================
app.use(helmet());
app.use(cors());

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
});
app.use('/api/', limiter);

if (process.env.NODE_ENV !== 'production') {
    app.use(morgan('dev'));
}

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos
app.use(express.static('public'));

// ========================
// RUTAS DE LA API
// ========================

// Importar rutas de mascotas (pets)
const petRoutes = require('./routes/petRoutes');

// Usar las rutas de mascotas
app.use('/api/pets', petRoutes);

// Ruta principal de bienvenida
app.get('/', (req, res) => {
    res.json({
        message: '🐾 Welcome to Virtual Pets API',
        version: '2.0.0',
        description: 'A complete API for managing virtual pets with game mechanics',
        documentation: '/api/status',
        author: 'Developed with ❤️ by your development team'
    });
});

// Server status route
app.get('/api/status', (req, res) => {
    res.json({
        server: 'Virtual Pets API',
        status: 'Active',
        timestamp: new Date().toISOString(),
        version: '2.0.0',
        database: getConnectionStatus(),
        endpoints: {
            'GET /api/pets': 'Get all pets',
            'POST /api/pets': 'Create new pet',
            'GET /api/pets/:id': 'Get pet by ID',
            'PUT /api/pets/:id': 'Update pet',
            'DELETE /api/pets/:id': 'Delete pet',
            'POST /api/pets/:id/feed': 'Feed pet',
            'POST /api/pets/:id/play': 'Play with pet',
            'POST /api/pets/:id/sleep': 'Make pet sleep',
            'POST /api/pets/:id/wakeup': 'Wake up pet',
            'GET /api/pets/statistics/general': 'General statistics',
            'GET /api/pets/statistics/ranking': 'Pet ranking'
        }
    });
});

// Conectar a MongoDB
connectToMongoDB();

// ========================
// MIDDLEWARE 404 Y ERROR HANDLING (AL FINAL)
// ========================
const { handleMongooseError } = require('./utils/errorHandler');

// 404 Route - MUST BE AT THE END after all routes
app.use((req, res) => {
    console.log(`❌ Route not found: ${req.method} ${req.path}`);
    res.status(404).json({
        success: false,
        message: 'Endpoint not found',
        path: req.originalUrl
    });
});

// Global error handler
app.use((err, req, res, next) => {
    // Usar nuestro manejador de errores de Mongoose
    if (err.name === 'ValidationError' || err.name === 'CastError' || err.code === 11000) {
        return handleMongooseError(err, res, req.originalUrl);
    }
    
    // Error genérico
    console.error('Unhandled error:', err);
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
    });
});

// ========================
// INICIALIZAR SERVIDOR
// ========================
app.listen(PORT, () => {
    console.log('🚀 ========================================');
    console.log(`🌟 Virtual Pets API`);
    console.log(`📡 Server running on http://localhost:${PORT}`);
    console.log('🚀 ========================================');
});