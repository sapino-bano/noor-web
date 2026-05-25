// ================================
// NOORUL IISaan Academy JS
// ================================


// WhatsApp Admission Form Handler
document.getElementById("admissionForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const course = document.getElementById("course").value.trim();

  if (!name || !email || !course) {
    alert("Please fill all fields before submitting.");
    return;
  }

  const message =
    `📚 Admission Request%0A` +
    `👤 Name: ${name}%0A` +
    `📧 Email: ${email}%0A` +
    `📖 Course: ${course}%0A%0A` +
    `Please guide me about admission.`;

  const whatsappURL = `https://wa.me/923439243677?text=${message}`;

  window.open(whatsappURL, "_blank");
});


// Smooth scroll for navigation links
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");

    if (targetId.startsWith("#")) {
      e.preventDefault();

      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: "smooth"
        });
      }
    }
  });
});


// Scroll animation (fade + slide)
const animatedElements = document.querySelectorAll(".section, .card, .header");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.15 }
);

animatedElements.forEach(el => {
  el.classList.add("animate");
  observer.observe(el);
});