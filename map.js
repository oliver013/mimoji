// Game Map Class
class GameMap {
    constructor() {
        this.mapElement = document.getElementById('game-map');
        this.mapWidth = 100;
        this.mapHeight = 100;
        this.tileSize = 16;
        this.mapData = [];
        this.objects = [];
        
        this.generateMap();
    }
    
    generateMap() {
        // Clear existing map
        this.mapElement.innerHTML = '';
        this.mapData = [];
        this.objects = [];
        
        // Generate base terrain
        for (let y = 0; y < this.mapHeight; y++) {
            const row = [];
            for (let x = 0; x < this.mapWidth; x++) {
                let tileType = 'grass';
                
                // Create water around the edges
                if (x < 5 || x > this.mapWidth - 6 || y < 5 || y > this.mapHeight - 6) {
                    tileType = 'water';
                }
                
                // Create village in the center
                if (x > 45 && x < 55 && y > 45 && y < 55) {
                    tileType = 'path';
                }
                
                // Create forest area
                if (x > 15 && x < 35 && y > 15 && y < 35) {
                    if (Math.random() < 0.6) {
                        tileType = 'grass';
                    } else {
                        tileType = 'tree';
                    }
                }
                
                // Create dungeon area
                if (x > 65 && x < 85 && y > 65 && y < 85) {
                    if (Math.random() < 0.7) {
                        tileType = 'rock';
                    } else {
                        tileType = 'path';
                    }
                }
                
                row.push({
                    type: tileType,
                    walkable: tileType !== 'water' && tileType !== 'tree' && tileType !== 'rock' && tileType !== 'house'
                });
                
                // Create tile element
                const tile = document.createElement('div');
                tile.className = `tile tile-${tileType}`;
                tile.style.gridColumnStart = x + 1;
                tile.style.gridRowStart = y + 1;
                this.mapElement.appendChild(tile);
            }
            this.mapData.push(row);
        }
        
        // Add houses to village
        this.addHouse(48, 48);
        this.addHouse(52, 48);
        this.addHouse(48, 52);
        this.addHouse(52, 52);
        
        // Add dungeon entrance
        this.addDungeon(75, 75);
        
        // Add interactive objects
        this.addInteractiveObjects();
    }
    
    addHouse(x, y) {
        const house = document.createElement('div');
        house.className = 'tile tile-house';
        house.style.gridColumnStart = x + 1;
        house.style.gridRowStart = y + 1;
        this.mapElement.appendChild(house);
        
        // Mark as not walkable
        this.mapData[y][x].type = 'house';
        this.mapData[y][x].walkable = false;
    }
    
    addDungeon(x, y) {
        const dungeon = document.createElement('div');
        dungeon.className = 'tile tile-dungeon';
        dungeon.style.gridColumnStart = x + 1;
        dungeon.style.gridRowStart = y + 1;
        this.mapElement.appendChild(dungeon);
        
        // Mark as walkable (can enter dungeon)
        this.mapData[y][x].type = 'dungeon';
        this.mapData[y][x].walkable = true;
    }
    
    addInteractiveObjects() {
        // Add plants in the forest area
        for (let i = 0; i < 30; i++) {
            const x = Math.floor(Math.random() * 20) + 15;
            const y = Math.floor(Math.random() * 20) + 15;
            
            if (this.mapData[y][x].walkable) {
                this.addObject(x, y, 'plant', true);
            }
        }
        
        // Add enemies in the dungeon area
        for (let i = 0; i < 20; i++) {
            const x = Math.floor(Math.random() * 20) + 65;
            const y = Math.floor(Math.random() * 20) + 65;
            
            if (this.mapData[y][x].walkable) {
                this.addObject(x, y, 'enemy', true);
            }
        }
        
        // Add some random plants and enemies elsewhere
        for (let i = 0; i < 50; i++) {
            const x = Math.floor(Math.random() * this.mapWidth);
            const y = Math.floor(Math.random() * this.mapHeight);
            
            if (this.mapData[y][x].walkable && Math.random() < 0.5) {
                this.addObject(x, y, 'plant', true);
            } else if (this.mapData[y][x].walkable) {
                this.addObject(x, y, 'enemy', true);
            }
        }
    }
    
    addObject(x, y, type, interactive = false) {
        const object = document.createElement('div');
        object.className = `tile tile-${type}`;
        if (interactive) {
            object.classList.add('harvestable');
        }
        
        object.style.gridColumnStart = x + 1;
        object.style.gridRowStart = y + 1;
        
        // Add to objects array
        const objectData = {
            type,
            element: object,
            position: { x, y },
            interactive,
            health: type === 'enemy' ? 30 : 10
        };
        
        this.objects.push(objectData);
        this.mapElement.appendChild(object);
        
        // Mark tile as containing an object
        this.mapData[y][x].object = objectData;
        
        // Add event listener for interactive objects
        if (interactive) {
            object.addEventListener('click', () => {
                if (window.gameInstance) {
                    window.gameInstance.interactWithObject(objectData);
                }
            });
        }
    }
    
    removeObject(object) {
        // Remove from DOM
        if (object.element && object.element.parentNode) {
            object.element.parentNode.removeChild(object.element);
        }
        
        // Remove from map data
        if (object.position) {
            const { x, y } = object.position;
            if (this.mapData[y] && this.mapData[y][x]) {
                this.mapData[y][x].object = null;
            }
        }
        
        // Remove from objects array
        this.objects = this.objects.filter(obj => obj !== object);
    }
    
    isTileWalkable(x, y) {
        // Check if coordinates are within map bounds
        if (x < 0 || x >= this.mapWidth || y < 0 || y >= this.mapHeight) {
            return false;
        }
        
        return this.mapData[y][x].walkable;
    }
    
    getObjectAtPosition(x, y) {
        if (x < 0 || x >= this.mapWidth || y < 0 || y >= this.mapHeight) {
            return null;
        }
        
        return this.mapData[y][x].object;
    }
}