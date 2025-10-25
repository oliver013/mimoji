// Player Controller
class PlayerController {
    constructor(character, gameMap) {
        this.character = character;
        this.gameMap = gameMap;
        this.playerElement = document.getElementById('player');
        this.keysPressed = {};
        
        this.updateAppearance();
        this.updatePosition();
        this.initEventListeners();
    }
    
    updateAppearance() {
        // Set color based on character selection
        this.playerElement.className = `player sprite-${this.character.color}`;
    }
    
    updatePosition() {
        // Center the player on the screen
        const mapOffset = {
            x: 500 - (this.character.position.x),
            y: 350 - (this.character.position.y)
        };
        
        // Apply position to player element
        this.playerElement.style.left = `${this.character.position.x}px`;
        this.playerElement.style.top = `${this.character.position.y}px`;
        
        // Move the map to center on player
        this.gameMap.mapElement.style.transform = `translate(${mapOffset.x}px, ${mapOffset.y}px)`;
    }
    
    initEventListeners() {
        // Keyboard controls
        window.addEventListener('keydown', (e) => {
            this.keysPressed[e.key] = true;
        });
        
        window.addEventListener('keyup', (e) => {
            this.keysPressed[e.key] = false;
            
            // Stop animation when key is released
            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'].includes(e.key)) {
                this.character.isMoving = false;
                this.playerElement.className = `player sprite-${this.character.color}`;
            }
        });
    }
    
    update() {
        const speed = 2;
        let moved = false;
        let newX = this.character.position.x;
        let newY = this.character.position.y;
        
        // Handle movement
        if (this.keysPressed['ArrowUp'] || this.keysPressed['w']) {
            newY -= speed;
            this.character.direction = 'up';
            moved = true;
        } else if (this.keysPressed['ArrowDown'] || this.keysPressed['s']) {
            newY += speed;
            this.character.direction = 'down';
            moved = true;
        }
        
        if (this.keysPressed['ArrowLeft'] || this.keysPressed['a']) {
            newX -= speed;
            this.character.direction = 'left';
            moved = true;
        } else if (this.keysPressed['ArrowRight'] || this.keysPressed['d']) {
            newX += speed;
            this.character.direction = 'right';
            moved = true;
        }
        
        // Check if movement is valid (collision detection)
        if (moved) {
            // Convert pixel position to tile coordinates
            const tileX = Math.floor(newX / this.gameMap.tileSize);
            const tileY = Math.floor(newY / this.gameMap.tileSize);
            
            // Check if the tile is walkable
            if (this.gameMap.isTileWalkable(tileX, tileY)) {
                this.character.position.x = newX;
                this.character.position.y = newY;
                
                // Consume energy when moving
                if (!this.character.isMoving) {
                    this.character.consumeEnergy(0.1);
                }
                
                // Update animation state
                this.character.isMoving = true;
                this.playerElement.className = `player sprite-${this.character.color} walking-${this.character.direction}`;
                
                // Check for object interaction by walking over
                const object = this.gameMap.getObjectAtPosition(tileX, tileY);
                if (object && object.interactive) {
                    window.gameInstance.interactWithObject(object);
                }
            }
        }
        
        this.updatePosition();
    }
}