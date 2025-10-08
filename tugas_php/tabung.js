const canvas = document.getElementById("myCanvas2");
const ctx = canvas.getContext("2d");

function drawCylinder(x, y, radius, height, color) {
  ctx.beginPath();
  ctx.ellipse(x, y + height / 2, radius, radius / 3, 0, 0, Math.PI); // Elips atas
  ctx.fillStyle = color;
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(x, y - height / 2, radius, radius / 3, 0, 0, Math.PI); // Elips bawah (dibuat terbalik)
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x - radius, y + height / 2);
  ctx.lineTo(x - radius, y - height / 2);
  ctx.moveTo(x + radius, y + height / 2);
  ctx.lineTo(x + radius, y - height / 2);
  ctx.stroke();
}

drawCylinder(200, 100, 50, 100, "blue");
