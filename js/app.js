// Navigation System
let currentPage = 1;
const totalPages = 6;

function navigateTo(pageNumber) {
    if (pageNumber < 1 || pageNumber > totalPages) return;
    
    // Hide current page
    document.getElementById(`page${currentPage}`).classList.remove('active');
    
    // Show new page
    document.getElementById(`page${pageNumber}`).classList.add('active');
    
    // Update current page
    currentPage = pageNumber;
    
    // Update page indicator
    document.getElementById('current-page').textContent = pageNumber;
    
    // Scroll to top
    window.scrollTo(0, 0);
    
    // Special page initializations
    if (pageNumber === 5) {
        initializeLights();
    }
    
    // Play page transition sound
    playPageTransitionSound();
}

// Memory System - Updated for gallery
function openMemory(memoryId) {
    const memories = {
        1: "Our first meeting was magical... The moment I saw you, I knew something special was beginning. Your smile lit up the room and my heart knew it had found its home. I'll never forget how nervous yet excited I was, and how everything just felt right when I was with you.",
        2: "Every photo tells our beautiful story... From our first date to all the special moments we've shared, each memory is a treasure I hold close to my heart. The way you look at me makes me feel like the most special person in the world, and I fall in love with you more every day.",
        3: "Adventures that made us stronger... Whether it was exploring new places or trying new things together, every adventure with you has been unforgettable. You make even the simplest moments feel like grand adventures, and I love discovering the world by your side.",
        4: "Laughter that fills our hearts... Your laughter is my favorite sound, and the joyful moments we share are what make life so beautiful. You have this incredible ability to make me smile even on the toughest days, and your sense of humor brightens my world.",
        5: "Love that grows every day... With each passing moment, my love for you deepens. You're not just my love, you're my best friend and my everything. The way you care for me, support me, and believe in me makes me want to be a better person every day.",
        6: "Happiness in your presence... Simply being with you brings me more joy than I ever thought possible. You complete me in ways I never knew I needed. Your presence is my safe haven, and your love is my greatest blessing."
    };
    
    // Create a custom modal for memory display
    showMemoryModal(memories[memoryId] || "This memory is being developed with more love and beautiful moments with you, Aziz!");
}

