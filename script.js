// Animación de aparición
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll(".fade-in").forEach(el => observer.observe(el));

// Envío del formulario Formspree
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", async e => {
  e.preventDefault();
  status.textContent = "Enviando mensaje...";
  status.style.color = "lightgray";

  const data = new FormData(form);
  try {
    const res = await fetch(form.action, {
      method: form.method,
      body: data,
      headers: { Accept: "application/json" },
    });

    if (res.ok) {
      status.textContent = "✅ ¡Mensaje enviado correctamente!";
      status.style.color = "#00ff80";
      form.reset();
    } else {
      status.textContent = "❌ Error al enviar el mensaje.";
      status.style.color = "#ff8080";
    }
  } catch {
    status.textContent = "❌ Error de conexión. Intenta nuevamente.";
    status.style.color = "#ff8080";
  }
});
