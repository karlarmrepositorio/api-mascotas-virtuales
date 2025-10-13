const mongoose = require('mongoose');

// ========================
// PET SCHEMA
// ========================
const petSchema = new mongoose.Schema({
    // Basic Information
    name: {
        type: String,
        required: [true, 'Pet name is required'],
        trim: true,
        maxlength: [30, 'Pet name cannot be more than 30 characters']
    },
    
    species: {
        type: String,
        required: [true, 'Pet species is required'],
        enum: {
            values: ['Dog', 'Cat', 'Fish', 'Hamster', 'Parrot', 'Rabbit'],
            message: 'Invalid pet species'
        }
    },
    
    color: {
        type: String,
        default: 'Brown'
    },
    
    // Game Statistics
    level: {
        type: Number,
        default: 1,
        min: [1, 'Minimum level is 1'],
        max: [100, 'Maximum level is 100']
    },
    
    experience: {
        type: Number,
        default: 0,
        min: [0, 'Experience cannot be negative']
    },
    
    // Vital Stats (0-100)
    hunger: {
        type: Number,
        default: 50,
        min: [0, 'Hunger cannot be less than 0'],
        max: [100, 'Hunger cannot be more than 100']
    },
    
    happiness: {
        type: Number,
        default: 80,
        min: [0, 'Happiness cannot be less than 0'],
        max: [100, 'Happiness cannot be more than 100']
    },
    
    energy: {
        type: Number,
        default: 70,
        min: [0, 'Energy cannot be less than 0'],
        max: [100, 'Energy cannot be more than 100']
    },
    
    health: {
        type: Number,
        default: 100,
        min: [0, 'Health cannot be less than 0'],
        max: [100, 'Health cannot be more than 100']
    },
    
    // Timestamps and State
    birthDate: {
        type: Date,
        default: Date.now
    },
    
    lastFed: {
        type: Date,
        default: Date.now
    },
    
    lastPlayed: {
        type: Date,
        default: Date.now
    },
    
    lastRest: {
        type: Date,
        default: Date.now
    },
    
    sleeping: {
        type: Boolean,
        default: false
    },
    
    // Owner (for future features)
    owner: {
        type: String,
        default: 'Anonymous'
    }
}, {
    timestamps: true, // Automatically adds createdAt and updatedAt
    toJSON: { virtuals: true }, // Include virtual fields in JSON
    toObject: { virtuals: true }
});

// ========================
// VIRTUAL FIELDS
// ========================

// Age in days
petSchema.virtual('age').get(function() {
    const now = new Date();
    const birth = this.birthDate;
    const difference = now - birth;
    return Math.floor(difference / (1000 * 60 * 60 * 24)); // days
});

// Overall pet condition
petSchema.virtual('overallCondition').get(function() {
    const average = (this.hunger + this.happiness + this.energy + this.health) / 4;
    
    if (average >= 80) return 'Excellent';
    if (average >= 60) return 'Good';
    if (average >= 40) return 'Fair';
    if (average >= 20) return 'Poor';
    return 'Critical';
});

// Mood (estado de ánimo) - Alias para overallCondition para compatibilidad
petSchema.virtual('mood').get(function() {
    const average = (this.hunger + this.happiness + this.energy + this.health) / 4;
    
    if (average >= 80) return 'Happy';
    if (average >= 60) return 'Content';
    if (average >= 40) return 'Neutral';
    if (average >= 20) return 'Sad';
    return 'Depressed';
});

// Experience needed for next level
petSchema.virtual('expToNextLevel').get(function() {
    return this.level * 100; // 100 exp per level
});

// ========================
// SCHEMA METHODS
// ========================

// Method to feed the pet
petSchema.methods.feed = function() {
    const now = new Date();
    const timeSinceLastFeed = (now - this.lastFed) / (1000 * 60); // minutes
    
    if (timeSinceLastFeed < 5) {
        throw new Error('Pet is not hungry yet. Wait a bit.');
    }
    
    this.hunger = Math.max(0, this.hunger - 20);
    this.happiness = Math.min(100, this.happiness + 10);
    this.lastFed = now;
    this.experience += 10;
    
    this.checkLevelUp();
    
    return {
        message: `${this.name} has been fed. Looking happier!`,
        changes: {
            hunger: -20,
            happiness: +10,
            experience: +10
        }
    };
};

// Method to play with the pet
petSchema.methods.play = function() {
    const now = new Date();
    const timeSinceLastPlay = (now - this.lastPlayed) / (1000 * 60); // minutes
    
    if (timeSinceLastPlay < 3) {
        throw new Error('Pet is tired. Let it rest a bit.');
    }
    
    if (this.energy < 20) {
        throw new Error('Pet doesn\'t have enough energy to play.');
    }
    
    this.happiness = Math.min(100, this.happiness + 15);
    this.energy = Math.max(0, this.energy - 15);
    this.hunger = Math.min(100, this.hunger + 10);
    this.lastPlayed = now;
    this.experience += 15;
    
    this.checkLevelUp();
    
    return {
        message: `${this.name} had a great time playing with you!`,
        changes: {
            happiness: +15,
            energy: -15,
            hunger: +10,
            experience: +15
        }
    };
};

// Method to make the pet sleep
petSchema.methods.sleep = function() {
    if (this.sleeping) {
        throw new Error('Pet is already sleeping.');
    }
    
    this.sleeping = true;
    this.energy = Math.min(100, this.energy + 30);
    this.lastRest = new Date();
    
    return {
        message: `${this.name} is sleeping peacefully. Energy is recovering.`,
        changes: {
            energy: +30,
            sleeping: true
        }
    };
};

// Method to wake up the pet
petSchema.methods.wakeUp = function() {
    if (!this.sleeping) {
        throw new Error('Pet is already awake.');
    }
    
    const now = new Date();
    const sleepTime = (now - this.lastRest) / (1000 * 60); // minutes
    
    if (sleepTime < 2) {
        throw new Error('Let the pet sleep a bit more.');
    }
    
    this.sleeping = false;
    this.energy = Math.min(100, this.energy + Math.floor(sleepTime * 2));
    
    return {
        message: `${this.name} woke up full of energy!`,
        changes: {
            energy: `+${Math.floor(sleepTime * 2)}`,
            sleeping: false
        }
    };
};

// Check if pet levels up
petSchema.methods.checkLevelUp = function() {
    const expNeeded = this.level * 100;
    
    if (this.experience >= expNeeded && this.level < 100) {
        this.level += 1;
        this.experience = this.experience - expNeeded;
        
        // Level up bonus
        this.health = Math.min(100, this.health + 10);
        
        return true;
    }
    
    return false;
};

// ========================
// PRE-SAVE MIDDLEWARE
// ========================

// Automatic degradation of stats over time
petSchema.pre('save', function(next) {
    const now = new Date();
    
    // If more than 30 minutes since last feed, increase hunger
    const timeWithoutFood = (now - this.lastFed) / (1000 * 60);
    if (timeWithoutFood > 30) {
        const additionalHunger = Math.floor(timeWithoutFood / 30) * 5;
        this.hunger = Math.min(100, this.hunger + additionalHunger);
    }
    
    // If more than 60 minutes without play, decrease happiness
    const timeWithoutPlay = (now - this.lastPlayed) / (1000 * 60);
    if (timeWithoutPlay > 60) {
        const lostHappiness = Math.floor(timeWithoutPlay / 60) * 3;
        this.happiness = Math.max(0, this.happiness - lostHappiness);
    }
    
    next();
});

// ========================
// EXPORT MODEL
// ========================
module.exports = mongoose.model('Pet', petSchema);