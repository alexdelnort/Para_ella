// Texto animado
const texto = `Para la luz que ilumina mis días 🌻\n
Tu sonrisa es como un campo de girasoles: cálida, brillante y llena de vida.\n
Esta página es solo un pequeño reflejo de lo mucho que significas para mí.`;

let i = 0;
function escribir() {
  if (i < texto.length) {
    document.getElementById("dedicatoria").textContent += texto.charAt(i);
    i++;
    setTimeout(escribir, 50);
  }
}
escribir();

// Canvas girasol
const canvas = document.getElementById("girasolCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth * 0.6;
canvas.height = window.innerHeight;

ctx.translate(canvas.width / 2, canvas.height / 2 + 40);

// Dibujar pétalos
for (let i = 0; i < 16; i++) {
  for (let j = 0; j < 18; j++) {
    ctx.save();
    ctx.rotate((i * 24 * Math.PI) / 180);
    ctx.beginPath();
    ctx.strokeStyle = "#FFA216";
    ctx.lineWidth = 1;
    let r = 150 - j * 6;
    ctx.arc(0, 0, r, 0, Math.PI / 2);
    ctx.stroke();
    ctx.restore();
  }
}

// Dibujar centro espiral
const golden_ang = 137.508 * Math.PI / 180;
for (let i = 0; i < 140; i++) {
  let r = 4 * Math.sqrt(i);
  let theta = i * golden_ang;
  let x = r * Math.cos(theta);
  let y = r * Math.sin(theta);
  ctx.beginPath();
  ctx.fillStyle = "#8B4513";
  ctx.arc(x, y, 2, 0, 2 * Math.PI);
  ctx.fill();
}

// Dibujar letra 'M' con puntos
function point(x, y) {
  ctx.beginPath();
  ctx.fillStyle = "#FFA216";
  ctx.arc(x, y, 4, 0, 2 * Math.PI);
  ctx.fill();
}

function draw_M(x, y) {
  const positions_m = [
    [x, y], [x, y+6], [x, y+12], [x, y+18], [x, y+24], [x, y+30],
    [x+6, y+24], [x+12, y+18], [x+18, y+24],
    [x+24, y+30], [x+24, y+24], [x+24, y+18], [x+24, y+12], [x+24, y+6], [x+24, y]
  ];
  positions_m.forEach(([px, py]) => point(px, py));
}

draw_M(-30, -100);
