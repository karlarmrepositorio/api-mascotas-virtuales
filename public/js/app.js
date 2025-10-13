// Virtual Pets API - Main JavaScript

class VirtualPetsAPI {
    constructor() {
        this.baseUrl = window.location.origin;
        this.pets = [];
        this.init();
    }

    // Initialize the application
    init() {
        this.showStatus('🚀 Initializing Virtual Pets API...', 'info');
        this.loadPets();
        this.setupEventListeners();
    }

    // Setup event listeners
    setupEventListeners() {
        // Create pet form
        const createBtn = document.getElementById('createPet');
        if (createBtn) {
            createBtn.addEventListener('click', () => this.createPet());
        }

        // Auto-refresh pets every 30 seconds
        setInterval(() => {
            if (this.pets.length > 0) {
                this.loadPets();
            }
        }, 30000);
    }

    // Display status messages
    showStatus(message, type = 'info') {
        const statusDiv = document.getElementById('status');
        if (statusDiv) {
            statusDiv.className = `status ${type}`;
            statusDiv.innerHTML = message;
        }
        console.log(`[${type.toUpperCase()}] ${message.replace(/<[^>]*>/g, '')}`);
    }

    // API Helper Methods
    async apiCall(endpoint, options = {}) {
        const url = `${this.baseUrl}${endpoint}`;
        const defaultOptions = {
            headers: {
                'Content-Type': 'application/json',
            },
        };

        try {
            const response = await fetch(url, { ...defaultOptions, ...options });
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }

            return await response.json();
        } catch (error) {
            console.error('API Call failed:', error);
            throw error;
        }
    }

    // Load all pets
    async loadPets() {
        try {
            const data = await this.apiCall('/api/pets');
            this.pets = data.pets || [];
            this.showStatus(`✅ Loaded ${this.pets.length} pets successfully!`, 'success');
            this.displayPets();
        } catch (error) {
            this.showStatus(`❌ Failed to load pets: ${error.message}`, 'error');
            this.displayOfflineDemo();
        }
    }

    // Create a new pet
    async createPet() {
        const name = document.getElementById('petName')?.value?.trim();
        const species = document.getElementById('petSpecies')?.value;
        const owner = document.getElementById('petOwner')?.value?.trim() || 'Anonymous';

        if (!name || !species) {
            this.showStatus('❌ Please provide pet name and species!', 'error');
            return;
        }

        try {
            const petData = { name, species, owner };
            const newPet = await this.apiCall('/api/pets', {
                method: 'POST',
                body: JSON.stringify(petData)
            });

            this.showStatus(`✅ Created pet "${name}" successfully!`, 'success');
            
            // Clear form
            document.getElementById('petName').value = '';
            document.getElementById('petOwner').value = '';
            
            // Reload pets
            this.loadPets();
        } catch (error) {
            this.showStatus(`❌ Failed to create pet: ${error.message}`, 'error');
        }
    }

    // Pet Actions
    async feedPet(petId, petName) {
        try {
            await this.apiCall(`/api/pets/${petId}/feed`, { method: 'POST' });
            this.showStatus(`🍖 Fed ${petName} successfully!`, 'success');
            this.loadPets();
        } catch (error) {
            this.showStatus(`❌ Failed to feed ${petName}: ${error.message}`, 'error');
        }
    }

    async playWithPet(petId, petName) {
        try {
            await this.apiCall(`/api/pets/${petId}/play`, { method: 'POST' });
            this.showStatus(`🎮 Played with ${petName}!`, 'success');
            this.loadPets();
        } catch (error) {
            this.showStatus(`❌ Failed to play with ${petName}: ${error.message}`, 'error');
        }
    }

    async putPetToSleep(petId, petName) {
        try {
            await this.apiCall(`/api/pets/${petId}/sleep`, { method: 'POST' });
            this.showStatus(`😴 ${petName} is now sleeping!`, 'success');
            this.loadPets();
        } catch (error) {
            this.showStatus(`❌ Failed to put ${petName} to sleep: ${error.message}`, 'error');
        }
    }

    async wakePetUp(petId, petName) {
        try {
            await this.apiCall(`/api/pets/${petId}/wake`, { method: 'POST' });
            this.showStatus(`😊 ${petName} is now awake!`, 'success');
            this.loadPets();
        } catch (error) {
            this.showStatus(`❌ Failed to wake ${petName}: ${error.message}`, 'error');
        }
    }

    async deletePet(petId, petName) {
        if (!confirm(`Are you sure you want to delete ${petName}? This action cannot be undone.`)) {
            return;
        }

        try {
            await this.apiCall(`/api/pets/${petId}`, { method: 'DELETE' });
            this.showStatus(`🗑️ Deleted ${petName} successfully!`, 'success');
            this.loadPets();
        } catch (error) {
            this.showStatus(`❌ Failed to delete ${petName}: ${error.message}`, 'error');
        }
    }

    // Display pets in the UI
    displayPets() {
        const container = document.getElementById('petsContainer');
        if (!container) return;

        if (this.pets.length === 0) {
            container.innerHTML = `
                <div class="status info">
                    <strong>📝 No pets found!</strong><br>
                    Create your first virtual pet using the form above.
                </div>
            `;
            return;
        }

        container.innerHTML = this.pets.map(pet => this.generatePetHTML(pet)).join('');
    }

    // Generate HTML for a single pet
    generatePetHTML(pet) {
        const statusEmoji = pet.sleeping ? '😴' : '😊';
        const moodEmoji = this.getMoodEmoji(pet.happiness);
        const healthColor = this.getHealthColor(pet.health);

        return `
            <div class="pet" id="pet-${pet._id}">
                <div class="pet-header">
                    <div>
                        <span class="pet-name">${statusEmoji} ${pet.name}</span>
                        <span class="pet-species">${pet.species}</span>
                    </div>
                    <div class="pet-info">
                        <small>Owner: ${pet.owner || 'Unknown'}</small><br>
                        <small>Level ${pet.level} (${pet.experience} XP)</small>
                    </div>
                </div>

                <div class="stats">
                    <div class="stat">
                        <span class="stat-value" style="color: ${healthColor}">${pet.health}</span>
                        <span class="stat-label">❤️ Health</span>
                    </div>
                    <div class="stat">
                        <span class="stat-value">${pet.hunger}</span>
                        <span class="stat-label">🍖 Hunger</span>
                    </div>
                    <div class="stat">
                        <span class="stat-value">${pet.happiness} ${moodEmoji}</span>
                        <span class="stat-label">😊 Happiness</span>
                    </div>
                    <div class="stat">
                        <span class="stat-value">${pet.energy}</span>
                        <span class="stat-label">⚡ Energy</span>
                    </div>
                </div>

                <div class="pet-actions">
                    <button class="btn" onclick="petAPI.feedPet('${pet._id}', '${pet.name}')"
                            ${pet.hunger >= 80 ? 'disabled title="Pet is not hungry"' : ''}>
                        🍖 Feed
                    </button>
                    <button class="btn" onclick="petAPI.playWithPet('${pet._id}', '${pet.name}')"
                            ${pet.energy < 20 || pet.sleeping ? 'disabled title="Pet needs rest"' : ''}>
                        🎮 Play
                    </button>
                    ${pet.sleeping ? 
                        `<button class="btn secondary" onclick="petAPI.wakePetUp('${pet._id}', '${pet.name}')">
                            😊 Wake Up
                        </button>` :
                        `<button class="btn secondary" onclick="petAPI.putPetToSleep('${pet._id}', '${pet.name}')"
                                ${pet.energy > 80 ? 'disabled title="Pet is not tired"' : ''}>
                            😴 Sleep
                        </button>`
                    }
                    <button class="btn delete" onclick="petAPI.deletePet('${pet._id}', '${pet.name}')">
                        🗑️ Delete
                    </button>
                </div>

                <div class="pet-status">
                    <small>Last updated: ${new Date(pet.updatedAt).toLocaleString()}</small>
                </div>
            </div>
        `;
    }

    // Helper methods for pet status
    getMoodEmoji(happiness) {
        if (happiness >= 80) return '😄';
        if (happiness >= 60) return '😊';
        if (happiness >= 40) return '😐';
        if (happiness >= 20) return '😕';
        return '😢';
    }

    getHealthColor(health) {
        if (health >= 80) return '#28a745';
        if (health >= 60) return '#ffc107';
        if (health >= 40) return '#fd7e14';
        return '#dc3545';
    }

    // Offline demo fallback
    displayOfflineDemo() {
        const container = document.getElementById('petsContainer');
        if (!container) return;

        const demoData = [
            {
                _id: 'demo1',
                name: 'Demo Dog',
                species: 'Dog',
                owner: 'Demo User',
                health: 85,
                hunger: 60,
                happiness: 75,
                energy: 70,
                sleeping: false,
                level: 3,
                experience: 150,
                updatedAt: new Date().toISOString()
            },
            {
                _id: 'demo2',
                name: 'Sleepy Cat',
                species: 'Cat',
                owner: 'Demo User',
                health: 90,
                hunger: 30,
                happiness: 80,
                energy: 25,
                sleeping: true,
                level: 2,
                experience: 75,
                updatedAt: new Date().toISOString()
            }
        ];

        this.pets = demoData;
        this.showStatus('📺 Showing offline demo data (API not available)', 'warning');
        container.innerHTML = this.pets.map(pet => this.generatePetHTML(pet)).join('');
    }

    // Test API connectivity
    async testAPI() {
        try {
            await this.apiCall('/api/pets');
            this.showStatus('✅ API is working correctly!', 'success');
            return true;
        } catch (error) {
            this.showStatus(`❌ API test failed: ${error.message}`, 'error');
            return false;
        }
    }
}

// Global variable for access from HTML
let petAPI;

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    petAPI = new VirtualPetsAPI();
    
    // Add global test function
    window.testAPI = () => petAPI.testAPI();
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = VirtualPetsAPI;
}