// Typing Animation for Landing Page
const typingText = document.getElementById('typing-text');
const text = "My love, every moment with you is a treasure. You are my everything, my heart, my soul. Happy Valentine's Day! 💕";
let index = 0;

function typeWriter() {
    if (index < text.length) {
        typingText.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter, 50);
    }
}

// Initialize typing animation if on index.html
if (typingText) {
    typeWriter();
}

// Scroll Animations for Timeline
function handleScroll() {
    const milestones = document.querySelectorAll('.milestone');
    const scrollTop = window.pageYOffset;

    milestones.forEach(milestone => {
        const offset = milestone.offsetTop - window.innerHeight + 100;
        if (scrollTop > offset) {
            milestone.classList.add('visible');
        }
    });
}

// Initialize scroll animations if on story.html
if (document.querySelector('.timeline')) {
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on load
}

// Gallery Modal Functionality
let currentImageIndex = 0;
const images = [];

function openModal(index) {
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('modal-image');
    const caption = document.getElementById('caption');

    currentImageIndex = index;
    modal.style.display = 'flex';
    modalImg.src = images[index].src;
    caption.innerHTML = images[index].alt;
}

function closeModal() {
    document.getElementById('image-modal').style.display = 'none';
}

function changeImage(direction) {
    currentImageIndex += direction;
    if (currentImageIndex < 0) currentImageIndex = images.length - 1;
    if (currentImageIndex >= images.length) currentImageIndex = 0;

    const modalImg = document.getElementById('modal-image');
    const caption = document.getElementById('caption');
    modalImg.src = images[currentImageIndex].src;
    caption.innerHTML = images[currentImageIndex].alt;
}

// Initialize gallery if on gallery.html
if (document.querySelector('.gallery-grid')) {
    const galleryImages = document.querySelectorAll('.gallery-grid img');
    images.push(...galleryImages);

    galleryImages.forEach((img, index) => {
        img.addEventListener('click', () => openModal(index));
    });

    document.querySelector('.close-modal').addEventListener('click', closeModal);
    document.getElementById('prev-btn').addEventListener('click', () => changeImage(-1));
    document.getElementById('next-btn').addEventListener('click', () => changeImage(1));

    // Close modal when clicking outside
    window.addEventListener('click', (event) => {
        const modal = document.getElementById('image-modal');
        if (event.target === modal) {
            closeModal();
        }
    });
}

// Compliment Generator
const compliments = [
    "You are the most beautiful person I know, inside and out.",
    "Your smile lights up my world like nothing else.",
    "I fall in love with you all over again every single day.",
    "You make my heart skip a beat just by being you.",
    "Your kindness and compassion inspire me every day.",
    "You are my best friend, my lover, and my everything.",
    "I am so grateful to have you in my life.",
    "You make even the ordinary moments extraordinary.",
    "Your intelligence and wit never cease to amaze me.",
    "I love the way you see the world.",
    "You are my favorite person to talk to.",
    "Your touch sends electricity through my body.",
    "I love how you make me feel safe and loved.",
    "You are the most amazing person I have ever met.",
    "I can't imagine my life without you.",
    "You make me want to be a better person every day.",
    "Your love is the greatest gift I have ever received.",
    "I am so lucky to call you mine.",
    "You are my forever and always.",
    "I love you more than words can express."
];

function generateCompliment() {
    const randomIndex = Math.floor(Math.random() * compliments.length);
    const complimentDisplay = document.getElementById('compliment-display');
    complimentDisplay.textContent = compliments[randomIndex];
    complimentDisplay.style.animation = 'none';
    setTimeout(() => {
        complimentDisplay.style.animation = 'fadeIn 0.5s ease-in';
    }, 10);
}

// Initialize compliment generator if on reasons.html
if (document.getElementById('compliment-btn')) {
    document.getElementById('compliment-btn').addEventListener('click', generateCompliment);
}

// Proposal Page Functionality
let musicPlaying = false;
const bgMusic = document.getElementById('bg-music');
const musicToggle = document.getElementById('music-toggle');

