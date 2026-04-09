// Representación del tablero
let ancho = 36;
let alto = 36;
let matriz = Array.from({ length: ancho }, () =>
  Array.from({ length: alto }, () => 0),
);
/*
matriz[3][5] = 1;
matriz[4][5] = 1;
matriz[5][5] = 1;
matriz[3][3] = 1;
matriz[3][4] = 1;
matriz[7][5] = 1;
*/
let tabla = document.getElementById("tabla");
let matrizTabla = Array.from({ length: ancho }, () =>
  Array.from({ length: alto }, () => 0),
);

function newTabla() {
    tabla.remove();
    tabla = document.createElement("table");
    document.body.appendChild(tabla);
    drawTabla();
}

function drawTabla() {
  for (let i = 0; i < matriz.length; i++) {
    let newRow = document.createElement("tr");
    tabla.appendChild(newRow);
    for (let j = 0; j < matriz[i].length; j++) {
      let newCell = document.createElement("td");
      newRow.appendChild(newCell);
      matrizTabla[i][j] = newCell;
      newCell.style.height = 10;
      newCell.style.width = 10;
      matriz[i][j] = Math.random() < 0.1 ? 1 : 0;
      if (matriz[i][j] == 0) {
        newCell.style.backgroundColor = "Black";
      }else{
        newCell.style.backgroundColor = "Red";
      }
    }
  }
}

function cellAlive(cell) {
    cell.style.backgroundColor = "Red";
}
function cellDead(cell) {
    cell.style.backgroundColor = "Black";
}

function checkCell(x, y) {
  let liveNeighbour = 0;
  if (x == 0) {
    if (y == 0) {
      for (let i = 0; i < 2; i++) {
        if (matriz[x + 1][y + 1 - i] == 1) {
          liveNeighbour++;
        }
      }
      if (matriz[x][y + 1] == 1) {
        liveNeighbour++;
      }
    } else if (y == ancho.length - 1) {
      for (let i = 0; i < 2; i++) {
        if (matriz[x + 1][y - i] == 1) {
          liveNeighbour++;
        }
      }
      if (matriz[x][y - 1] == 1) {
        liveNeighbour++;
      }
    } else {
      for (let i = 0; i < 3; i++) {
        if (matriz[x + 1][y + 1 - i] == 1) {
          liveNeighbour++;
        }
      }
      if (matriz[x][y + 1] == 1) {
        liveNeighbour++;
      }
      if (matriz[x][y - 1] == 1) {
        liveNeighbour++;
      }
    }
  } else if (x == (alto-1)) {
    if (y == 0) {
      for (let i = 0; i < 2; i++) {
        if (matriz[x - 1][y + 1 - i] == 1) {
          liveNeighbour++;
        }
      }
      if (matriz[x][y + 1] == 1) {
        liveNeighbour++;
      }
    } else if (y == ancho.length - 1) {
      for (let i = 0; i < 2; i++) {
        if (matriz[x - 1][y - i] == 1) {
          liveNeighbour++;
        }
      }
      if (matriz[x][y - 1] == 1) {
        liveNeighbour++;
      }
    } else {
      for (let i = 0; i < 3; i++) {
        if (matriz[x - 1][y + 1 - i] == 1) {
          liveNeighbour++;
        }
      }
      if (matriz[x][y + 1] == 1) {
        liveNeighbour++;
      }
      if (matriz[x][y - 1] == 1) {
        liveNeighbour++;
      }
    }
  } else {
    if (y == 0) {
      for (let i = 0; i < 2; i++) {
        if (matriz[x - 1][y + 1 - i] == 1) {
          liveNeighbour++;
        }
      }
      for (let i = 0; i < 2; i++) {
        //console.log(x);
        if (matriz[x + 1][y + 1 - i] == 1) {
          liveNeighbour++;
        }
      }
      if (matriz[x][y + 1] == 1) {
        liveNeighbour++;
      }
    } else if (y == ancho.length - 1) {
      for (let i = 0; i < 2; i++) {
        if (matriz[x - 1][y - i] == 1) {
          liveNeighbour++;
        }
      }
      for (let i = 0; i < 2; i++) {
        if (matriz[x + 1][y - i] == 1) {
          liveNeighbour++;
        }
      }
      if (matriz[x][y - 1] == 1) {
        liveNeighbour++;
      }
    } else {
      for (let i = 0; i < 3; i++) {
        if (matriz[x - 1][y + 1 - i] == 1) {
          liveNeighbour++;
        }
      }
      for (let i = 0; i < 3; i++) {
        if (matriz[x + 1][y + 1 - i] == 1) {
          liveNeighbour++;
        }
      }
      if (matriz[x][y + 1] == 1) {
        liveNeighbour++;
      }
      if (matriz[x][y - 1] == 1) {
        liveNeighbour++;
      }
    }
  }

  if (matriz[x][y] == 0) {
    if (liveNeighbour == 3) {
      matriz[x][y] = 1;
      cellAlive(matrizTabla[x][y]);
    }
  } else {
    if (liveNeighbour > 3) {
      matriz[x][y] = 0;
      cellDead(matrizTabla[x][y]);
    } else if (liveNeighbour < 2) {
      matriz[x][y] = 0;
      cellDead(matrizTabla[x][y]);
    }
  }
}

function checkTable() {
  for (let i = 0; i < matriz.length; i++) {
    for (let j = 0; j < matriz[i].length; j++) {
      checkCell(i, j);
    }
  }
}

drawTabla();
setInterval(checkTable, 100);