// Surprise Button Modal
const surpriseBtn = document.getElementById('surprise-btn');
const modal = document.getElementById('surprise-modal');
const closeBtn = document.querySelector('.close');

surpriseBtn.addEventListener('click', () => {
    modal.style.display = 'block';
    createConfetti();
});

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Confetti Animation
function createConfetti() {
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.animationDelay = Math.random() * 3 + 's';
        confetti.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 3000);
    }
}

// Music Toggle
const musicBtn = document.getElementById('music-btn');
const bgMusic = document.getElementById('bg-music');
let musicPlaying = false;

musicBtn.addEventListener('click', () => {
    if (musicPlaying) {
        bgMusic.pause();
        musicBtn.textContent = 'Toggle Music 🎵';
    } else {
        bgMusic.play();
        musicBtn.textContent = 'Pause Music ⏸️';
    }
    musicPlaying = !musicPlaying;
});

// Valentine Question
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');

yesBtn.addEventListener('click', () => {
    alert('Yayyy ❤️ I knew it!');
});

noBtn.addEventListener('click', () => {
    const currentLeft = parseInt(window.getComputedStyle(noBtn).left) || 0;
    const currentTop = parseInt(window.getComputedStyle(noBtn).top) || 0;

    const newLeft = currentLeft + (Math.random() - 0.5) * 200;
    const newTop = currentTop + (Math.random() - 0.5) * 200;

    noBtn.style.position = 'absolute';
    noBtn.style.left = newLeft + 'px';
    noBtn.style.top = newTop + 'px';
});

noBtn.addEventListener('mouseover', () => {
    const container = document.querySelector('.valentine');
    const containerRect = container.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    let newLeft = Math.random() * (containerRect.width - btnRect.width);
    let newTop = Math.random() * (containerRect.height - btnRect.height);

    noBtn.style.left = newLeft + 'px';
    noBtn.style.top = newTop + 'px';
});
