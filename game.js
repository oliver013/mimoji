// Main Game Class
class Game {
    constructor(characterData) {
        this.gameMap = new GameMap();
        this.character = new Character(characterData);
        this.playerController = new PlayerController(this.character, this.gameMap);
        this.combatSystem = new CombatSystem(this.character);
        
        // Initialize game
        this.init();
        
        // Start game loop
        this.gameLoop();
        
        // Auto-save every minute
        setInterval(() => this.saveGame(), 60000);
    }
    
    init() {
        // Update HUD
        this.character.updateStats();
        this.character.updateInventoryDisplay();
        this.character.updateQuestDisplay();
    }
    
    gameLoop() {
        // Update player movement
        this.playerController.update();
        
        // Regenerate stats
        this.character.regenerateStats();
        
        // Continue game loop
        requestAnimationFrame(() => this.gameLoop());
    }
    
    interactWithObject(object) {
        // Check if in combat
        if (this.combatSystem.inCombat) return;
        
        // Check if player has enough energy
        if (!this.character.consumeEnergy(5)) {
            alert('Not enough energy!');
            return;
        }
        
        // Handle interaction based on object type
        if (object.type === 'plant') {
            this.harvestPlant(object);
        } else if (object.type === 'enemy') {
            this.startCombat(object);
        }
    }
    
    harvestPlant(plant) {
        // Add random loot
        const lootType = Math.random() < 0.7 ? 'herb' : 'fruit';
        const lootAmount = Math.floor(Math.random() * 2) + 1;
        
        this.character.addToInventory(lootType, lootAmount);
        
        // Update quest progress
        this.character.updateQuestProgress('quest1', 1);
        
        // Remove plant from map
        this.gameMap.removeObject(plant);
        
        // Add XP
        this.character.addXp(5);
    }
    
    startCombat(enemy) {
        this.combatSystem.startCombat(enemy);
    }
    
    removeEnemy(enemy) {
        // Find the enemy object in the map
        const mapEnemy = this.gameMap.objects.find(obj => 
            obj.type === 'enemy' && 
            obj.position.x === enemy.position.x && 
            obj.position.y === enemy.position.y
        );
        
        if (mapEnemy) {
            this.gameMap.removeObject(mapEnemy);
        }
    }
    
    saveGame() {
        this.character.saveCharacter();
        console.log('Game saved!');
    }
}