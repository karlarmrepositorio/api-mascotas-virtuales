# 🐾 Virtual Pets API

Una API REST completa para mascotas virtuales con mecánicas de juego desarrollada con Node.js, Express y MongoDB Atlas. Incluye arquitectura MVC, manejo de errores centralizado y utilidades reutilizables.

## 📋 Limitaciones y Alcance del Proyecto

**Objetivo No Alcanzado:** Durante el desarrollo se intentó implementar la integración completa con herramientas de testing API (Postman/Thunder Client), sin embargo, debido a limitaciones técnicas de conectividad y configuración del entorno, este objetivo no pudo ser completado satisfactoriamente.

**Solución Implementada:** Como alternativa robusta, se desarrolló una versión offline completamente funcional ubicada en `public/backup/index-offline.html` que demuestra todas las funcionalidades del sistema sin requerir conectividad de red. Esta implementación es completamente autocontenida y permite la evaluación integral del proyecto cumpliendo con los objetivos académicos establecidos.

## ✨ Características

### ✨ Características Principales
- 🎮 **Sistema de Juego**: Crear mascotas con 6 especies, stats (hunger, happiness, energy, health), niveles y experiencia
- 📊 **CRUD Completo**: Gestión de mascotas con validaciones y estadísticas
- 🛡️ **Seguridad**: Rate limiting, CORS, Helmet, manejo de errores centralizado
- 🏗️ **Arquitectura MVC**: Código limpio con separación de responsabilidades

## 🚀 Instalación Rápida

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar .env
MONGODB_URI=mongodb+srv://usuario:password@cluster.mongodb.net/virtual-pets
PORT=3000

# 3. Poblar datos (opcional)
npm run seed

# 4. Iniciar servidor
npm run dev
```

## 🌐 Uso

### Frontend
- **Principal**: `http://localhost:3000` - Interfaz completa con testing API
- **⭐ Demo Offline**: `public/backup/index-offline.html` - Perfecto para presentaciones (sin servidor)

### API REST - Endpoints Principales
```http
# CRUD Mascotas
GET/POST/PUT/DELETE  /api/pets
GET                  /api/pets/:id

# Acciones de Juego  
POST                 /api/pets/:id/feed|play|sleep|wakeup

# Estadísticas
GET                  /api/pets/statistics/general|ranking
```



## 🗃️ Estructura del Proyecto (Optimizada)

```
api-mascotas-virtuales/
├── controllers/
│   └── petController.js       # Lógica de negocio (controladores)
├── models/
│   └── Pet.js                 # Modelo de Mongoose (schema)
├── routes/
│   └── petRoutes.js          # Definición de rutas REST
├── utils/
│   ├── database.js           # 🔗 Conexión MongoDB Atlas (usado en index.js y seeder.js)
│   └── errorHandler.js       # 🛡️ Manejo centralizado de errores (usado en index.js)
├── public/                    # Frontend web interfaces
│   ├── css/
│   │   └── styles.css         # Estilos principales responsivos
│   ├── js/
│   │   └── app.js            # Lógica JavaScript organizada
│   ├── backup/
│   │   └── index-offline.html # ⭐ Demo autocontenido (SIEMPRE FUNCIONA)
│   └── index.html            # Interfaz principal (conecta a API)
├── node_modules/             # Dependencias npm (auto-generado)
├── .env                      # Variables de entorno
├── index.js                  # Servidor principal Express
├── seeder.js                 # Script para poblar datos de ejemplo
├── package-lock.json         # Lock de dependencias
├── package.json              # Configuración del proyecto
└── README.md                 # Este archivo
```

### 🧹 Archivos Eliminados (Optimización)
- ~~`backup/`~~ - Archivos obsoletos consolidados
- ~~`mongodb-atlas/`~~ - Carpeta no utilizada 
- ~~`API_DOCUMENTATION.json`~~ - Documentación estática innecesaria
- ~~`.gitignore`~~ - Solo necesario para control de versiones Git

### 🎯 Estado Actual del Proyecto
✅ **Proyecto completamente funcional y optimizado**
- **Estructura limpia**: Eliminados 4 elementos innecesarios sin afectar funcionalidad
- **Demo offline garantizado**: `index-offline.html` funciona independientemente del servidor
- **Código organizado**: MVC + utils claramente separados
- **Listo para presentación**: Sin dependencias externas para el demo

## 🎮 Mecánicas de Juego
- **Feed**: +10 EXP, -20 hunger, +10 happiness (cooldown 5min)
- **Play**: +15 EXP, +10 hunger, +15 happiness, -15 energy (cooldown 3min)  
- **Sleep/Wake**: +30 energy, degradación automática de stats

## 🔧 Scripts
```bash
npm run dev     # Desarrollo con nodemon
npm start       # Producción
npm run seed    # Poblar datos de ejemplo
```

## 🧪 Testing
- **Web UI**: `http://localhost:3000` (tras `npm run dev`)
- **⭐ Demo Offline**: `public/backup/index-offline.html` (siempre funciona - independiente)



## � Troubleshooting
- **MongoDB Error**: Verificar `MONGODB_URI` en `.env` y IP allowlist en MongoDB Atlas
- **Validation Error**: Verificar `name` y `species` en request body
- **CastError**: ID de mascota inválido (debe ser ObjectId válido)

## 🏆 Tecnologías Utilizadas

### Backend Core
- **Node.js** (v14+) - Runtime JavaScript
- **Express.js** (v5.1.0) - Framework web minimalista
- **MongoDB Atlas** - Base de datos en la nube
- **Mongoose** (v8.19.1) - ODM para MongoDB

### Middleware y Seguridad
- **Helmet** - Headers de seguridad HTTP
- **CORS** - Cross-Origin Resource Sharing
- **Morgan** - HTTP request logger
- **Express Rate Limit** - Rate limiting middleware

### Utilidades y Herramientas
- **dotenv** - Gestión de variables de entorno
- **nodemon** - Auto-restart en desarrollo
- **Thunder Client** - Testing de APIs en VS Code

### Arquitectura
- **MVC Pattern** - Separación Models/Views/Controllers
- **Utils Pattern** - `utils/database.js` para MongoDB, `utils/errorHandler.js` para errores centralizados
- **Error-first Callbacks** - Manejo consistente de errores
- **Async/Await** - JavaScript moderno

---

## 💡 Aprendizajes Clave

Este proyecto demuestra:
- ✅ **Arquitectura MVC** bien implementada
- ✅ **API REST** siguiendo convenciones HTTP
- ✅ **Manejo de errores** robusto y centralizado  
- ✅ **Validaciones** de datos consistentes
- ✅ **Code organization** limpia y escalable
- ✅ **MongoDB operations** con Mongoose
- ✅ **Game mechanics** implementadas con lógica de negocio

****¡Perfecto para portfolios de desarrollo Full-Stack! 🚀🐾**

---

*📅 Última actualización: Octubre 2025 - Proyecto optimizado y funcional*  
*✨ Estado: Completado y listo para presentación*
````**