function showMemoryModal(message) {
    // Remove existing modal if any
    const existingModal = document.getElementById('memory-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Create modal
    const modal = document.createElement('div');
    modal.id = 'memory-modal';
    modal.className = 'memory-modal';
    modal.innerHTML = `
        <div class="modal-overlay" onclick="closeMemoryModal()"></div>
        <div class="modal-content">
            <button class="modal-close" onclick="closeMemoryModal()">
                <i class="fas fa-times"></i>
            </button>
            <div class="modal-message">
                <i class="fas fa-heart modal-heart"></i>
                <p>${message}</p>
                <div class="modal-signature">- For my Aziz 💖</div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add enter animation
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
    
    // Play memory sound
    playMemorySound();
}

function closeMemoryModal() {
    const modal = document.getElementById('memory-modal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            if (modal.parentNode) {
                modal.remove();
            }
        }, 300);
    }
}

// Lights System
let lightsOn = false;
let lightsInterval;

function initializeLights() {
    const lightGrid = document.getElementById('lightGrid');
    lightGrid.innerHTML = '';
    
    for (let i = 0; i < 25; i++) {
        const light = document.createElement('div');
        light.className = 'light';
        light.addEventListener('click', () => toggleSingleLight(light));
        lightGrid.appendChild(light);
    }
    
    // Reset lights state
    lightsOn = false;
    document.getElementById('lights-text').textContent = 'Turn On The Lights';
}

function toggleLights() {
    const lights = document.querySelectorAll('.light');
    const lightsText = document.getElementById('lights-text');
    const lightsBtn = document.querySelector('.lights-btn');
    
    lightsOn = !lightsOn;
    
    if (lightsOn) {
        // Turn on lights with sequential animation
        lights.forEach((light, index) => {
            setTimeout(() => {
                light.classList.add('on', 'light-turn-on');
                light.style.animationDelay = `${Math.random() * 0.5}s`;
                playLightSound();
            }, index * 100);
        });
        
        lightsText.textContent = 'Turn Off The Lights';
        lightsBtn.classList.add('lights-on');
        
        // Start twinkling effect
        startLightTwinkling();
        
    } else {
        // Turn off lights
        lights.forEach(light => {
            light.classList.remove('on', 'light-turn-on');
        });
        
        lightsText.textContent = 'Turn On The Lights';
        lightsBtn.classList.remove('lights-on');
        
        // Stop twinkling effect
        stopLightTwinkling();
    }
}

function toggleSingleLight(light) {
    light.classList.toggle('on');
    light.classList.add('light-turn-on');
    playLightSound();
    
    setTimeout(() => {
        light.classList.remove('light-turn-on');
    }, 500);
}

function startLightTwinkling() {
    stopLightTwinkling();
    
    lightsInterval = setInterval(() => {
        const lights = document.querySelectorAll('.light.on');
        if (lights.length > 0) {
            const randomLight = lights[Math.floor(Math.random() * lights.length)];
            randomLight.style.opacity = '0.7';
            setTimeout(() => {
                randomLight.style.opacity = '1';
            }, 200);
        }
    }, 300);
}

function stopLightTwinkling() {
    if (lightsInterval) {
        clearInterval(lightsInterval);
    }
}

// Confetti System
function launchConfetti() {
    const confettiContainer = document.getElementById('confetti');
    const colors = ['#ff9eb5', '#ffb6c1', '#ff69b4', '#ffc6d0', '#ff9ec9'];
    
    // Clear existing confetti
    confettiContainer.innerHTML = '';
    
    for (let i = 0; i < 150; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = `${Math.random() * 100}%`;
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = `${Math.random() * 5}s`;
        confetti.style.width = `${Math.random() * 12 + 3}px`;
        confetti.style.height = `${Math.random() * 12 + 3}px`;
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        
        confettiContainer.appendChild(confetti);
        
        // Remove confetti after animation
        setTimeout(() => {
            if (confetti.parentNode) {
                confetti.remove();
            }
        }, 5000);
    }
    
    // Play celebration sound
    playCelebrationSound();
    
    // Show celebration message
    showCelebrationMessage();
}

function showCelebrationMessage() {
    const messages = [
        "Happy 21st Birthday Aziz! 🎉",
        "You're the love of my life! 💖",
        "Here's to many more years together! 🌸",
        "I love you more every day! 💕",
        "You make my world beautiful! ✨"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    // Create floating message
    const messageElement = document.createElement('div');
    messageElement.className = 'floating-message';
    messageElement.textContent = randomMessage;
    messageElement.style.left = `${Math.random() * 70 + 15}%`;
    
    document.body.appendChild(messageElement);
    
    // Remove message after animation
    setTimeout(() => {
        if (messageElement.parentNode) {
            messageElement.remove();
        }
    }, 3000);
}

// Sound Effects
function playCelebrationSound() {
    // Create celebration sound using Web Audio API
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
        oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1); // E5
        oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2); // G5
        oscillator.frequency.setValueAtTime(1046.50, audioContext.currentTime + 0.3); // C6
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    } catch (e) {
        console.log('Audio context not supported');
    }
}

function playPageTransitionSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(392.00, audioContext.currentTime); // G4
        oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime + 0.1); // C5
        
        gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        
        oscillator.type = 'sine';
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
    } catch (e) {
        console.log('Audio context not supported');
    }
}

function playMemorySound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(329.63, audioContext.currentTime); // E4
        oscillator.frequency.setValueAtTime(392.00, audioContext.currentTime + 0.1); // G4
        oscillator.frequency.setValueAtTime(493.88, audioContext.currentTime + 0.2); // B4
        
        gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);
        
        oscillator.type = 'triangle';
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.4);
    } catch (e) {
        console.log('Audio context not supported');
    }
}

function playLightSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(1046.50, audioContext.currentTime); // C6
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.type = 'sine';
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    } catch (e) {
        console.log('Audio context not supported');
    }
}

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') {
        navigateTo(currentPage + 1);
    } else if (e.key === 'ArrowLeft') {
        navigateTo(currentPage - 1);
    } else if (e.key === 'Escape') {
        closeMemoryModal();
    } else if (e.key >= '1' && e.key <= '6') {
        navigateTo(parseInt(e.key));
    }
});

// Touch Swipe Support
let touchStartX = 0;
let touchEndX = 0;
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const verticalSwipeThreshold = 100;
    
    const deltaX = touchEndX - touchStartX;
    const deltaY = touchEndY - touchStartY;
    
    // Check if it's primarily a horizontal swipe
    if (Math.abs(deltaX) > Math.abs(deltaY)) {
        if (deltaX < -swipeThreshold) {
            // Swipe left - next page
            navigateTo(currentPage + 1);
        } else if (deltaX > swipeThreshold) {
            // Swipe right - previous page
            navigateTo(currentPage - 1);
        }
    }
}

// Share functionality
function shareLove() {
    const shareData = {
        title: "Happy 21st Birthday Aziz! 🎉",
        text: "Check out this beautiful birthday surprise made with love!",
        url: window.location.href
    };
    
    if (navigator.share && navigator.canShare(shareData)) {
        navigator.share(shareData)
            .then(() => console.log('Shared successfully'))
            .catch((error) => console.log('Error sharing:', error));
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(window.location.href)
            .then(() => {
                alert('Link copied to clipboard! Share this beautiful surprise with others! 💖');
            })
            .catch(() => {
                alert('Share this beautiful birthday surprise for Aziz! 🎂');
            });
    }
}

// Auto-advance feature (optional)
let autoAdvanceInterval;

function startAutoAdvance() {
    stopAutoAdvance();
    autoAdvanceInterval = setInterval(() => {
        if (currentPage < totalPages) {
            navigateTo(currentPage + 1);
        } else {
            navigateTo(1);
        }
    }, 10000); // Advance every 10 seconds
}

function stopAutoAdvance() {
    if (autoAdvanceInterval) {
        clearInterval(autoAdvanceInterval);
    }
}

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    // Initialize lights on page 5
    if (document.getElementById('page5')) {
        initializeLights();
    }
    
    // Add modal styles
    addModalStyles();
    
    // Add floating message styles
    addFloatingMessageStyles();
    
    // Add loading animation
    document.body.classList.add('loaded');
    
    // Start auto-advance (optional - uncomment if wanted)
    // startAutoAdvance();
    
    console.log('🎂 Birthday Surprise Website Loaded for Aziz!');
    console.log('💖 Made with love for the most amazing boyfriend');
});

// Add modal styles dynamically
function addModalStyles() {
    if (!document.getElementById('modal-styles')) {
        const styles = document.createElement('style');
        styles.id = 'modal-styles';
        styles.textContent = `
            .memory-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
                opacity: 0;
                transition: opacity 0.3s ease;
            }
            
            .memory-modal.active {
                opacity: 1;
            }
            
            .modal-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(139, 75, 99, 0.9);
                backdrop-filter: blur(10px);
            }
            
            .modal-content {
                position: relative;
                background: var(--card-bg);
                padding: 2.5rem 2rem 2rem;
                border-radius: var(--border-radius);
                box-shadow: var(--shadow);
                max-width: 500px;
                width: 90%;
                text-align: center;
                border: 3px solid var(--primary-color);
                transform: scale(0.8) translateY(-20px);
                opacity: 0;
                transition: all 0.3s ease;
            }
            
            .memory-modal.active .modal-content {
                transform: scale(1) translateY(0);
                opacity: 1;
            }
            
            .modal-close {
                position: absolute;
                top: 1rem;
                right: 1rem;
                background: var(--primary-color);
                color: white;
                border: none;
                width: 35px;
                height: 35px;
                border-radius: 50%;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: var(--transition);
                font-size: 1rem;
            }
            
            .modal-close:hover {
                background: var(--accent-color);
                transform: scale(1.1);
            }
            
            .modal-heart {
                font-size: 2.5rem;
                color: var(--accent-color);
                margin-bottom: 1.5rem;
                animation: pulse 2s infinite;
                display: block;
            }
            
            .modal-message p {
                font-size: 1.1rem;
                line-height: 1.7;
                color: var(--text-color);
                font-style: italic;
                margin-bottom: 1.5rem;
            }
            
            .modal-signature {
                font-size: 1rem;
                color: var(--accent-color);
                font-weight: 600;
                font-style: normal;
            }
        `;
        document.head.appendChild(styles);
    }
}

// Add floating message styles
function addFloatingMessageStyles() {
    if (!document.getElementById('floating-message-styles')) {
        const styles = document.createElement('style');
        styles.id = 'floating-message-styles';
        styles.textContent = `
            .floating-message {
                position: fixed;
                top: 20%;
                background: var(--card-bg);
                color: var(--text-color);
                padding: 1rem 2rem;
                border-radius: 50px;
                box-shadow: var(--shadow);
                border: 2px solid var(--primary-color);
                font-weight: 600;
                z-index: 1000;
                animation: floatUp 3s ease-in-out forwards;
                text-align: center;
                white-space: nowrap;
            }
            
            @keyframes floatUp {
                0% {
                    transform: translateY(100px) scale(0.8);
                    opacity: 0;
                }
                20% {
                    transform: translateY(0) scale(1);
                    opacity: 1;
                }
                80% {
                    transform: translateY(0) scale(1);
                    opacity: 1;
                }
                100% {
                    transform: translateY(-100px) scale(0.8);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(styles);
    }
}

// Page visit counter (local storage)
function trackPageVisit() {
    let visits = localStorage.getItem('azizBirthdayVisits') || 0;
    visits = parseInt(visits) + 1;
    localStorage.setItem('azizBirthdayVisits', visits);
    
    console.log(`💫 Page visited ${visits} times for Aziz's birthday`);
    return visits;
}

// Initialize page visit tracking
trackPageVisit();

// Export functions for global access (if needed)
window.navigateTo = navigateTo;
window.openMemory = openMemory;
window.toggleLights = toggleLights;
window.launchConfetti = launchConfetti;
window.shareLove = shareLove;
window.closeMemoryModal = closeMemoryModal;