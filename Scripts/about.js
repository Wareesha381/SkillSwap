document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value.trim();
    const confirm = document.getElementById("confirm").checked;

    // Basic validation (HTML required also covers this, but we add friendly feedback)
    if (!name || !email || !subject || !message) {
      showStatus("Please fill in all fields before submitting.", "error");
      return;
    }

    if (!confirm) {
      showStatus("Please confirm that the information entered is appropriate.", "error");
      return;
    }

    // Simple email format check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      showStatus("Please enter a valid email address.", "error");
      return;
    }

    // Prototype: no real backend — just simulate success
    showStatus(
      `Thank you, ${name}! Your message has been received. (This is a prototype — no message was actually sent.)`,
      "success"
    );

    form.reset();
  });

  function showStatus(message, type) {
    status.textContent = message;
    status.className = "form-status " + type;
  }
});