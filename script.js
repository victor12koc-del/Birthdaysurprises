document.addEventListener('DOMContentLoaded', () => {
    const welcomeScreen = document.getElementById('welcome-screen');
    const balloonsScreen = document.getElementById('balloons-screen');
    const cakeScreen = document.getElementById('cake-screen');
    const letterScreen = document.getElementById('letter-screen');

    const enterBtn = document.getElementById('enter-btn');
    const moreSurprisesBtn = document.getElementById('more-surprises-btn');
    const letterBtn = document.getElementById('letter-btn');

    const balloonCloud = document.getElementById('balloon-cloud');
    const birthdayText = document.getElementById('birthday-text');
    const flame = document.getElementById('flame');
    const envelope = document.getElementById('envelope');
    const birthdaySong = document.getElementById('birthday-song');

    // 1. Welcome Screen Logic
    enterBtn.addEventListener('click', () => {
        welcomeScreen.classList.remove('active');
        balloonsScreen.classList.add('active');
        createBalloons();
    });

    // 2. Balloons Logic
    let swipedCount = 0;
    const totalBalloons = 35; // Increased for a better "cloud" effect

    function createBalloons() {
        for (let i = 0; i < totalBalloons; i++) {
            const balloon = document.createElement('div');
            balloon.className = 'balloon';

            // Random positioning in a tighter cloud (center)
            const x = 50 + (Math.random() - 0.5) * 35;
            const y = 35 + (Math.random() - 0.5) * 35;

            balloon.style.left = `${x}%`;
            balloon.style.top = `${y}%`;
            balloon.style.backgroundColor = `hsl(${Math.random() * 360}, 75%, 65%)`;
            balloon.style.transitionDelay = `${Math.random() * 0.2}s`;

            // Interaction: swipe/hover to float away
            balloon.addEventListener('mouseenter', () => floatUp(balloon));
            balloon.addEventListener('touchstart', (e) => {
                e.preventDefault();
                floatUp(balloon);
            });

            balloonCloud.appendChild(balloon);
        }
    }

    function floatUp(balloon) {
        if (!balloon.classList.contains('floated')) {
            balloon.classList.add('floated');
            // Float upwards and slightly rotate
            balloon.style.transform = `translateY(-120vh) translateX(${(Math.random() - 0.5) * 100}px) rotate(${Math.random() * 180 - 90}deg)`;
            balloon.style.opacity = '0';
            swipedCount++;

            // Reveal text once enough balloons are swiped
            if (swipedCount > totalBalloons * 0.4) {
                birthdayText.style.opacity = '1';
                setTimeout(() => {
                    moreSurprisesBtn.classList.remove('hidden');
                    moreSurprisesBtn.classList.add('show');
                }, 1000);
            }
        }
    }

    // Swipe container detection for extra sensitivity
    balloonsScreen.addEventListener('mousemove', (e) => {
        if (balloonsScreen.classList.contains('active')) {
            // Check if mouse is near any non-floated balloon
            const balloons = document.querySelectorAll('.balloon:not(.floated)');
            balloons.forEach(b => {
                const rect = b.getBoundingClientRect();
                const dist = Math.hypot(e.clientX - (rect.left + rect.width / 2), e.clientY - (rect.top + rect.height / 2));
                if (dist < 60) floatUp(b);
            });
        }
    });

    moreSurprisesBtn.addEventListener('click', () => {
        balloonsScreen.classList.remove('active');
        cakeScreen.classList.add('active');
        createBackgroundBalloons();
    });

    function createBackgroundBalloons() {
        for (let i = 0; i < 15; i++) {
            const b = document.createElement('div');
            b.className = 'balloon background-balloon';
            b.style.left = `${Math.random() * 100}vw`;
            b.style.bottom = `-100px`;
            b.style.backgroundColor = `hsla(${Math.random() * 360}, 60%, 50%, 0.3)`;
            b.style.animation = `floatUpBg ${Math.random() * 10 + 10}s linear infinite`;
            b.style.animationDelay = `${Math.random() * 5}s`;
            cakeScreen.appendChild(b);
        }
    }

    // 3. Cake Logic
    const candleContainer = flame.parentElement;
    candleContainer.addEventListener('click', () => {
        if (!flame.classList.contains('out')) {
            flame.classList.add('out');
            document.getElementById('cake-instruction').innerText = "Make a wish! ✨";

            // Play Birthday Song
            birthdaySong.play().catch(e => console.log("Music play failed due to interaction policy:", e));

            // Trigger Confetti Explosion
            createConfettiExplosion();

            setTimeout(() => {
                letterBtn.classList.remove('hidden');
                letterBtn.classList.add('show');
            }, 1000);
        }
    });

    function createConfettiExplosion() {
        const colors = ['#ff6b6b', '#ffd93d', '#6c5ce7', '#4cd137', '#00a8ff'];
        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = `${Math.random() * 100}vw`;
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = `${Math.random() * 10 + 5}px`;
            confetti.style.height = `${Math.random() * 10 + 5}px`;
            confetti.style.animationDuration = `${Math.random() * 2 + 2}s`;
            confetti.style.animationDelay = `${Math.random() * 2}s`;
            document.body.appendChild(confetti);

            // Remove after animation
            setTimeout(() => confetti.remove(), 5000);
        }
    }

    letterBtn.addEventListener('click', () => {
        cakeScreen.classList.remove('active');
        letterScreen.classList.add('active');
    });

    // 4. Envelope Logic
    envelope.addEventListener('click', () => {
        envelope.classList.add('open');
    });
});
