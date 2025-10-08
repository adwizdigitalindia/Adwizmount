// Menu toggle
const navBtn = document.querySelector(".menu-btn");
const navList = document.querySelector(".nav-list");

if (navBtn) {
  navBtn.addEventListener("click", () => {
    navList.classList.toggle("active");
  });
}

// Contact form validation
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const msg = document.getElementById("formMsg");

    if (name && email && message) {
      msg.textContent = "Thank you for reaching out! We'll get back soon.";
      msg.style.color = "green";
      form.reset();
    } else {
      msg.textContent = "Please fill out all fields.";
      msg.style.color = "red";
    }
  });
}
