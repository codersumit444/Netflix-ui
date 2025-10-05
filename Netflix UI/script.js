//Slider
let currentSlide = 0;

function moveSlide(direction) {
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;

    currentSlide += direction;

    if (currentSlide < 0) {
        currentSlide = totalSlides - 1;
    } else if (currentSlide >= totalSlides) {
        currentSlide = 0;
    }

    const slider = document.querySelector('.slider');
    slider.style.transform = `translateX(-${currentSlide * 28}%)`;
}


//Netflix intro anmation
window.addEventListener('DOMContentLoaded', () => {
    // Play Netflix intro sound using the audio element
    const audio = document.getElementById('netflix-intro-audio');
    if (audio) {
        audio.volume = 0.7;
        audio.play();
    }

    // Remove overlay after animation
    setTimeout(() => {
        const overlay = document.getElementById('netflix-intro-overlay');
        overlay.style.opacity = '0';
        setTimeout(() => {
            overlay.style.display = 'none';
        }, 2000);
    }, 3200);
});
