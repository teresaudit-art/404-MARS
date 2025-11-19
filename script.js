/***********************************************
 * CANVAS DE ESTRELLAS
 ***********************************************/
const spaceCanvas = document.getElementById("spaceCanvas");
const sctx = spaceCanvas.getContext("2d");

function resize() {
  spaceCanvas.width = window.innerWidth;
  spaceCanvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

const stars = [];

for (let i = 0; i < 300; i++) {
  stars.push({
    x: Math.random() * spaceCanvas.width,
    y: Math.random() * spaceCanvas.height,
    size: Math.random() * 2,
    speed: Math.random() * 0.7 + 0.2,
  });
}

function drawStars() {
  sctx.clearRect(0, 0, spaceCanvas.width, spaceCanvas.height);

  stars.forEach((s) => {
    sctx.fillStyle = "white";
    sctx.globalAlpha = 0.7 + Math.sin(Date.now() / 600 + s.x) * 0.3;
    sctx.beginPath();
    sctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    sctx.fill();

    s.x -= s.speed;
    if (s.x < 0) s.x = spaceCanvas.width;
  });

  requestAnimationFrame(drawStars);
}
drawStars();

/***********************************************
 * QUIZ
 ***********************************************/
const correct = { q1: "b", q2: "b", q3: "b" };

const overlay = document.getElementById("console-overlay");
const form = document.getElementById("quizForm");
const result = document.getElementById("result");

document.getElementById("checkBtn").onclick = validate;
document.getElementById("resetBtn").onclick = () => form.reset();

function validate() {
  let ok = true;

  ["q1", "q2", "q3"].forEach((q) => {
    const chosen = form.querySelector(`input[name="${q}"]:checked`);
    const fb = document.querySelector(`.feedback[data-for="${q}"]`);
    if (!chosen) {
      fb.textContent = "Selecciona una opción";
      fb.style.color = "#ffdb7c";
      ok = false;
    } else if (chosen.value === correct[q]) {
      fb.textContent = "✔ Correcto";
      fb.style.color = "#7cffc1";
    } else {
      fb.textContent = "✖ Incorrecto";
      fb.style.color = "#ff9696";
      ok = false;
    }
  });

  if (ok) {
    result.textContent = "Calibración completada. Ajustando rumbo...";
    revealMars();
  } else {
    result.textContent = "Respuestas incorrectas.";
  }
}

/***********************************************
 * MARTE + IMPACTO
 ***********************************************/
const mars = document.getElementById("mars");

function revealMars() {
  overlay.style.opacity = "0";
  overlay.style.transition = "opacity 1s ease";
  setTimeout(() => (overlay.style.display = "none"), 1000);

  mars.style.opacity = "1";

  let scale = 0.4;

  function animateMars() {
    scale += 0.01;
    mars.style.transform = `translate(-50%, -50%) scale(${scale})`;

    if (scale < 10) {
      requestAnimationFrame(animateMars);
    } else {
      impact();
    }
  }

  animateMars();
}

function impact() {
  document.body.classList.add("impact");

  // SONIDO DE IMPACTO
  const audio = new Audio("assets/sounds/impact.mp3");
  audio.volume = 1;
  audio.play();

  // CAPA BLANCA
  const flash = document.createElement("div");
  flash.classList.add("whiteout");
  document.body.appendChild(flash);

  // DESVANECER HACIA EL BLANCO
  setTimeout(() => {
    flash.style.opacity = "1";
  }, 200);

  // MOSTRAR MENSAJE + FONDO GIF
  setTimeout(() => {
    document.body.classList.remove("impact");

    flash.style.transition = "none";
    flash.style.opacity = "1";

    // ⬇️ AQUÍ SE COLOCA EL GIF DE FONDO
    flash.style.background =
      "url('assets/gifs/impact.gif') center/cover no-repeat";

    // CRISTAL ROTO + TEXTO
    flash.innerHTML = `
        <div style="
          width:100%;
          height:100%;
          display:flex;
          flex-direction:column;
          align-items:center;
          justify-content:center;
          backdrop-filter: blur(1px);
        ">
          <img src="assets/gifs/glass_crack.png" 
               style="width:60%;max-width:700px;opacity:0.9;margin-bottom:30px;">
          
          <h1 style="
            font-family:'Bungee';
            font-size:4rem;
            color:white;
            text-shadow:0 0 15px black;
            text-align:center;
          ">
            IMPACTO DETECTADO 
          </h1>
        </div>
      `;
  }, 1000);
}
