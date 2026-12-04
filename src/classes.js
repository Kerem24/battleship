class Ship {
    constructor(name, length) {
        this.length = length;
        this.name = name;

        this.sunk = false;
        this.timesHit = 0;
    }

    hit() {
        if (this.sunk) return false;

        this.timesHit++;

        if (this.timesHit >= this.length) {
            this.sunk = true;
        }

        return true;
    }

    isSunk() {
        if (this.timesHit >= this.length) this.sunk = true;
        return this.sunk;
    }
}

class Gameboard {
    constructor(size = 10) {
        this.size = size;
        this.ships = [];
        this.missed = [];
        this.attacked = new Set();
    }

    place(name, length, x, y, direction = 'horizontal') {
        const ship = new Ship(name, length);
        const coords = [];

        for (let i = 0; i < length; i++) {
            coords.push(direction === 'horizontal' ? [x + i, y] : [x, y + i]);
        }

        this.ships.push({ ship, coords });
    }

    receiveAttack(x, y) {
        const key = `${x},${y}`;
        if (this.attacked.has(key)) return null;
        this.attacked.add(key);

        for (const entry of this.ships) {
            const found = entry.coords.some(([cx, cy]) => cx === x && cy === y);
            if (found) {
                entry.ship.hit();
                return entry.ship.sunk ? 'sunk' : 'hit';
            }
        }

        this.missed.push([x, y]);
        return 'miss';
    }

    allSunk() {
        return this.ships.every(({ ship }) => ship.sunk);
    }
}

class Player {
    constructor(name) {
        this.name = name;
        this.gameboard = new Gameboard();
    }

    attack(enemy, x, y) {
        return enemy.gameboard.receiveAttack(x, y);
    }
}

class Computer extends Player {
    constructor(name = 'Computer') {
        super(name);
        this.availableMoves = [];

        for (let y = 0; y < 10; y++) {
            for (let x = 0; x < 10; x++) {
                this.availableMoves.push([x, y]);
            }
        }
    }

    randomAttack(enemy) {
        const i = Math.floor(Math.random() * this.availableMoves.length);
        const [x, y] = this.availableMoves.splice(i, 1)[0];
        const result = enemy.gameboard.receiveAttack(x, y);
        return { x, y, result };
    }
}

export {
    Ship,
    Gameboard,
    Player,
    Computer,
};