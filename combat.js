// Combat System
class CombatSystem {
    constructor(player) {
        this.player = player;
        this.enemy = null;
        this.inCombat = false;
        
        this.combatModal = document.getElementById('combat-modal');
        this.playerCombatElement = document.getElementById('player-combat');
        this.enemyCombatElement = document.getElementById('enemy-combat');
        this.playerHealthElement = document.getElementById('player-combat-health');
        this.enemyHealthElement = document.getElementById('enemy-combat-health');
        this.playerHealthValueElement = document.getElementById('player-combat-health-value');
        this.enemyHealthValueElement = document.getElementById('enemy-combat-health-value');
        this.combatLogElement = document.getElementById('combat-log');
        
        this.attackBtn = document.getElementById('attack-btn');
        this.specialBtn = document.getElementById('special-btn');
        this.healBtn = document.getElementById('heal-btn');
        this.fleeBtn = document.getElementById('flee-btn');
        
        this.initEventListeners();
    }
    
    initEventListeners() {
        this.attackBtn.addEventListener('click', () => this.playerAttack());
        this.specialBtn.addEventListener('click', () => this.playerSpecialAttack());
        this.healBtn.addEventListener('click', () => this.playerHeal());
        this.fleeBtn.addEventListener('click', () => this.attemptFlee());
    }
    
    startCombat(enemy) {
        this.enemy = {
            name: 'Enemy',
            type: enemy.type,
            level: Math.max(1, this.player.level - 1 + Math.floor(Math.random() * 3)),
            health: enemy.health,
            maxHealth: enemy.health,
            attack: 8 + Math.floor(Math.random() * 5),
            defense: 3 + Math.floor(Math.random() * 3),
            speed: 5 + Math.floor(Math.random() * 5)
        };
        
        this.inCombat = true;
        this.combatModal.classList.remove('hidden');
        
        // Set up combat display
        this.playerCombatElement.className = `sprite-${this.player.color}`;
        
        this.updateCombatDisplay();
        
        this.addToCombatLog(`Combat started with ${this.enemy.name}!`);
    }
    
    updateCombatDisplay() {
        // Update health bars
        const playerHealthPercent = (this.player.health / this.player.maxHealth) * 100;
        this.playerHealthElement.style.width = `${playerHealthPercent}%`;
        this.playerHealthValueElement.textContent = `${Math.floor(this.player.health)}/${this.player.maxHealth}`;
        
        const enemyHealthPercent = (this.enemy.health / this.enemy.maxHealth) * 100;
        this.enemyHealthElement.style.width = `${enemyHealthPercent}%`;
        this.enemyHealthValueElement.textContent = `${Math.floor(this.enemy.health)}/${this