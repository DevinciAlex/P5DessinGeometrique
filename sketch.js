// Données du motif "cheval"
const chevalData = [
  1000, 10, 10, 8, 12, 9, 16, 12, 17, 13, 18, 14, 20,
  1000, 13, 18, 12, 19, 9, 21, 9, 20, 10, 19, 9, 17, 7, 20, 8, 22, 12, 22,
  1000, 12, 20, 12, 22, 13, 26, 16, 31, 18, 31, 19, 32,
  1000, 16, 31, 14, 31, 14, 32,
  1000, 14, 31, 10, 30, 12, 31, 10, 32, 10, 34, 11, 34, 11, 33, 10, 33,
  1000, 12, 32, 13, 31,
  1000, 10, 34, 16, 36,
  1000, 16, 35, 16, 37, 18, 35, 17, 34,
  1000, 17, 36, 20, 36, 22, 32, 19, 26,
  1000, 20, 36, 22, 36, 22, 34, 24, 32, 24, 30, 19, 26, 18, 23, 21, 22, 21, 24,
  30, 30, 34, 31, 36, 31, 33, 26, 32, 22, 28, 22, 27, 20, 29, 17, 30, 19, 29, 20,
  29, 21, 32, 19, 33, 18, 32, 17, 29, 16, 28, 12, 30, 10, 21, 4, 21, 2,
  18, 3, 19, 6, 24, 10, 24, 12, 22, 14, 22, 16, 23, 17,
  1000, 22, 16, 17, 16, 16, 17, 17, 18,
  1000, 16, 17, 16, 16, 10, 14, 10, 12, 12, 11, 10, 10,
  1000, 21, 21, 22, 24, 30, 30,
  1000, 24, 24, 34, 28,
  1000, 25, 23, 33, 26,
  1000, 25, 21, 27, 20,
  1000, 23, 21, 24, 19,
  1000, 27, 20, 22, 19, 22, 21,
  1000, 22, 19, 21, 20,
  1000, 23, 19, 21, 20,
  1000, 13, 34, 15, 35, 16, 34, 16, 33,
  1000, 15, 35, 15, 34, 16, 34, 15, 34, 15, 35,
  1000, 24, 12, 26, 10, 19, 5, 19, 3,
  1000, 28, 22, 25, 22,
  2000
];

// Centre du cheval dans la grille (calculé à partir des données)
const CX_GRID = 21.5;
const CY_GRID = 19.5;

function setup() {
  createCanvas(800, 600);
  background(255);
  stroke(0);
  noFill();

  
  //drawDessin36(20, 20, 420);
  
    drawDessin37(width / 2, height / 2, 600);
    
}


function draw() {
  // rien à animer ici
}

/**
 * Dessine un cheval centré en (cx, cy), tourné de "angle" radians,
 * avec une échelle "scaleFactor" (pixels par unité de la grille).
 */
function drawHorseAt(cx, cy, angle, scaleFactor) {
  const cosA = cos(angle);
  const sinA = sin(angle);

  let penDown = false;
  let px = 0;
  let py = 0;

  for (let i = 0; i < chevalData.length; ) {
    let a = chevalData[i++];

    if (a === 2000) break;      // fin des données
    if (a === 1000) {           // lève le stylo
      penDown = false;
      continue;
    }

    let b = chevalData[i++];    // (a, b) = coordonnées dans la grille

    // on place le cheval par rapport à son centre
    let localX = (a - CX_GRID) * scaleFactor;
    let localY = (CY_GRID - b) * scaleFactor; 
    // rotation du point autour du centre
    let rx = localX * cosA - localY * sinA;
    let ry = localX * sinA + localY * cosA;

    // position finale en pixels
    let x = cx + rx;
    let y = cy + ry;

    if (!penDown) {
      px = x;
      py = y;
      penDown = true;
    } else {
      line(px, py, x, y);
      px = x;
      py = y;
    }
  }
}

