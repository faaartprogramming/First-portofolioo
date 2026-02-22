document.addEventListener("DOMContentLoaded", () => {

  /* ======================
     SCROLL REVEAL CARD
  ====================== */
  const cards = document.querySelectorAll('.card');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(card => observer.observe(card));


  /* ======================
     BUTTON BACK TO TOP
  ====================== */
  const topBtn = document.getElementById("topBtn");

  window.addEventListener("scroll", () => {
    topBtn.style.display = window.scrollY > 300 ? "block" : "none";
  });

  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });


  /* ======================
     TYPING EFFECT
  ====================== */
  const text = "FAA ART PROGRAMMING";
  const typingEl = document.getElementById("typing");
  let index = 0;

  function typingEffect() {
    if (index < text.length) {
      typingEl.textContent += text.charAt(index);
      index++;
      setTimeout(typingEffect, 100);
    }
  }

  typingEffect();


  /* ======================
     POPUP SAAT LINK KONTAK DIKLIK
  ====================== */
  const contactLinks = document.querySelectorAll(".contact-link");
  const popup = document.getElementById("popup");

  contactLinks.forEach(link => {
    link.addEventListener("click", () => {
      popup.classList.add("show");

      setTimeout(() => {
        popup.classList.remove("show");
      }, 2500);
    });
  });

});


/* ======================
   PARTICLE BACKGROUND
====================== */
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

function createParticles() {
  particles = [];
  for (let i = 0; i < 50; i++) { // ringan untuk HP
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: 1.5,
      dx: (Math.random() - 0.5) * 0.5,
      dy: (Math.random() - 0.5) * 0.5
    });
  }
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(56,189,248,0.6)";
    ctx.fill();
  });

  connectParticles();
}

function moveParticles() {
  particles.forEach(p => {
    p.x += p.dx;
    p.y += p.dy;

    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
  });
}

function connectParticles() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 100) {
        ctx.strokeStyle = "rgba(56,189,248,0.1)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
}

function animate() {
  drawParticles();
  moveParticles();
  requestAnimationFrame(animate);
}

window.addEventListener("resize", () => {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  createParticles();
});

createParticles();
animate();