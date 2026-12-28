document.addEventListener("DOMContentLoaded", () => {
  // Smooth-scroll for in-page anchors (nav "How It Works" links to #HowItWorks)
  const navLinks = document.querySelectorAll('a[href^="#"]');
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (targetId.length <= 1) return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // FAQ: close other open <details> when one is opened (nice UX, optional)
  const faqDetails = document.querySelectorAll(".faq-title details");
  faqDetails.forEach((detail) => {
    detail.addEventListener("toggle", () => {
      if (detail.open) {
        faqDetails.forEach((other) => {
          if (other !== detail) other.open = false;
        });
      }
    });
  });

  // "Get Started Free" hero link → ensure it goes to Join page
  const heroCta = document.querySelector(".hero-title a");
  if (heroCta && heroCta.getAttribute("href") === "signup.html") {
    heroCta.setAttribute("href", "JoinSkillSwap.html");
  }
});