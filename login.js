// Login and Character Creation System
class LoginSystem {
    constructor() {
        this.loginScreen = document.getElementById('login-screen');
        this.characterCreationScreen = document.getElementById('character-creation');
        this.gameScreen = document.getElementById('game-screen');
        
        this.usernameInput = document.getElementById('username');
        this.loginBtn = document.getElementById('login-btn');
        this.newCharacterBtn = document.getElementById('new-character-btn');
        
        this.characterNameInput = document.getElementById('character-name');
        this.createCharacterBtn = document.getElementById('create-character-btn');
        this.backToLoginBtn = document.getElementById('back-to-login-btn');
        
        this.spriteOptions = document.querySelectorAll('.sprite-option');
        this.colorOptions = document.querySelectorAll('.color-option');
        
        this.selectedSprite = 'warrior';
        this.selectedColor = 'blue';
        
        this.initEventListeners();
    }
    
    initEventListeners() {
        this.loginBtn.addEventListener('click', () => this.login());
        this.newCharacterBtn.addEventListener('click', () => this.showCharacterCreation());
        this.createCharacterBtn.addEventListener('click', () => this.createCharacter());
        this.backToLoginBtn.addEventListener('click', () => this.showLoginScreen());
        
        this.spriteOptions.forEach(option => {
            option.addEventListener('click', () => this.selectSprite(option));
        });
        
        this.colorOptions.forEach(option => {
            option.addEventListener('click', () => this.selectColor(option));
        });
    }
    
    login() {
        const username = this.usernameInput.value.trim();
        if (!username) {
            alert('Please enter a username');
            return;
        }
        
        const savedCharacter = this.getSavedCharacter(username);
        if (savedCharacter) {
            this.startGame(savedCharacter);
        } else {
            alert('No character found for this username. Please create a new character.');
            this.showCharacterCreation();
        }
    }
    
    showCharacterCreation() {
        this.loginScreen.classList.add('hidden');
        this.characterCreationScreen.classList.remove('hidden');
    }
    
    showLoginScreen() {
        this.characterCreationScreen.classList.add('hidden');
        this.loginScreen.classList.remove('hidden');
    }
    
    selectSprite(option) {
        this.spriteOptions.forEach(opt => opt.classList.remove('selected'));
        option.classList.add('selected');
        this.selectedSprite = option.dataset.sprite;
    }
    
    selectColor(option) {
        this.colorOptions.forEach(opt => opt.classList.remove('selected'));
        option.classList.add('selected');
        this.selectedColor = option.dataset.color;
    }
    
    createCharacter() {
        const username = this.usernameInput.value.trim();
        const characterName = this.characterNameInput.value.trim();
        
        if (!username) {
            alert('Please enter a username');
            return;
        }
        
        if (!characterName) {
            alert('Please enter a character name');
            return;
        }
        
        const character = {
            username,
            name: characterName,
            sprite: this.selectedSprite,
            color: this.selectedColor,
            level: 1,
            health: 100,
            maxHealth: 100,
            energy: 100,
            maxEnergy: 100,
            xp: 0,
            maxXp: 100,
            position: { x: 800, y: 800 },
            inventory: {},
            quests: [
                { id: 'quest1', title: 'Harvest 10 plants', progress: 0, target: 10, completed: false },
                { id: 'quest2', title: 'Defeat 5 enemies', progress: 0, target: 5, completed: false }
            ]
        };
        
        this.saveCharacter(character);
        this.startGame(character);
    }
    
    startGame(character) {
        this.loginScreen.classList.add('hidden');
        this.characterCreationScreen.classList.add('hidden');
        this.gameScreen.classList.remove('hidden');
        
        // Initialize game with character data
        window.gameInstance = new Game(character);
    }
    
    saveCharacter(character) {
        localStorage.setItem(`rpg_character_${character.username}`, JSON.stringify(character));
    }
    
    getSavedCharacter(username) {
        const savedData = localStorage.getItem(`rpg_character_${username}`);
        return savedData ? JSON.parse(savedData) : null;
    }
}

// Initialize login system when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.loginSystem = new LoginSystem();
});