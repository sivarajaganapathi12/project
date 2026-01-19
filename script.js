// 1. Typing Effect
const words = ["Software Engineer", "Full Stack Developer", "Problem Solver"];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";

function type() {
    if (count === words.length) count = 0;
    currentText = words[count];
    letter = currentText.slice(0, ++index);
    document.getElementById("typing-text").textContent = letter;

    if (letter.length === currentText.length) {
        count++;
        index = 0;
        setTimeout(type, 2000);
    } else {
        setTimeout(type, 100);
    }
}
document.addEventListener("DOMContentLoaded", type);

// 2. Scroll Animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
});
document.querySelectorAll('.hidden').forEach((el) => observer.observe(el));

// 3. Form Alert
function sendMessage(event) {
    event.preventDefault();
    alert("Message sent! I'll get back to you shortly.");
}