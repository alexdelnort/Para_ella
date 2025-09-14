// 1. Configurar canvas
const canvas = document.getElementById("girasolCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// 2. Variables de animación
let petalIndex = 0;
let lineIndex = 0;
let centerIndex = 0;
let rotationAngle = 0;
const golden_ang = 137.508 * Math.PI / 180;

// 3. Dibujar pétalos línea por línea
function drawPetalLines() {
  if (petalIndex >= 16) {
    requestAnimationFrame(drawCenter);
    return;
  }

  ctx.save();
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate((petalIndex * 22.5 * Math.PI) / 180);

  let r = 150 - lineIndex * 6;
  ctx.beginPath();
  ctx.strokeStyle = "#FFA216";
  ctx.lineWidth = 1;
  ctx.arc(0, -r, r, 0, Math.PI / 2);
  ctx.arc(0, -r, r, Math.PI / 2, Math.PI);
  ctx.stroke();

  ctx.restore();

  lineIndex++;
  if (lineIndex < 18) {
    requestAnimationFrame(drawPetalLines);
  } else {
    lineIndex = 0;
    petalIndex++;
    requestAnimationFrame(drawPetalLines);
  }
}

// 4. Dibujar centro progresivamente
function drawCenter() {
  if (centerIndex >= 300) {
    requestAnimationFrame(startSubtleRotation);
    return;
  }

  let r = 3.5 * Math.sqrt(centerIndex);
  let theta = centerIndex * golden_ang;
  let x = r * Math.cos(theta);
  let y = r * Math.sin(theta);

  ctx.save();
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.beginPath();
  ctx.fillStyle = "#5C3317";
  ctx.arc(x, y, 2.5, 0, 2 * Math.PI);
  ctx.fill();
  ctx.restore();

  centerIndex++;
  requestAnimationFrame(drawCenter);
}

// 5. Movimiento sutil del girasol completo
function startSubtleRotation() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate(rotationAngle);

  drawFullGirasol();
  ctx.restore();

  rotationAngle += 0.0015;
  requestAnimationFrame(startSubtleRotation);
  setTimeout(() => {
  document.getElementById("dedicatoria").style.opacity = 1;
}, 3000); // Ajusta el tiempo según el ritmo de tu animación

}

// 6. Redibujar girasol completo
function drawFullGirasol() {
  // Pétalos
  for (let i = 0; i < 16; i++) {
    ctx.save();
    ctx.rotate((i * 22.5 * Math.PI) / 180);
    for (let j = 0; j < 18; j++) {
      let r = 150 - j * 6;
      ctx.beginPath();
      ctx.strokeStyle = "#FFA216";
      ctx.lineWidth = 1;
      ctx.arc(0, -r, r, 0, Math.PI / 2);
      ctx.arc(0, -r, r, Math.PI / 2, Math.PI);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Centro
  for (let i = 0; i < 300; i++) {
    let r = 3.5 * Math.sqrt(i);
    let theta = i * golden_ang;
    let x = r * Math.cos(theta);
    let y = r * Math.sin(theta);
    ctx.beginPath();
    ctx.fillStyle = "#5C3317";
    ctx.arc(x, y, 2.5, 0, 2 * Math.PI);
    ctx.fill();
    document.body.style.animationPlayState = "running";
  }
  
}



// 7. Iniciar animación
requestAnimationFrame(drawPetalLines);

