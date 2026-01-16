
        // Initialize Icons
        lucide.createIcons();

        // Custom Cursor Logic
        const dot = document.getElementById('cursor-dot');
        const ring = document.getElementById('cursor-ring');
        const spotlight = document.getElementById('hero-spotlight');

        window.addEventListener('mousemove', (e) => {
            const x = e.clientX;
            const y = e.clientY;

            dot.style.transform = `translate(${x}px, ${y}px)`;
            
            // Ring delay
            requestAnimationFrame(() => {
                ring.style.transform = `translate(${x - 20}px, ${y - 20}px)`;
            });

            // Hero Spotlight
            if (spotlight) {
                spotlight.style.left = x + 'px';
                spotlight.style.top = (y + window.scrollY) + 'px';
            }
        });

        // Magnetic Buttons Logic
        document.querySelectorAll('.magnetic').forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translate(0, 0)';
            });
        });

        // Blur-In Reveal Observer
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.blur-reveal').forEach(el => revealObserver.observe(el));

        // Before/After Slider
        const sliderContainer = document.getElementById('before-after-slider');
        const sliderOverlay = document.getElementById('slider-overlay');
        const sliderHandle = document.getElementById('slider-handle');

        const updateSlider = (e) => {
            const rect = sliderContainer.getBoundingClientRect();
            let x = (e.clientX || (e.touches ? e.touches[0].clientX : 0)) - rect.left;
            let percent = (x / rect.width) * 100;
            percent = Math.max(0, Math.min(100, percent));
            
            sliderOverlay.style.width = percent + '%';
            sliderHandle.style.left = percent + '%';
        };

        sliderContainer.addEventListener('mousemove', updateSlider);
        sliderContainer.addEventListener('touchmove', updateSlider);

        // Scroll Progress & Navbar
        const progressBar = document.getElementById('scroll-line');
        const nav = document.getElementById('navbar');

        window.addEventListener('scroll', () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            progressBar.style.width = scrolled + "%";

            if (window.scrollY > 50) {
                nav.classList.add('glass-nav', 'py-4', 'shadow-sm');
                nav.classList.remove('py-6');
            } else {
                nav.classList.remove('glass-nav', 'py-4', 'shadow-sm');
                nav.classList.add('py-6');
            }
        });
