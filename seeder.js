const mongoose = require('mongoose');
const Pet = require('./models/Pet');
const { connectToMongoDB, disconnectFromMongoDB } = require('./utils/database');

// Configurar variables de entorno
require('dotenv').config();

// Pets example data to populate the database
const petsExample = [
    {
        name: 'Buddy',
        species: 'Dog',
        color: 'Golden',
        hunger: 30,
        happiness: 85,
        energy: 70,
        health: 95,
        owner: 'Juan Pérez'
    },
    {
        name: 'Whiskers',
        species: 'Cat',
        color: 'Black',
        hunger: 45,
        happiness: 75,
        energy: 60,
        health: 90,
        owner: 'María González'
    },
    {
        name: 'Nemo',
        species: 'Fish',
        color: 'Orange',
        hunger: 20,
        happiness: 80,
        energy: 90,
        health: 85,
        owner: 'Carlos Ruiz'
    },
    {
        name: 'Squeaky',
        species: 'Hamster',
        color: 'White',
        hunger: 60,
        happiness: 70,
        energy: 85,
        health: 80,
        owner: 'Ana López'
    },
    {
        name: 'Polly',
        species: 'Parrot',
        color: 'Green',
        hunger: 35,
        happiness: 90,
        energy: 75,
        health: 95,
        level: 2,
        experience: 150,
        owner: 'Luis García'
    },
    {
        name: 'Snowball',
        species: 'Rabbit',
        color: 'White',
        hunger: 40,
        happiness: 85,
        energy: 80,
        health: 88,
        level: 3,
        experience: 280,
        owner: 'Sofia Martín'
    }
];

// La función de conexión se encuentra en ./utils/database.js

// Función para poblar la base de datos
async function poblarBaseDatos() {
    try {
        console.log('🐾 Iniciando población de la base de datos...');
        
        // Conectar a MongoDB
        const conectado = await connectToMongoDB();
        if (!conectado) {
            console.log('❌ No se pudo conectar a la base de datos');
            return;
        }
        
        // Limpiar colección existente (opcional)
        const count = await Pet.countDocuments();
        if (count > 0) {
            console.log(`📊 Se encontraron ${count} mascotas existentes.`);
            console.log('🧹 Limpiando base de datos...');
            await Pet.deleteMany({});
        }
        
        // Insertar mascotas de ejemplo
        console.log('📝 Creando mascotas de ejemplo...');
        const mascotasCreadas = await Pet.insertMany(petsExample);
        
        console.log('✅ ¡Población completada exitosamente!');
        console.log(`📊 Total de mascotas creadas: ${mascotasCreadas.length}`);
        
        // Mostrar resumen
        console.log('\n🐾 === RESUMEN DE MASCOTAS CREADAS ===');
        mascotasCreadas.forEach((mascota, index) => {
            console.log(`${index + 1}. ${mascota.name} (${mascota.species}) - Nivel ${mascota.level} - Estado: ${mascota.mood}`);
        });
        
        console.log('\n🎮 ¡Tu aplicación de mascotas virtuales está lista!');
        console.log('🚀 Puedes iniciar el servidor con: npm run dev');
        
    } catch (error) {
        console.error('❌ Error poblando la base de datos:', error);
    } finally {
        // Cerrar conexión usando la utilidad
        await disconnectFromMongoDB();
    }
}

// Ejecutar si es llamado directamente
if (require.main === module) {
    poblarBaseDatos();
}

module.exports = { poblarBaseDatos, petsExample };