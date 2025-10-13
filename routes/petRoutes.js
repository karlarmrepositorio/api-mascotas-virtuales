const express = require('express');
const petController = require('../controllers/petController');

const router = express.Router();

// ========================
// STATISTICS ROUTES (BEFORE DYNAMIC ROUTES)
// ========================

// 📊 GET - General statistics for all pets
router.get('/statistics/general', petController.getGeneralStats);

// 🏆 GET - Pet ranking by level
router.get('/statistics/ranking', petController.getPetRanking);

// ========================
// BASIC CRUD ROUTES
// ========================

// 🐕 GET - Get all pets
router.get('/', petController.getAllPets);

// 🐕 GET - Get pet by ID
router.get('/:id', petController.getPetById);

// 🐕 POST - Create new pet
router.post('/', petController.createPet);

// 🐕 PUT - Update pet
router.put('/:id', petController.updatePet);

// 🐕 DELETE - Delete pet
router.delete('/:id', petController.deletePet);

// ========================
// GAME ACTION ROUTES
// ========================

// 🍖 POST - Feed pet
router.post('/:id/feed', petController.feedPet);

// 🎮 POST - Play with pet
router.post('/:id/play', petController.playWithPet);

// 😴 POST - Make pet sleep
router.post('/:id/sleep', petController.makePetSleep);

// 🌅 POST - Wake up pet
router.post('/:id/wakeup', petController.wakeUpPet);

module.exports = router;