function toggleMusic() {
    if (musicPlaying) {
        bgMusic.pause();
        musicToggle.textContent = '🎵 Play Music';
    } else {
        bgMusic.play();
        musicToggle.textContent = '⏸️ Pause Music';
    }
    musicPlaying = !musicPlaying;
}

// Confetti Animation
function createConfetti() {
    for (let i = 0; i < 100; i++) {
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

// NO Button Prank
function moveNoButton() {
    const noBtn = document.getElementById('no-btn');
    const container = document.querySelector('.proposal-page');
    const containerRect = container.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    let newLeft = Math.random() * (containerRect.width - btnRect.width);
    let newTop = Math.random() * (containerRect.height - btnRect.height);

    // Ensure button doesn't go off-screen
    newLeft = Math.max(0, Math.min(newLeft, containerRect.width - btnRect.width));
    newTop = Math.max(0, Math.min(newTop, containerRect.height - btnRect.height));

    noBtn.style.left = newLeft + 'px';
    noBtn.style.top = newTop + 'px';
}

// Initialize proposal page if on proposal.html
if (document.getElementById('yes-btn')) {
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const responseMessage = document.getElementById('response-message');

    yesBtn.addEventListener('click', () => {
        responseMessage.textContent = "Yayyy ❤️ I Love You Forever!";
        createConfetti();
    });

    noBtn.addEventListener('click', moveNoButton);
    noBtn.addEventListener('mouseover', moveNoButton);

    if (musicToggle) {
        musicToggle.addEventListener('click', toggleMusic);
    }
}

// Add fadeIn animation for compliment display
const style = document.createElement('style');
style.textContent = `
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}
`;
document.head.appendChild(style);

// Proposal Page Enhancements
if (document.querySelector('.proposal-body')) {
    // Tilt effect on glassmorphism card
    const card = document.getElementById('proposal-card');
    let isHovering = false;

    card.addEventListener('mousemove', (e) => {
        if (!isHovering) return;

        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseenter', () => {
        isHovering = true;
    });

    card.addEventListener('mouseleave', () => {
        isHovering = false;
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    });

    // Enhanced YES button functionality
    const yesBtn = document.getElementById('yes-btn');
    const responseMessage = document.getElementById('response-message');

    yesBtn.addEventListener('click', () => {
        responseMessage.textContent = "YAYYYY ❤️ I LOVE YOU FOREVER 💍";
        responseMessage.classList.add('show');
        createConfetti();
    });

    // Enhanced NO button with smooth escaping animation
    const noBtn = document.getElementById('no-btn');

    function moveNoButtonSmoothly() {
        const container = document.querySelector('.proposal-body');
        const containerRect = container.getBoundingClientRect();
        const btnRect = noBtn.getBoundingClientRect();

        let newLeft = Math.random() * (containerRect.width - btnRect.width);
        let newTop = Math.random() * (containerRect.height - btnRect.height);

        // Ensure button doesn't go off-screen
        newLeft = Math.max(20, Math.min(newLeft, containerRect.width - btnRect.width - 20));
        newTop = Math.max(20, Math.min(newTop, containerRect.height - btnRect.height - 20));

        noBtn.style.transition = 'all 0.5s ease';
        noBtn.style.left = newLeft + 'px';
        noBtn.style.top = newTop + 'px';

        // Reset transition after animation
        setTimeout(() => {
            noBtn.style.transition = '';
        }, 500);
    }

    noBtn.addEventListener('click', moveNoButtonSmoothly);
    noBtn.addEventListener('mouseover', moveNoButtonSmoothly);

    // Music toggle functionality
    let musicPlaying = false;
    const bgMusic = document.getElementById('bg-music');
    const musicToggle = document.getElementById('music-toggle');

    function toggleMusic() {
        if (musicPlaying) {
            bgMusic.pause();
            musicToggle.textContent = '🎵 Play Music';
        } else {
            bgMusic.play();
            musicToggle.textContent = '⏸️ Pause Music';
        }
        musicPlaying = !musicPlaying;
    }

    musicToggle.addEventListener('click', toggleMusic);

    // Confetti Animation
    function createConfetti() {
        for (let i = 0; i < 150; i++) {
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

    // Loading Love dots animation (already handled in CSS)
}
