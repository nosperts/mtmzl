/**
 * Sana Özel Bir Mektup 💌
 * Interactive Letter Web Application JavaScript Controller
 */

document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // DOM ELEMENTS & INITIAL STATE
    // ==========================================================================
    const wrapper = document.getElementById('envelope-wrapper');
    const seal = document.getElementById('seal');
    const card = document.getElementById('card');
    const cardCover = document.getElementById('card-cover');
    const thanksButton = document.getElementById('thanks-button');
    const canvas = document.getElementById('heart-canvas');
    const ctx = canvas.getContext('2d');

    let isOpen = false;
    let isCardOpen = false;

    // ==========================================================================
    // HIGH-PERFORMANCE HEART CANVAS PARTICLE ENGINE
    // ==========================================================================
    let particles = [];
    let animationFrameId = null;

    // Responsive Canvas Resizing
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Heart Color Palette (Harmonious Premium Shades)
    const heartColors = [
        'rgba(255, 77, 109, ',  /* Primary Coral Pink */
        'rgba(255, 117, 143, ', /* Warm Rose */
        'rgba(255, 143, 163, ', /* Soft Pastel Pink */
        'rgba(255, 209, 102, ', /* Gold Accent */
        'rgba(201, 24, 74, ',   /* Deep Amethyst Crimson */
        'rgba(255, 255, 255, '  /* Sparkle White */
    ];

    // Heart Particle Class Definition
    class HeartParticle {
        constructor(x, y, type = 'ambient', customSpeedX = null, customSpeedY = null) {
            this.x = x;
            this.y = y;
            this.type = type;
            this.colorBase = heartColors[Math.floor(Math.random() * heartColors.length)];
            
            // State-based sizing and physics
            if (type === 'ambient') {
                this.size = Math.random() * 8 + 4; // Tiny ambient elements
                this.speedX = (Math.random() - 0.5) * 0.4;
                this.speedY = -(Math.random() * 0.6 + 0.3);
                this.opacity = Math.random() * 0.4 + 0.1;
                this.fadeRate = 0; // Infinite until off screen
                this.angle = Math.random() * Math.PI;
                this.rotationSpeed = (Math.random() - 0.5) * 0.01;
                this.shadowBlur = 0;
            } else if (type === 'burst') {
                this.size = Math.random() * 15 + 8; // Larger expressive particles
                this.speedX = customSpeedX !== null ? customSpeedX : (Math.random() - 0.5) * 12;
                this.speedY = customSpeedY !== null ? customSpeedY : -(Math.random() * 8 + 4);
                this.gravity = 0.12; // Pull down slightly after blast
                this.opacity = 1.0;
                this.fadeRate = Math.random() * 0.015 + 0.008;
                this.angle = Math.random() * Math.PI;
                this.rotationSpeed = (Math.random() - 0.5) * 0.1;
                this.shadowBlur = Math.random() * 8 + 2;
            } else if (type === 'rain') {
                this.size = Math.random() * 12 + 6;
                this.speedX = (Math.random() - 0.5) * 2;
                this.speedY = Math.random() * 3 + 2; // Rapid falling
                this.opacity = Math.random() * 0.5 + 0.5;
                this.fadeRate = Math.random() * 0.005 + 0.002;
                this.angle = Math.random() * Math.PI;
                this.rotationSpeed = (Math.random() - 0.5) * 0.05;
                this.shadowBlur = Math.random() * 5;
            }
        }

        update() {
            // Apply physics
            if (this.gravity) {
                this.speedY += this.gravity;
            }
            this.x += this.speedX;
            this.y += this.speedY;
            this.angle += this.rotationSpeed;

            // Handle fading
            if (this.fadeRate > 0) {
                this.opacity -= this.fadeRate;
            }

            // Boundary cleanups
            if (this.y < -50 || this.y > canvas.height + 50 || this.x < -50 || this.x > canvas.width + 50 || this.opacity <= 0) {
                return false; // Signal for removal
            }
            return true;
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.angle);
            ctx.scale(this.size / 10, this.size / 10);
            
            // Setup glowing borders/shadows for high quality feel
            if (this.shadowBlur > 0) {
                ctx.shadowBlur = this.shadowBlur;
                ctx.shadowColor = this.colorBase + '0.8)';
            }
            
            ctx.beginPath();
            ctx.moveTo(0, -3);
            // Draw exact beautiful vector heart shape
            ctx.bezierCurveTo(2, -7, 6, -7, 6, -3);
            ctx.bezierCurveTo(6, 1, 0, 5, 0, 7);
            ctx.bezierCurveTo(0, 5, -6, 1, -6, -3);
            ctx.bezierCurveTo(-6, -7, -2, -7, 0, -3);
            ctx.closePath();
            
            ctx.fillStyle = this.colorBase + this.opacity + ')';
            ctx.fill();
            ctx.restore();
        }
    }

    // Engine loop
    function updateAndDrawParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Keep ambient particles topped up
        if (particles.filter(p => p.type === 'ambient').length < 25) {
            particles.push(new HeartParticle(
                Math.random() * canvas.width,
                canvas.height + 20,
                'ambient'
            ));
        }

        // Draw and filter inactive particles
        particles = particles.filter(particle => {
            const isActive = particle.update();
            if (isActive) {
                particle.draw();
            }
            return isActive;
        });

        animationFrameId = requestAnimationFrame(updateAndDrawParticles);
    }
    updateAndDrawParticles();

    // Spawn heart burst (Explosive shower)
    function spawnHeartBurst(originX, originY, count = 60) {
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 10 + 3;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity - 3; // Shift upward for better visual dynamic
            particles.push(new HeartParticle(originX, originY, 'burst', vx, vy));
        }
    }

    // Spawn heart rain from top
    function triggerHeartRain(durationMs = 4000) {
        const interval = setInterval(() => {
            const x = Math.random() * canvas.width;
            particles.push(new HeartParticle(x, -20, 'rain'));
            particles.push(new HeartParticle(x + (Math.random() - 0.5) * 50, -20, 'rain'));
        }, 40);

        setTimeout(() => {
            clearInterval(interval);
        }, durationMs);
    }

    // ==========================================================================
    // INTERACTION HANDLERS (ENVELOPE / CARD STATE MACHINE)
    // ==========================================================================
    
    // Step 1: Open the Envelope
    function openEnvelope(e) {
        if (isOpen) return;
        e.stopPropagation();

        isOpen = true;
        wrapper.classList.add('open');

        // Burst a few celebratory hearts out of the seal point
        const rect = seal.getBoundingClientRect();
        const sealX = rect.left + rect.width / 2;
        const sealY = rect.top + rect.height / 2;
        spawnHeartBurst(sealX, sealY, 20);

        // Make card clickable after it completes opening transition (~800ms)
        setTimeout(() => {
            card.style.pointerEvents = 'auto';
        }, 800);
    }

    // Step 2: Expand and Read the Card
    function expandCard(e) {
        if (!isOpen || isCardOpen) return;
        e.stopPropagation();

        isCardOpen = true;
        wrapper.classList.add('card-open');

        // Elegant celebration burst in the screen center
        setTimeout(() => {
            spawnHeartBurst(window.innerWidth / 2, window.innerHeight / 2 - 100, 35);
        }, 400);
    }

    // Register primary click listeners
    seal.addEventListener('click', openEnvelope);
    wrapper.addEventListener('click', (e) => {
        if (!isOpen) {
            openEnvelope(e);
        } else if (!isCardOpen) {
            expandCard(e);
        }
    });

    card.addEventListener('click', (e) => {
        if (isOpen && !isCardOpen) {
            expandCard(e);
        }
    });

    // ==========================================================================
    // "THANK YOU" CELEBRATION BUTTON TRIGGER
    // ==========================================================================
    thanksButton.addEventListener('click', (e) => {
        e.stopPropagation(); // Avoid triggering card actions

        // Animate button bounce/micro-interaction
        thanksButton.style.transform = 'scale(0.9)';
        setTimeout(() => {
            thanksButton.style.transform = '';
        }, 150);

        // Get button position for particle epicenter
        const buttonRect = thanksButton.getBoundingClientRect();
        const originX = buttonRect.left + buttonRect.width / 2;
        const originY = buttonRect.top + buttonRect.height / 2;

        // 1. Core explosion burst from the button
        spawnHeartBurst(originX, originY, 80);
        
        // 2. Extra aesthetic blast from center screen
        setTimeout(() => {
            spawnHeartBurst(window.innerWidth / 2, window.innerHeight / 3, 50);
        }, 200);

        // 3. Fall into heavy heart rain from sky
        triggerHeartRain(5000);

        // Custom tactile visual feedback (button scale effect/pulses)
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                spawnHeartBurst(
                    originX + (Math.random() - 0.5) * 100, 
                    originY + (Math.random() - 0.5) * 50, 
                    15
                );
            }, i * 250);
        }
    });
});
