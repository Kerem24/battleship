export function createGrid(container) {
    for (let i = 0; i < 100; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        cell.dataset.index = String(i);
        container.appendChild(cell);
    }
}