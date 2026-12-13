// Animated typing text
const phrases = [
  "Tes impôts en 5 minutes.",
  "Simple. Rapide. Efficace.",
  "Fait pour les Gen Z du Canada.",
  "Plus de stress, juste des résultats.",
  "Déclare sans te casser la tête.",
  "Prêt pour tout le Canada."
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingEl = document.getElementById('typingText');
const speed = 80;
const deleteSpeed = 40;
const pause = 1800;

function type() {
  const current = phrases[phraseIndex];
  
  if (!isDeleting) {
    typingEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(type, pause);
      return;
    }
  } else {
    typingEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }
  
  setTimeout(type, isDeleting ? deleteSpeed : speed);
}

// Start typing
type();

// Continue button → home
document.getElementById('continueBtn').addEventListener('click', () => {
  document.querySelector('.login-container').style.display = 'none';
  document.querySelector('.home-container').style.display = 'flex';
  document.querySelector('.status-bar').style.display = 'none';
});

// Simple bottom nav interaction
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    item.classList.add('active');
  });
});
