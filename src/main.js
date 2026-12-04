import { Player, Computer } from "./classes.js";

const SIZE = 10;
const MIN_SHIPS = 3;
const MAX_SHIPS = 6;
const MIN_LENGTH = 2;
const MAX_LENGTH = 5;

const playerGrid = document.getElementById('player-grid');
const enemyGrid = document.getElementById('enemy-grid');
const reshuffleBtn = document.getElementById('reshuffle');

let player;
let computer;
let gameOver;
let busy;
let computerTimer = null;

function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function createGrid(container) {
    container.innerHTML = '';
    for (let i = 0; i < SIZE * SIZE; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        cell.dataset.index = String(i);
        container.appendChild(cell);
    }
}

function placeRandomFleet(gameboard) {
    const occupied = new Set();
    const shipCount = randInt(MIN_SHIPS, MAX_SHIPS);

    for (let n = 0; n < shipCount; n++) {
        const length = randInt(MIN_LENGTH, MAX_LENGTH);

        for (let attempt = 0; attempt < 200; attempt++) {
            const direction = Math.random() < 0.5 ? 'horizontal' : 'vertical';
            const maxX = direction === 'horizontal' ? SIZE - length : SIZE - 1;
            const maxY = direction === 'vertical' ? SIZE - length : SIZE - 1;
            const x = randInt(0, maxX);
            const y = randInt(0, maxY);

            const keys = [];
            for (let i = 0; i < length; i++) {
                const cx = direction === 'horizontal' ? x + i : x;
                const cy = direction === 'vertical' ? y + i : y;
                keys.push(`${cx},${cy}`);
            }

            if (keys.some((k) => occupied.has(k))) continue;

            keys.forEach((k) => occupied.add(k));
            gameboard.place(`ship-${n + 1}`, length, x, y, direction);
            break;
        }
    }
}

function render(gameboard, container, showShips) {
    const shipKeys = new Set();
    for (const { coords } of gameboard.ships) {
        for (const [x, y] of coords) shipKeys.add(`${x},${y}`);
    }

    const missKeys = new Set(gameboard.missed.map(([x, y]) => `${x},${y}`));

    [...container.children].forEach((cell, i) => {
        const x = i % SIZE;
        const y = Math.floor(i / SIZE);
        const key = `${x},${y}`;

        cell.classList.remove('ship', 'miss', 'hit');

        if (missKeys.has(key)) {
            cell.classList.add('miss');
        } else if (gameboard.attacked.has(key)) {
            cell.classList.add('hit');
        } else if (showShips && shipKeys.has(key)) {
            cell.classList.add('ship');
        }
    });
}

function renderAll() {
    render(player.gameboard, playerGrid, true);
    render(computer.gameboard, enemyGrid, false);
}

function setup() {
    clearTimeout(computerTimer);

    player = new Player('You');
    computer = new Computer();
    gameOver = false;
    busy = false;

    placeRandomFleet(player.gameboard);
    placeRandomFleet(computer.gameboard);

    createGrid(playerGrid);
    createGrid(enemyGrid);
    renderAll();
}

function computerTurn() {
    computer.randomAttack(player);
    renderAll();

    if (player.gameboard.allSunk()) {
        gameOver = true;
        setTimeout(() => alert('Computer wins!'), 50);
        return;
    }

    busy = false;
}

enemyGrid.addEventListener('click', (e) => {
    const cell = e.target.closest('.cell');
    if (!cell || gameOver || busy) return;

    const index = Number(cell.dataset.index);
    const x = index % SIZE;
    const y = Math.floor(index / SIZE);

    const result = player.attack(computer, x, y);
    if (result === null) return;

    renderAll();

    if (computer.gameboard.allSunk()) {
        gameOver = true;
        setTimeout(() => alert('You win!'), 50);
        return;
    }

    busy = true;
    computerTimer = setTimeout(computerTurn, 600);
});

reshuffleBtn.addEventListener('click', setup);

setup();