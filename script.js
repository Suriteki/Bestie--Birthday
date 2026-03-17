function openEnvelope() {
  document.getElementById("start").classList.add("hidden");
  document.getElementById("envelope").classList.remove("hidden");
}

function openLetter() {
  document.getElementById("envelope").classList.add("hidden");
  document.getElementById("letter").classList.remove("hidden");

  let text = "From the day you came into my life, everything became more fun 😎✨ ";
  let i = 0;

  let typing = setInterval(() => {
    document.getElementById("text").innerHTML += text.charAt(i);
    i++;
    if (i >= text.length) clearInterval(typing);
  }, 40);
}

function showFinal() {
  document.getElementById("letter").classList.add("hidden");
  document.getElementById("final").classList.remove("hidden");
}

/* Fireworks */
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

function createFirework() {
  let x = Math.random() * canvas.width;
  let y = Math.random() * canvas.height / 2;

  for (let i = 0; i < 50; i++) {
    particles.push({
      x: x,
      y: y,
      dx: (Math.random() - 0.5) * 5,
      dy: (Math.random() - 0.5) * 5,
      life: 100
    });
  }
}

function animate() {
  ctx.fillStyle = "rgba(0,0,0,0.2)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p, i) => {
    ctx.fillStyle = "white";
    ctx.fillRect(p.x, p.y, 2, 2);

    p.x += p.dx;
    p.y += p.dy;
    p.life--;

    if (p.life <= 0) particles.splice(i, 1);
  });

  requestAnimationFrame(animate);
}

setInterval(createFirework, 800);
animate();