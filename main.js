const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#mainNav");
if (menuButton && mainNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

const filterButtons = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const selected = button.dataset.filter;
    projects.forEach(project => {
      project.hidden = selected !== "all" && project.dataset.cat !== selected;
    });
  });
});

const form = document.querySelector("#contactForm");
if (form) {
  form.addEventListener("submit", event => {
    event.preventDefault();
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();
    const validEmail = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
    document.querySelector("#nameError").textContent = name ? "" : "Please enter your name.";
    document.querySelector("#emailError").textContent = validEmail ? "" : "Please enter a valid email address.";
    document.querySelector("#messageError").textContent = message.length >= 10 ? "" : "Please enter at least 10 characters.";
    const status = document.querySelector("#formStatus");
    if (name && validEmail && message.length >= 10) {
      status.textContent = "Thank you. Your enquiry has been checked successfully (demo only).";
      form.reset();
    } else {
      status.textContent = "Please correct the highlighted fields.";
    }
  });
}
