// ===============================
// Organ Donation Awareness Portal
// script.js
// ===============================

// ---------- FAQ Accordion ----------

const questions = document.querySelectorAll(".question");

questions.forEach((question) => {

    question.addEventListener("click", () => {

        const answer = question.nextElementSibling;

        // Close other answers
        document.querySelectorAll(".answer").forEach((item) => {
            if (item !== answer) {
                item.style.display = "none";
            }
        });

        // Toggle selected answer
        if (answer.style.display === "block") {
            answer.style.display = "none";
        } else {
            answer.style.display = "block";
        }

    });

});

// ---------- Back To Top Button ----------

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ---------- Smooth Navigation ----------

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click", function (e) {

        const href = this.getAttribute("href");

        // Only smooth scroll for section IDs on the same page
        if (href.startsWith("#")) {

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        }

        // For links like about.html, gallery.html, contact.html,
        // donate-now.html, let the browser navigate normally.

    });

});

// ---------- Navbar Shadow ----------

const navbar = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        navbar.style.boxShadow = "0 5px 15px rgba(0,0,0,0.2)";
    } else {
        navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
    }

});

// ---------- Fade-in Animation ----------

const elements = document.querySelectorAll(".card, .story");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

}, {
    threshold: 0.2
});

elements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(40px)";
    element.style.transition = "all 0.6s ease";

    observer.observe(element);

});

// ---------- Welcome Message ----------

window.addEventListener("load", () => {

    console.log("Welcome to Organ Donation Awareness Portal!");

});

// ---------- Current Year in Footer (Optional) ----------

const copy = document.querySelector(".copy");

if (copy) {
    copy.innerHTML =
        `© ${new Date().getFullYear()} Organ Donation Awareness Portal | All Rights Reserved.`;
}