// --- 1. Loading Screen Logic ---
const loadingScreen = document.getElementById('loading-screen');
const interactionContainer = document.getElementById('interaction-container');
const cardContainer = document.getElementById('card-container');
const heartBtn = document.getElementById('heart-btn');
const mainCard = document.getElementById('main-card');

// Create Balloons for Loading Screen
function createLoadingBalloons() {
    const emojis = ['🎈', '💙'];
    for(let i=0; i<15; i++) {
        const balloon = document.createElement('div');
        balloon.classList.add('loading-balloon');
        balloon.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        balloon.style.left = Math.random() * 100 + '%';
        balloon.style.top = Math.random() * 100 + '%';
        balloon.style.animationDelay = Math.random() * 2 + 's';
        loadingScreen.appendChild(balloon);
    }
}

// Create Flowers for Loading Screen
function createLoadingFlowers() {
    const emojis = ['🌸', '🌼', '🌷', '💠'];
    setInterval(() => {
        const flower = document.createElement('div');
        flower.classList.add('loading-flower');
        flower.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        flower.style.left = Math.random() * 100 + '%';
        loadingScreen.appendChild(flower);

        // Remove flower after animation to prevent memory leak
        setTimeout(() => {
            flower.remove();
        }, 3000);
    }, 200);
}

// Initialize Loading
createLoadingBalloons();
createLoadingFlowers();

// Transition from Loading to Heart
setTimeout(() => {
    loadingScreen.style.opacity = '0';
    setTimeout(() => {
        loadingScreen.style.display = 'none';
        interactionContainer.style.display = 'flex';
        // Fade in heart
        setTimeout(() => {
            interactionContainer.style.opacity = '1';
        }, 50);
    }, 1000);
}, 3500); // Wait 3.5 seconds

// --- 2. Heart Interaction ---
heartBtn.addEventListener('click', () => {
    // Shrink effect on click
    heartBtn.style.transform = 'scale(0.8)';
    heartBtn.style.opacity = '0';
    heartBtn.style.transition = 'all 0.5s ease';
    
    setTimeout(() => {
        interactionContainer.style.opacity = '0';
        setTimeout(() => {
            interactionContainer.style.display = 'none';
            showCard();
        }, 500);
    }, 500);
});

// --- 3. Card Reveal Logic ---
function showCard() {
    cardContainer.style.display = 'flex';
    createCardDecorations(); // Add balloons around card
    
    // Allow display:flex to apply before changing opacity for transition
    setTimeout(() => {
        cardContainer.style.opacity = '1';
        mainCard.classList.add('visible');
    }, 50);
}

// --- 4. Card Background Decorations ---
function createCardDecorations() {
    const container = document.getElementById('card-bg-decorations');
    const emojis = ['🎈', '💙', '👶', '✨'];
    
    for(let i=0; i<20; i++) {
        const el = document.createElement('div');
        el.classList.add('decoration');
        el.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        el.style.fontSize = (Math.random() * 2 + 1) + 'rem';
        el.style.left = Math.random() * 100 + '%';
        el.style.top = Math.random() * 100 + '%';
        el.style.opacity = Math.random() * 0.5 + 0.3;
        
        // Add floating animation
        el.style.animation = `float ${Math.random() * 3 + 2}s infinite ease-in-out`;
        el.style.animationDelay = Math.random() * 2 + 's';
        
        container.appendChild(el);
    }
}