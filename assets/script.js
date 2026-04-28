
        // Experience Start Logic
        function startExperience() {
            const preloader = document.getElementById('preloader');
            const bgMusic = document.getElementById('bg-music');
            const celebrateBtn = document.querySelector('.btn-premium');

            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
            document.body.classList.add('loaded');

            // Play Music from 27s
            bgMusic.currentTime = 27;
            bgMusic.play().then(() => {
                celebrateBtn.querySelector('span').innerText = "Pause Music";
            }).catch(err => console.log("Audio failed:", err));

            // Start Typewriter
            setTimeout(() => {
                typeWriter("Something special for You", "typewriter");
            }, 1000);
        }

        // Typewriter Logic
        function typeWriter(text, elementId, speed = 100) {
            const element = document.getElementById(elementId);
            let i = 0;
            element.innerHTML = "";
            function type() {
                if (i < text.length) {
                    element.innerHTML += text.charAt(i);
                    i++;
                    setTimeout(type, speed);
                }
            }
            type();
        }

        // Sparkle Trail Logic
        document.addEventListener('mousemove', (e) => {
            if (document.body.classList.contains('loaded')) {
                createSparkle(e.clientX, e.clientY);
            }
        });

        document.addEventListener('touchmove', (e) => {
            if (document.body.classList.contains('loaded')) {
                createSparkle(e.touches[0].clientX, e.touches[0].clientY);
            }
        });

        function createSparkle(x, y) {
            const sparkle = document.createElement('div');
            sparkle.className = 'cursor-sparkle';
            sparkle.style.left = x + 'px';
            sparkle.style.top = y + 'px';
            
            const offset = 15;
            sparkle.style.marginLeft = (Math.random() * offset - offset/2) + 'px';
            sparkle.style.marginTop = (Math.random() * offset - offset/2) + 'px';
            
            document.body.appendChild(sparkle);
            setTimeout(() => sparkle.remove(), 800);
        }

        // Floating Butterfly Logic
        function createButterfly() {
            const container = document.getElementById('floating-elements');
            const butterfly = document.createElement('div');
            butterfly.classList.add('floating-butterfly');
            butterfly.innerHTML = '🦋';
            butterfly.style.left = Math.random() * 100 + 'vw';
            butterfly.style.fontSize = (Math.random() * 20 + 15) + 'px';
            butterfly.style.animationDuration = (Math.random() * 4 + 6) + 's';
            butterfly.style.opacity = Math.random() * 0.5 + 0.5;
            
            container.appendChild(butterfly);

            setTimeout(() => {
                butterfly.remove();
            }, 10000);
        }

        setInterval(createButterfly, 600);

        // Celebrate Burst & Music Logic
        const celebrateBtn = document.querySelector('.btn-premium');
        const bgMusic = document.getElementById('bg-music');

        celebrateBtn.addEventListener('click', (e) => {
            const rect = celebrateBtn.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            for (let i = 0; i < 50; i++) {
                createBurstParticle(centerX, centerY);
            }

            // Toggle Play/Pause Music
            if (bgMusic.paused) {
                // Start from 27 seconds if it's the first time playing
                if (bgMusic.currentTime < 27) {
                    bgMusic.currentTime = 27;
                }
                bgMusic.play().catch(err => console.log("Audio play failed:", err));
                celebrateBtn.querySelector('span').innerText = "Pause Music";
            } else {
                bgMusic.pause();
                celebrateBtn.querySelector('span').innerText = "Play Music";
            }
        });

        function createBurstParticle(x, y) {
            const particle = document.createElement('div');
            particle.classList.add('burst-particle');
            
            const emojis = ['🦋', '✨', '❤️', '🌸', '🎊'];
            particle.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
            
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.fontSize = (Math.random() * 20 + 20) + 'px';
            
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 300 + 100;
            const destX = Math.cos(angle) * distance;
            const destY = Math.sin(angle) * distance;
            
            particle.style.setProperty('--tw-translate-x', destX + 'px');
            particle.style.setProperty('--tw-translate-y', destY + 'px');
            
            document.body.appendChild(particle);

            setTimeout(() => {
                particle.remove();
            }, 1500);
        }
