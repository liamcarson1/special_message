// Create floating hearts background
function createFloatingHearts() {
    const heartsBg = document.getElementById('heartsBg');

    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.textContent = '♥';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDuration = (8 + Math.random() * 6) + 's';
            heart.style.animationDelay = Math.random() * 4 + 's';
            heartsBg.appendChild(heart);
        }, i * 300);
    }
}

// Show Phew popup
function showPhewPopup() {
    const popup = document.createElement('div');
    popup.className = 'phew-popup';
    popup.textContent = 'Phew!';
    document.body.appendChild(popup);

    setTimeout(() => {
        popup.classList.add('fade-out');
        setTimeout(() => popup.remove(), 400);
    }, 1200);
}

// Page navigation
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

// Page 1: Open Message button
document.getElementById('openMessageBtn').addEventListener('click', () => {
    showPage('page2');
});

// Page 2: reCAPTCHA checkbox
const robotCheckbox = document.getElementById('robotCheckbox');
const checkbox = robotCheckbox.querySelector('.checkbox');
const checkmark = robotCheckbox.querySelector('.checkmark');

robotCheckbox.addEventListener('click', () => {
    checkbox.classList.add('checked');
    checkmark.classList.remove('hidden');

    // Add a small delay before moving to next page
    setTimeout(() => {
        showPage('page3');
    }, 800);
});

// Page 3: Image grid selection
const gridItems = document.querySelectorAll('.grid-item');
const verifyBtn = document.getElementById('verifyBtn');
let selectedCount = 0;

gridItems.forEach(item => {
    item.addEventListener('click', () => {
        if (!item.classList.contains('selected')) {
            item.classList.add('selected');
            selectedCount++;

            // Enable verify button and show Phew! when all 9 are selected
            if (selectedCount === 9) {
                verifyBtn.disabled = false;
                showPhewPopup();
            }
        }
    });
});

verifyBtn.addEventListener('click', () => {
    if (selectedCount === 9) {
        showPage('page4');
        initNoButton();
    }
});

// Page 4: The Proposal with runaway No button
function initNoButton() {
    const noBtn = document.getElementById('noBtn');

    noBtn.addEventListener('mouseenter', runAway);
    noBtn.addEventListener('touchstart', runAway, { passive: true });
    noBtn.addEventListener('click', (e) => {
        e.preventDefault();
        runAway();
    });
}

function runAway() {
    const noBtn = document.getElementById('noBtn');

    // Get viewport dimensions
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    // Make it position fixed so it can move anywhere on screen
    noBtn.style.position = 'fixed';

    // Calculate random position within viewport bounds (with padding)
    const padding = 60;
    const maxX = viewportWidth - btnWidth - padding;
    const maxY = viewportHeight - btnHeight - padding;

    const newX = padding + Math.random() * (maxX - padding);
    const newY = padding + Math.random() * (maxY - padding);

    noBtn.style.left = newX + 'px';
    noBtn.style.top = newY + 'px';
}

// Page 4: Yes button
document.getElementById('yesBtn').addEventListener('click', () => {
    showPage('page5');
    createConfetti();
});

// Page 5: Confetti celebration
function createConfetti() {
    const container = document.getElementById('confettiContainer');
    const colors = ['#d4a5a5', '#c9b99a', '#b8c4a8', '#e8dcc8', '#c7b8a9', '#ddc9b8'];
    const shapes = ['square', 'circle'];

    for (let i = 0; i < 150; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = shapes[Math.floor(Math.random() * shapes.length)] === 'circle' ? '50%' : '0';
            confetti.style.width = (5 + Math.random() * 10) + 'px';
            confetti.style.height = (5 + Math.random() * 10) + 'px';
            confetti.style.animationDuration = (2 + Math.random() * 3) + 's';
            container.appendChild(confetti);

            // Remove after animation
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }, i * 20);
    }

    // Continue confetti for a bit
    setTimeout(() => createConfetti(), 3000);
}

// Initialize
createFloatingHearts();
