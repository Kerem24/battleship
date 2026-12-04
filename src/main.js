import { Gameboard, Player, Ship} from "./classes.js";


// Gridder
import { createGrid } from "./functions/gridder.js";

const playerGrid = document.getElementById('player-grid');
const enemyGrid = document.getElementById('enemy-grid');

createGrid(playerGrid);
createGrid(enemyGrid);