const Pet = require('../models/Pet');

// ========================
// PET CONTROLLER
// ========================

// GET - Obtener todas las mascotas
const getAllPets = async (req, res) => {
    try {
        const pets = await Pet.find().sort({ createdAt: -1 });
        
        res.json({
            success: true,
            message: 'Pets retrieved successfully',
            total: pets.length,
            data: {
                pets: pets
            }
        });
    } catch (error) {
        console.error('Error getting pets:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
};

// GET - Obtener una mascota por ID
const getPetById = async (req, res) => {
    try {
        const pet = await Pet.findById(req.params.id);
        
        if (!pet) {
            return res.status(404).json({
                success: false,
                message: 'Pet not found',
                id: req.params.id
            });
        }
        
        res.json({
            success: true,
            message: 'Pet found successfully',
            data: pet
        });
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: 'Invalid pet ID',
                id: req.params.id
            });
        }
        
        console.error('Error getting pet by ID:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
};

// POST - Crear una nueva mascota
const createPet = async (req, res) => {
    try {
        const newPet = new Pet(req.body);
        const savedPet = await newPet.save();
        
        res.status(201).json({
            success: true,
            message: 'Pet created successfully!',
            data: savedPet
        });
    } catch (error) {
        if (error.name === 'ValidationError') {
            const errors = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                success: false,
                message: 'Validation error',
                errors: errors
            });
        }
        
        console.error('Error creating pet:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
};

// PUT - Actualizar una mascota
const updatePet = async (req, res) => {
    try {
        const updatedPet = await Pet.findByIdAndUpdate(
            req.params.id,
            req.body,
            { 
                new: true, // Return updated document
                runValidators: true // Run schema validations
            }
        );
        
        if (!updatedPet) {
            return res.status(404).json({
                success: false,
                message: 'Pet not found for update',
                id: req.params.id
            });
        }
        
        res.json({
            success: true,
            message: 'Pet updated successfully',
            data: updatedPet
        });
    } catch (error) {
        if (error.name === 'ValidationError') {
            const errors = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                success: false,
                message: 'Validation error',
                errors: errors
            });
        }
        
        if (error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: 'Invalid pet ID',
                id: req.params.id
            });
        }
        
        console.error('Error updating pet:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
};

// DELETE - Eliminar una mascota
const deletePet = async (req, res) => {
    try {
        const deletedPet = await Pet.findByIdAndDelete(req.params.id);
        
        if (!deletedPet) {
            return res.status(404).json({
                success: false,
                message: 'Pet not found for deletion',
                id: req.params.id
            });
        }
        
        res.json({
            success: true,
            message: `${deletedPet.name} has been deleted successfully`,
            data: deletedPet
        });
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: 'Invalid pet ID',
                id: req.params.id
            });
        }
        
        console.error('Error deleting pet:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
};

// ========================
// PET ACTIONS (GAME MECHANICS)
// ========================

// POST - Feed pet
const feedPet = async (req, res) => {
    try {
        const pet = await Pet.findById(req.params.id);
        
        if (!pet) {
            return res.status(404).json({
                success: false,
                message: 'Pet not found',
                id: req.params.id
            });
        }
        
        const result = pet.feed();
        await pet.save();
        
        res.json({
            success: true,
            ...result,
            data: pet
        });
    } catch (error) {
        if (error.message.includes('not hungry')) {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }
        
        console.error('Error feeding pet:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
};

// POST - Play with pet
const playWithPet = async (req, res) => {
    try {
        const pet = await Pet.findById(req.params.id);
        
        if (!pet) {
            return res.status(404).json({
                success: false,
                message: 'Pet not found',
                id: req.params.id
            });
        }
        
        const result = pet.play();
        const leveledUp = pet.checkLevelUp();
        await pet.save();
        
        const response = {
            success: true,
            ...result,
            data: pet
        };
        
        if (leveledUp) {
            response.message += ` ${pet.name} leveled up to level ${pet.level}!`;
            response.leveledUp = true;
        }
        
        res.json(response);
    } catch (error) {
        if (error.message.includes('tired') || error.message.includes('energy')) {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }
        
        console.error('Error playing with pet:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
};

// POST - Make pet sleep
const makePetSleep = async (req, res) => {
    try {
        const pet = await Pet.findById(req.params.id);
        
        if (!pet) {
            return res.status(404).json({
                success: false,
                message: 'Pet not found',
                id: req.params.id
            });
        }
        
        const result = pet.sleep();
        await pet.save();
        
        res.json({
            success: true,
            ...result,
            data: pet
        });
    } catch (error) {
        if (error.message.includes('sleeping')) {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }
        
        console.error('Error making pet sleep:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
};

// POST - Wake up pet
const wakeUpPet = async (req, res) => {
    try {
        const pet = await Pet.findById(req.params.id);
        
        if (!pet) {
            return res.status(404).json({
                success: false,
                message: 'Pet not found',
                id: req.params.id
            });
        }
        
        const result = pet.wakeUp();
        await pet.save();
        
        res.json({
            success: true,
            ...result,
            data: pet
        });
    } catch (error) {
        if (error.message.includes('awake') || error.message.includes('sleep')) {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }
        
        console.error('Error waking up pet:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
};

// ========================
// STATISTICS CONTROLLERS
// ========================

// GET - General statistics
const getGeneralStats = async (req, res) => {
    try {
        const totalPets = await Pet.countDocuments();
        
        if (totalPets === 0) {
            return res.json({
                success: true,
                message: 'No pets registered',
                data: {
                    total: 0
                }
            });
        }
        
        const stats = await Pet.aggregate([
            {
                $group: {
                    _id: null,
                    totalPets: { $sum: 1 },
                    averageLevel: { $avg: '$level' },
                    averageExperience: { $avg: '$experience' },
                    averageHunger: { $avg: '$hunger' },
                    averageHappiness: { $avg: '$happiness' },
                    averageEnergy: { $avg: '$energy' },
                    averageHealth: { $avg: '$health' },
                    sleepingPets: {
                        $sum: {
                            $cond: [{ $eq: ['$sleeping', true] }, 1, 0]
                        }
                    }
                }
            }
        ]);
        
        const speciesCount = await Pet.aggregate([
            {
                $group: {
                    _id: '$species',
                    count: { $sum: 1 }
                }
            },
            {
                $sort: { count: -1 }
            }
        ]);
        
        res.json({
            success: true,
            message: 'General statistics retrieved successfully',
            data: {
                ...stats[0],
                speciesBreakdown: speciesCount
            }
        });
    } catch (error) {
        console.error('Error getting statistics:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
};

// GET - Pet ranking by level
const getPetRanking = async (req, res) => {
    try {
        const ranking = await Pet.find()
            .select('name species level experience happiness')
            .sort({ level: -1, experience: -1 })
            .limit(10);
        
        res.json({
            success: true,
            message: 'Top 10 pets ranking retrieved successfully',
            data: ranking.map((pet, index) => ({
                position: index + 1,
                ...pet.toObject()
            }))
        });
    } catch (error) {
        console.error('Error getting ranking:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
};

// ========================
// EXPORTS
// ========================
module.exports = {
    // CRUD Operations
    getAllPets,
    getPetById,
    createPet,
    updatePet,
    deletePet,
    
    // Pet Actions
    feedPet,
    playWithPet,
    makePetSleep,
    wakeUpPet,
    
    // Statistics
    getGeneralStats,
    getPetRanking
};