// Dessin 36 : suite de chevaux de plus en plus petits, face à face
function drawDessin36(originX, originY, size) {
  // I = 0 à 5 : les différentes tailles
  for (let I = 0; I <= 5; I++) {
    // J = 0 et 1 : cheval normal / symétrique
    for (let J = 0; J <= 1; J++) {
      drawOneHorse36(originX, originY, size, I, J);
    }
  }
}

function drawOneHorse36(originX, originY, size, I, J) {
  let penDown = false;
  let px = 0, py = 0;

  const s = pow(0.5, I); // facteur .5^I

  for (let k = 0; k < chevalData.length; ) {
    let a = chevalData[k++];

    if (a === 2000) break;
    if (a === 1000) {
      penDown = false;
      continue;
    }

    let b = chevalData[k++];

    // on remet la tête en haut : miroir vertical dans la grille 0–40
    let Bb = 40 - b;

    // coordonnées de base en [0,0.5] (A/80, B/80) comme dans le livre
    let Ax = a / 80.0;
    let Ay = Bb / 80.0;

    // symétrie horizontale si J=1 : facteur (1-2J) = +1 ou -1
    let sign = 1 - 2 * J;
    let sx = sign * Ax;
    let sy = Ay;

    // on applique les décalages décrits dans le texte :
    // x = 0.5 + s * sx
    // y = 1 - s + s * sy
    let xNorm = 0.5 + s * sx;
    let yNorm = s + s * sy;

    // conversion en pixels
    let x = originX + xNorm * size;
    let y = originY + yNorm * size;

    if (!penDown) {
      px = x;
      py = y;
      penDown = true;
    } else {
      line(px, py, x, y);
      px = x;
      py = y;
    }
  }
}
function drawDessin37(cx, cy, baseScale) {
  for (let I = 0; I <= 15; I++) {
    // angle : 2*I*PI/6 + PI/12
    let AN = 2 * I * PI / 6 + PI / 12;
    // facteur de réduction
    let R = pow(0.87, I);

    let scale = baseScale * R;
    drawHorseAt(cx, cy, AN, scale);
  }
}

// DESSIN 37 : neige de chevaux qui tournent et rapetissent
function drawDessin37(centerX, centerY, size) {
  // I = 0 à 15 comme dans le BASIC
  for (let I = 0; I <= 15; I++) {
    // AN = 2*I*PI/6 + PI/12
    let AN = 2 * I * PI / 6 + PI / 12;
    let CO = cos(AN);
    let SI = sin(AN);
    let R = pow(0.87, I);   // R = .87^I

    let penDown = false;
    let px = 0;
    let py = 0;

    // on relit tout le cheval pour chaque I (RESTORE dans le BASIC)
    for (let k = 0; k < chevalData.length; ) {
      let a = chevalData[k++];

      if (a === 2000) break;      // fin des données
      if (a === 1000) {           // stylo levé
        penDown = false;
        continue;
      }

      let b = chevalData[k++];

      // comme pour les autres dessins, on retourne B pour avoir la tête en haut
      let Bb = 40 - b;

      // 2200 X=.15+A/110 : Y=.15+B/110
      let X = 0.15 + a / 110.0;
      let Y = 0.15 + Bb / 110.0;

      // 2210 Xx = NP*(.5+R*(CO*X-SI*Y))
      //      Yx = NP*(.5+R*(SI*X+CO*Y))
      // Ici on normalise autour de 0.5 puis on met à l'échelle avec "size"
      let xNorm = 0.5 + R * (CO * X - SI * Y);
      let yNorm = 0.5 + R * (SI * X + CO * Y);

      // on centre tout sur (centerX, centerY)
      let x = centerX + (xNorm - 0.5) * size;
      let y = centerY + (yNorm - 0.5) * size;

      if (!penDown) {
        px = x;
        py = y;
        penDown = true;
      } else {
        line(px, py, x, y);
        px = x;
        py = y;
      }
    }
  }
}
