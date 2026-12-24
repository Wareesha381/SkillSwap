
document.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll(".explore").forEach((button) => {
        button.addEventListener("click", () => {
            window.location.href = "./explore.html";
        });
    });

    document.querySelectorAll(".startJourney").forEach((button) => {
        button.addEventListener("click", () => {
            window.location.href = "./JoinSkillSwap.html";
        });
    });

   document.querySelector(".howitworks").addEventListener("click", () => {
            window.location.href = "./HowItWorks.html";
        });
    });
