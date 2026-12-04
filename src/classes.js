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
            return `ship is sunk: ${this.sunk}`
        }

        return true;
    }
    isSunk() {
        if (this.sunk) return true;
        if (this.timesHit >= this.length) {
            this.sunk = true;
        }
        return false;
    }
}
class Gameboard {
    constructor() {
        this.ships = [];
        this.missed = [];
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
        for (const entry of this.ships) {
            const found = entry.coords.some(([cx, cy]) => cx === x && cy === y);
            if (found) {
                entry.ship.hit();
                return;
            }
        }
        this.missed.push([x, y]);
    }
    allSunk() {
        let totalShips = this.ships.length;
        let sunkShips = 0;
        for (const entry of this.ships) {
            if (entry.ship.sunk) {
                sunkShips += 1;
            }
        }
        return sunkShips === totalShips;
    }
}
class Player {
    constructor(name) {
        this.name = name;
        this.gameboard = new Gameboard();
    }
}
class Computer {
    constructor(name) {
        this.name = name;
        this.gameboard = new Gameboard();
    }
}

export {
    Ship,
    Gameboard,
    Player,
}