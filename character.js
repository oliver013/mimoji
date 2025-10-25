// Character Class
class Character {
    constructor(data) {
        this.username = data.username;
        this.name = data.name;
        this.sprite = data.sprite;
        this.color = data.color;
        this.level = data.level || 1;
        this.health = data.health || 100;
        this.maxHealth = data.maxHealth || 100;
        this.energy = data.energy || 100;
        this.maxEnergy = data.maxEnergy || 100;
        this.xp = data.xp || 0;
        this.maxXp = data.maxXp || 100;
        this.position = data.position || { x: 800, y: 800 };
        this.inventory = data.inventory || {};
        this.quests = data.quests || [];
        
        // Combat stats
        this.attack = 10 + (this.level * 2);
        this.defense = 5 + this.level;
        this.speed = 8 + Math.floor(this.level / 2);
        
        // Movement state
        this.direction = 'down';
        this.isMoving = false;
    }
    
    updateStats() {
        document.getElementById('health-bar').style.width = `${(this.health / this.maxHealth) * 100}%`;
        document.getElementById('health-value').textContent = `${Math.floor(this.health)}/${this.maxHealth}`;
        
        document.getElementById('energy-bar').style.width = `${(this.energy / this.maxEnergy) * 100}%`;
        document.getElementById('energy-value').textContent = `${Math.floor(this.energy)}/${this.maxEnergy}`;
        
        document.getElementById('xp-bar').style.width = `${(this.xp / this.maxXp) * 100}%`;
        document.getElementById('xp-value').textContent = `${this.xp}/${this.maxXp}`;
        
        document.getElementById('player-name').textContent = this.name;
        document.getElementById('player-level').textContent = `Level ${this.level}`;
    }
    
    updateInventoryDisplay() {
        const inventorySlots = document.getElementById('inventory-slots');
        inventorySlots.innerHTML = '';
        
        // Create 10 inventory slots
        for (let i = 0; i < 10; i++) {
            const slot = document.createElement('div');
            slot.className = 'inventory-slot';
            inventorySlots.appendChild(slot);
        }
        
        // Fill slots with items
        let slotIndex = 0;
        for (const [itemName, count] of Object.entries(this.inventory)) {
            if (slotIndex < 10) {
                const slot = inventorySlots.children[slotIndex];
                
                const itemNameElement = document.createElement('div');
                itemNameElement.textContent = itemName;
                
                const itemCountElement = document.createElement('div');
                itemCountElement.className = 'item-count';
                itemCountElement.textContent = count;
                
                slot.appendChild(itemNameElement);
                slot.appendChild(itemCountElement);
                
                slotIndex++;
            }
        }
    }
    
    updateQuestDisplay() {
        const questList = document.getElementById('quest-list');
        questList.innerHTML = '';
        
        this.quests.forEach(quest => {
            const questItem = document.createElement('li');
            questItem.textContent = `${quest.title}: ${quest.progress}/${quest.target}`;
            
            if (quest.completed) {
                questItem.style.color = '#2ecc71';
                questItem.textContent += ' (Completed)';
            }
            
            questList.appendChild(questItem);
        });
    }
    
    addToInventory(itemName, count = 1) {
        if (!this.inventory[itemName]) {
            this.inventory[itemName] = 0;
        }
        
        this.inventory[itemName] += count;
        this.updateInventoryDisplay();
    }
    
    addXp(amount) {
        this.xp += amount;
        
        // Level up if XP reaches max
        if (this.xp >= this.maxXp) {
            this.levelUp();
        }
        
        this.updateStats();
    }
    
    levelUp() {
        this.level++;
        this.xp -= this.maxXp;
        this.maxXp = Math.floor(this.maxXp * 1.5);
        this.maxHealth += 20;
        this.maxEnergy += 10;
        this.health = this.maxHealth;
        this.energy = this.maxEnergy;
        
        // Update combat stats
        this.attack = 10 + (this.level * 2);
        this.defense = 5 + this.level;
        this.speed = 8 + Math.floor(this.level / 2);
        
        alert(`Level up! ${this.name} is now level ${this.level}.`);
    }
    
    updateQuestProgress(questId, progress) {
        const quest = this.quests.find(q => q.id === questId);
        if (quest && !quest.completed) {
            quest.progress += progress;
            
            if (quest.progress >= quest.target) {
                quest.progress = quest.target;
                quest.completed = true;
                
                // Reward for completing quest
                this.addXp(50);
                
                alert(`Quest completed: ${quest.title}`);
            }
            
            this.updateQuestDisplay();
        }
    }
    
    consumeEnergy(amount) {
        if (this.energy >= amount) {
            this.energy -= amount;
            this.updateStats();
            return true;
        }
        return false;
    }
    
    regenerateStats() {
        // Regenerate energy
        if (this.energy < this.maxEnergy) {
            this.energy += 0.02;
            if (this.energy > this.maxEnergy) {
                this.energy = this.maxEnergy;
            }
        }
        
        // Regenerate health (slower)
        if (this.health < this.maxHealth) {
            this.health += 0.005;
            if (this.health > this.maxHealth) {
                this.health = this.maxHealth;
            }
        }
        
        this.updateStats();
    }
    
    takeDamage(amount) {
        this.health -= amount;
        if (this.health < 0) {
            this.health = 0;
        }
        this.updateStats();
        
        return this.health <= 0;
    }
    
    heal(amount) {
        this.health += amount;
        if (this.health > this.maxHealth) {
            this.health = this.maxHealth;
        }
        this.updateStats();
    }
    
    saveCharacter() {
        localStorage.setItem(`rpg_character_${this.username}`, JSON.stringify({
            username: this.username,
            name: this.name,
            sprite: this.sprite,
            color: this.color,
            level: this.level,
            health: this.health,
            maxHealth: this.maxHealth,
            energy: this.energy,
            maxEnergy: this.maxEnergy,
            xp: this.xp,
            maxXp: this.maxXp,
            position: this.position,
            inventory: this.inventory,
            quests: this.quests
        }));
    }
}