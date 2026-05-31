const puzzle = document.getElementById("puzzle");
let tiles = [];

function createTiles() {
  tiles = [];
  puzzle.innerHTML = '';
  for (let i = 1; i <= 15; i++) {
    tiles.push(i);
  }
  tiles.push(null); // empty tile
  render();
}

function render() {
  puzzle.innerHTML = '';
  tiles.forEach((value, index) => {
    const tile = document.createElement("div");
    tile.classList.add("tile");
    if (value === null) {
      tile.classList.add("empty");
    } else {
      tile.textContent = value;
      tile.addEventListener("click", () => moveTile(index));
    }
    puzzle.appendChild(tile);
  });
}

function moveTile(index) {
  const emptyIndex = tiles.indexOf(null);
  const validMoves = getValidMoves(emptyIndex);

  if (validMoves.includes(index)) {
    [tiles[index], tiles[emptyIndex]] = [tiles[emptyIndex], tiles[index]];
    render();
    if (isSolved()) {
      setTimeout(() => {
        alert("Congratulations! You solved the puzzle!");
      }, 100);
    }
  }
}

function getValidMoves(emptyIndex) {
  const moves = [];
  const row = Math.floor(emptyIndex / 4);
  const col = emptyIndex % 4;

  if (row > 0) moves.push(emptyIndex - 4); // up
  if (row < 3) moves.push(emptyIndex + 4); // down
  if (col > 0) moves.push(emptyIndex - 1); // left
  if (col < 3) moves.push(emptyIndex + 1); // right

  return moves;
}

function shuffle() {
  for (let i = 0; i < 1000; i++) {
    const emptyIndex = tiles.indexOf(null);
    const validMoves = getValidMoves(emptyIndex);
    const randomMove = validMoves[Math.floor(Math.random() * validMoves.length)];
    [tiles[emptyIndex], tiles[randomMove]] = [tiles[randomMove], tiles[emptyIndex]];
  }
  render();
}

function isSolved() {
  for (let i = 0; i < 15; i++) {
    if (tiles[i] !== i + 1) return false;
  }
  return tiles[15] === null;
}

createTiles();
