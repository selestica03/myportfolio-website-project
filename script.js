const textElement = document.querySelector('.typing-text');
const words = ["Web Designer", "Student", "Creator"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    if (!textElement) return;

    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        charIndex--;
        textElement.textContent = currentWord.substring(0, charIndex);
    } else {
        charIndex++;
        textElement.textContent = currentWord.substring(0, charIndex);
    }

    let typeSpeed = isDeleting ? 100 : 150;

    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2000; // Pause at end of word
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500;
    }

    setTimeout(typeEffect, typeSpeed);
}

document.addEventListener('DOMContentLoaded', typeEffect);