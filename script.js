// Mobile navigation: open and close the menu button.
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// Check the contact form fields, then hand the message to the visitor's email app.
const form = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !message) {
    formMsg.textContent = "Please complete all fields.";
    formMsg.className = "form-msg error";
    return;
  }
  if (!emailPattern.test(email)) {
    formMsg.textContent = "Please enter a valid email address.";
    formMsg.className = "form-msg error";
    return;
  }

  // Open the visitor's email app with the message filled in (no backend needed).
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${message}\n\nName: ${name}\nEmail: ${email}`);
  window.location.href = `mailto:furqanadil545@gmail.com?subject=${subject}&body=${body}`;

  formMsg.textContent = "Opening your email app. If nothing opens, email furqanadil545@gmail.com directly.";
  formMsg.className = "form-msg success";
});

// Show the current year automatically.
document.getElementById("year").textContent = new Date().getFullYear();
