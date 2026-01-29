document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Welcome Popup Logic (Removed) ---
    // const welcomePopup = document.getElementById('welcome-popup');
    // if (welcomePopup) {
    //     welcomePopup.style.display = 'flex';
    // }

    // window.closeWelcome = function () {
    //     if (welcomePopup) welcomePopup.style.display = 'none';
    //     playGlobalMusic();
    // };

    // --- 2. Anniversary Gift Logic (New!) ---
    window.openGift = function () {
        const giftIcon = document.getElementById('gift-icon');
        const giftHint = document.getElementById('gift-hint');
        const giftMsg = document.getElementById('gift-message');

        if (giftIcon) giftIcon.style.display = 'none';
        if (giftHint) giftHint.style.display = 'none';
        if (giftMsg) {
            giftMsg.style.display = 'block';
            // เล่นเสียงเอฟเฟกต์ถ้ามี (Optional)
            // const audio = new Audio('assets/pop.mp3'); audio.play(); 
        }
    };

    // --- 3. Global Candy Effect (Canvas) ---
    // Removed as per user request


    // --- 4. Music ---
    const audio = document.getElementById('bg-music');
    let isMusicStarted = false;

    window.playGlobalMusic = function () {
        if (!isMusicStarted && audio) {
            audio.currentTime = 5;
            audio.volume = 0.5;
            audio.play().catch(e => console.log("Audio:", e));
            isMusicStarted = true;
        } else if (audio && audio.paused) {
            audio.play();
        }
    };

    // Ensure music plays on ANY interaction globally
    document.addEventListener('click', function () {
        playGlobalMusic();
    }, { once: true }); // Try to trigger once, or remove once if we want persistent checks
    document.addEventListener('click', () => {
        if (audio && audio.paused && isMusicStarted) audio.play();
    });

    // --- 5. Navigation ---
    window.navigateTo = function (pageId) {
        // 1. Update Page Visibility
        document.querySelectorAll('.page-section').forEach(page => {
            page.classList.remove('active');
        });
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
            window.scrollTo(0, 0);

            // Always allow scrolling for usability (especially mobile)
            document.body.style.overflow = 'auto';

            if (pageId === 'story') {
                setTimeout(() => {
                    const cards = document.querySelectorAll('.story-card');
                    cards.forEach(card => observer.observe(card));
                }, 100);
            }
        }

        // 2. Update Active Nav Link
        document.querySelectorAll('.nav-link-item').forEach(link => {
            link.classList.remove('active');
            // Check if onclick contains the pageId
            if (link.getAttribute('onclick') && link.getAttribute('onclick').includes(`'${pageId}'`)) {
                link.classList.add('active');
            }
        });

        // Update Sliding Background
        updateNavSlider();

        if (pageId !== 'happy-new-year') {
            playGlobalMusic();
        }

        // Update Global Candy System
        // candySystem.setPage(pageId);

        const navTimer = document.getElementById('nav-timer');
        const navbar = document.querySelector('.navbar');

        if (pageId === 'home') {
            if (navTimer) navTimer.style.display = 'none'; // USER REQUEST: Hide timer on home
            // User requested navbar to be present on home too
            if (navbar) navbar.style.display = 'flex';
        } else {
            if (navTimer) navTimer.style.display = 'none';
            // Show navbars elsewhere
            if (navbar) navbar.style.display = 'flex';
        }

        if (pageId === 'clicker-game') resetClickerGame();
        if (pageId === 'maze-game') initMazeGame();
        if (pageId === 'anniversary') initCarousel();
        if (pageId === 'feeling-phases') initFeelingPhases();
        if (pageId === 'love-question') {
            const section = document.getElementById('love-question');
            if (section) {
                section.classList.remove('pink-mode');
                section.classList.add('gray-mode');
            }
            const qText = document.getElementById('question-text');
            if (qText) {
                qText.innerText = 'สรุปแล้ว... รักนทีไหมครับ? 🥺';
                qText.style.color = '#555';
            }
            const noBtn = document.getElementById('no-love-btn');
            if (noBtn) {
                noBtn.style.display = 'inline-block';
                noBtn.style.position = 'absolute'; // Ensure it's ready to run relative to container
                noBtn.style.right = '20%';
                noBtn.style.left = 'auto';
                noBtn.style.top = 'auto';
            }
            const afterBtn = document.getElementById('after-love-btn');
            if (afterBtn) {
                afterBtn.classList.remove('shown');
                afterBtn.classList.add('hidden');
            }
        }
    };

    // --- Sliding Nav Logic ---
    function updateNavSlider() {
        const activeItem = document.querySelector('.nav-link-item.active');
        const slider = document.querySelector('.nav-active-bg');

        if (activeItem && slider) {
            slider.style.width = `${activeItem.offsetWidth}px`;
            slider.style.left = `${activeItem.offsetLeft}px`;
            slider.style.opacity = '1';
        } else if (slider) {
            slider.style.opacity = '0';
        }
    }

    // Update on resize
    window.addEventListener('resize', updateNavSlider);

    // Initial check for Home
    // Use navigateTo to ensure all states (overflow, nav active, etc) are set correct
    navigateTo('home');

    window.startJourney = function () {
        playGlobalMusic();
        navigateTo('story');
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                obs.unobserve(entry.target);
            }
        });
    }, { root: null, rootMargin: '0px', threshold: 0.1 }); // Lower threshold for earlier triggering

    // Auto-add animation class and observe
    const animatedSelectors = '.story-card, .mood-grid, .game-box, .envelope-wrapper, .open-when-item, .click-hint';
    document.querySelectorAll(animatedSelectors).forEach(el => {
        el.classList.add('reveal-on-scroll');
        observer.observe(el);
    });

    // --- 6. Timer ---
    const counter = document.getElementById('counter');
    const navTimer = document.getElementById('nav-timer');
    if (counter || navTimer) {
        const start = new Date('2025-11-05T00:00:00');
        setInterval(() => {
            const now = new Date(); const diff = now - start;
            let text = "Waiting...";
            if (diff >= 0) {
                const days = Math.floor(diff / (1000 * 60 * 60 * 24));
                const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
                const secs = Math.floor((diff % (1000 * 60)) / 1000);
                text = `${days} วัน ${hours} ชม. ${mins} นาที ${secs} วิ`;
            }
            if (counter) counter.innerText = text;
            if (navTimer) navTimer.innerText = text;
        }, 1000);
    }

    // --- 7. Modal Helpers ---
    const modal = document.getElementById('modal');
    window.openModal = function (title, text) {
        document.getElementById('modal-title').innerText = title;
        document.getElementById('modal-content').innerHTML = text.replace(/\n/g, '<br>');
        modal.style.display = 'flex';
    };
    const closeModalFunc = () => { if (modal) modal.style.display = 'none'; };
    if (document.getElementById('close-modal')) document.getElementById('close-modal').onclick = closeModalFunc;

    document.querySelectorAll('.mood-btn').forEach(btn => {
        if (!btn.hasAttribute('onclick')) {
            btn.addEventListener('click', () => { window.openModal('จากใจนที ❤️', btn.getAttribute('data-msg')); });
        }
    });

    // --- 8. Story & Games ---
    window.openStoryLetter = function () {
        const envelope = document.getElementById('envelope');
        envelope.classList.add('open');
        setTimeout(() => {
            window.openModal('จดหมายจากนที 💌', 'ถึงเตโชแฟนผมที่น่ารัก... รักนะครับ ❤️');
        }, 600);
    };

    window.checkPassword = function () {
        if (document.getElementById('pass-input').value === '051168') {
            document.getElementById('error-msg').style.opacity = '0'; navigateTo('mini-game');
        } else {
            document.getElementById('error-msg').style.opacity = '1';
        }
    };

    window.checkAdminPassword = function () {
        const input = document.getElementById('admin-pass-input');
        const err = document.getElementById('admin-error-msg');
        if (input.value === '130250') {
            err.style.display = 'none';
            navigateTo('admin-panel');
        } else {
            err.style.display = 'block';
        }
    };

    window.checkLoveLevel = function (level) {
        if (level < 100) window.openModal('น้อยไปนะ! 😠', 'รักนทีแค่นี้เองเหรอครับ?');
        else {
            window.openModal('เก่งมากครับ! 🥰', 'ไปช่วยกันเติมหัวใจให้นทีหน่อยสิ!');
            setTimeout(() => { modal.style.display = 'none'; navigateTo('clicker-game'); resetClickerGame(); }, 1000);
        }
    };
    let heartClicks = 0; const clicksToWin = 30;
    window.resetClickerGame = function () {
        heartClicks = 0; updateClickerUI();
        document.getElementById('img-20').classList.remove('show'); document.getElementById('img-20').classList.add('hidden');
        document.getElementById('img-50').classList.remove('show'); document.getElementById('img-50').classList.add('hidden');
        document.getElementById('img-100').classList.remove('show'); document.getElementById('img-100').classList.add('hidden');
    };
    window.clickHeartAction = function () {
        if (heartClicks >= clicksToWin) return;
        heartClicks++; updateClickerUI();
        let percent = (heartClicks / clicksToWin) * 100;
        if (percent >= 20) { document.getElementById('img-20').classList.remove('hidden'); document.getElementById('img-20').classList.add('show'); }
        if (percent >= 50) { document.getElementById('img-50').classList.remove('hidden'); document.getElementById('img-50').classList.add('show'); }
        if (percent >= 100) {
            document.getElementById('img-100').classList.remove('hidden'); document.getElementById('img-100').classList.add('show');
            setTimeout(() => {
                window.openModal('ภารกิจสำเร็จ! 🎉', 'นทียิ้มแล้วครับ!\nช่วยพานทีเดินไปหาเตโชหน่อยนะ! 🏃‍♂️');
                setTimeout(() => { modal.style.display = 'none'; navigateTo('maze-game'); initMazeGame(); }, 1500);
            }, 500);
        }
    };
    function updateClickerUI() {
        let percent = Math.min((heartClicks / clicksToWin) * 100, 100);
        document.getElementById('heart-bar').style.width = percent + '%';
        document.getElementById('click-count').innerText = Math.floor(percent) + '%';
    }
    const mazeSize = 5; let playerPos = { x: 0, y: 0 }; const targetPos = { x: 4, y: 4 };
    const mazeMap = [[0, 0, 1, 0, 0], [0, 1, 1, 0, 1], [0, 0, 0, 0, 0], [1, 1, 0, 1, 0], [0, 0, 0, 1, 0]];
    window.initMazeGame = function () { playerPos = { x: 0, y: 0 }; renderMaze(); };
    function renderMaze() {
        const grid = document.getElementById('maze-grid');
        grid.innerHTML = '';
        for (let y = 0; y < mazeSize; y++) {
            for (let x = 0; x < mazeSize; x++) {
                const cell = document.createElement('div');
                d = document.createElement('div');
                d.className = 'maze-cell';
                if (mazeMap[y][x] === 1) d.classList.add('maze-wall');
                else if (x === playerPos.x && y === playerPos.y) d.classList.add('maze-player');
                else if (x === targetPos.x && y === targetPos.y) d.classList.add('maze-target'); // Fixed condition
                grid.appendChild(d);
            }
        }
    }
    window.movePlayer = function (dx, dy) {
        const newX = playerPos.x + dx; const newY = playerPos.y + dy;
        if (newX < 0 || newX >= mazeSize || newY < 0 || newY >= mazeSize) return;
        if (mazeMap[newY][newX] === 1) return;
        playerPos.x = newX; playerPos.y = newY; renderMaze();
        if (playerPos.x === targetPos.x && playerPos.y === targetPos.y) {
            setTimeout(() => {
                window.openModal('เจอแล้ว! ❤️', 'พร้อมดูอนาคตของเราหรือยังครับ? 🚀');
                // Reveal the Anniversary Nav Link
                const annivNav = document.getElementById('nav-anniversary');
                if (annivNav) annivNav.style.display = 'inline-block'; // or flex
                setTimeout(() => { modal.style.display = 'none'; navigateTo('anniversary'); }, 1500);
            }, 200);
        }
    };

    // --- 9. Carousel Gallery Logic (Smooth Continuous) ---
    let carouselIndex = 0;
    const carouselImages = [
        'assets/images/story-1.jpg',
        'assets/images/story-2.jpg',
        'assets/images/story-3.jpg',
        'assets/images/story-4.jpg',
        'assets/images/photo1.jpg',
        'assets/images/nathee-happy.jpg'
    ];

    window.initCarousel = function () {
        const stage = document.getElementById('carousel-stage');
        if (!stage) return;

        // If items already exist, don't recreate them (prevents jump), just update
        if (stage.children.length === 0) {
            carouselImages.forEach((src, i) => {
                const div = document.createElement('div');
                div.className = 'carousel-item';
                const img = document.createElement('img');
                img.src = src;
                div.appendChild(img);

                // Clicking an item moves it to center
                div.onclick = () => {
                    carouselIndex = i;
                    updateCarouselUI();
                };

                stage.appendChild(div);
            });

            // --- Touch / Swipe Support ---
            let startX = 0;
            let endX = 0;

            stage.addEventListener('touchstart', (e) => {
                startX = e.changedTouches[0].screenX;
            }, { passive: true });

            stage.addEventListener('touchend', (e) => {
                endX = e.changedTouches[0].screenX;
                handleSwipe();
            }, { passive: true });

            function handleSwipe() {
                const threshold = 50; // min distance to trigger swipe
                if (startX - endX > threshold) {
                    // Swiped Left -> Next Image
                    rotateGallery(1);
                } else if (endX - startX > threshold) {
                    // Swiped Right -> Prev Image
                    rotateGallery(-1);
                }
            }
        }
        updateCarouselUI();
    };

    function updateCarouselUI() {
        const items = document.querySelectorAll('.carousel-item');
        const count = items.length;

        items.forEach((item, i) => {
            // Logic to determine distance from center (carouselIndex)
            let offset = i - carouselIndex;
            // Circular wrapping shortest path
            if (offset > count / 2) offset -= count;
            if (offset < -count / 2) offset += count;

            // --- 3D Coverflow Logic ---
            const spacing = 160;   // Distance between centers
            const rotateAngle = 45; // Deg rotation for side items

            // Calculate TranslateX
            let translateX = offset * spacing;

            // Adjust stacking: items compress closer when further out? 
            // Standard coverflow:
            // x = offset * spacing (but often tighter)
            // z = -abs(offset) * depth
            // rotateY = -sign(offset) * angle

            // Improved stacking for visual clarity:
            if (offset !== 0) {
                // Push side items closer to center visually (overlap more)
                translateX = offset * (spacing * 0.7);
            }

            const scale = offset === 0 ? 1 : 0.8;
            const zIndex = 100 - Math.abs(offset);

            // Rotation: Positive offset (right items) rotate Y -45deg (face left)
            // Negative offset (left items) rotate Y 45deg (face right)
            let rotateY = 0;
            if (offset > 0) rotateY = -rotateAngle;
            else if (offset < 0) rotateY = rotateAngle;

            // Z-Depth to push them back
            const translateZ = Math.abs(offset) * -150; // Push back 150px per step

            // Apply Transforms
            // Order: translateZ (depth) -> translateX (pos) -> rotateY (angle) -> scale
            // Note: translate(-50%, -50%) is to center the element origin.
            item.style.transform = `translate(-50%, -50%) translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`;

            item.style.zIndex = zIndex;

            if (offset === 0) item.classList.add('active');
            else item.classList.remove('active');
        });
    }

    window.rotateGallery = function (dir) {
        const count = carouselImages.length;
        carouselIndex = (carouselIndex + dir + count) % count;
        updateCarouselUI();
    };

    // Init variables
    // candySystem handled automatically
    // --- 10. Runaway Button Logic ---
    window.runawayBtn = function () {
        const btn = document.getElementById('no-love-btn');
        // Get the parent section directly to ensure it stays within bounds of the section if we want
        // But the user just said "move away".
        // Let's constrain it to the viewport or a large area.
        if (!btn) return;

        // Random move range: +/- 150px
        const maxMove = 200;
        const xMove = (Math.random() - 0.5) * maxMove * 2;
        const yMove = (Math.random() - 0.5) * maxMove * 2;

        // Current transform check? No, let's use fixed/absolute relative to current
        // Easier: Toggle transform translate
        // But simple implementation: Just random top/left percentages if absolute
        // It's already position: absolute; right: 20%;

        const randomX = Math.random() * 80 + 10; // 10% to 90%
        const randomY = Math.random() * 80 + 10; // 10% to 90%

        btn.style.right = 'auto'; // unstick
        btn.style.left = `${randomX}%`;
        btn.style.top = `${randomY}%`;
    };

    window.handleLoveClick = function () {
        const section = document.getElementById('love-question');
        const afterBtn = document.getElementById('after-love-btn');
        const noBtn = document.getElementById('no-love-btn');
        const questionText = document.getElementById('question-text');

        if (section) {
            section.classList.remove('gray-mode');
            section.classList.add('pink-mode');
        }

        if (questionText) {
            questionText.innerText = 'เย้! รักเตโชเหมือนกันครับ ❤️';
            questionText.style.color = '#ff3366';
        }

        if (noBtn) noBtn.style.display = 'none';

        if (afterBtn) {
            afterBtn.classList.remove('hidden');
            setTimeout(() => {
                afterBtn.classList.add('shown');
            }, 100);
        }

        // Celebrate!
        // Celebrate!
        // candySystem.setPage('love-burst'); // Optional state update
        // candySystem.triggerBurst();
    };

    // Custom cursor removed as per request
    // --- 11. Feeling Phases Logic ---
    const feelingPhases = [
        "เตโชครับ...",
        "นทีอยากจะขอโทษนะ",
        "ที่ผ่านมาอาจจะเอาแต่ใจ",
        "อาจจะงี่เง่าไปบ้าง",
        "ที่ทำไปเพราะรักเตโชนะ..",
        "นทีสัญญานะ",
        "จะไม่ทำนิสัยแบบนี้อีก",
        "ขอบคุณที่ยังอยู่ข้างๆ กันนะ",
        "ขอบคุณที่ทนเด็กดื้อคนนี้",
        "รักเตโชที่สุดเลยนะครับ ❤️"
    ];
    let currentFeelingIndex = 0;

    window.initFeelingPhases = function () {
        currentFeelingIndex = 0;
        updateFeelingText();
    };

    window.nextFeelingPhase = function () {
        if (currentFeelingIndex < feelingPhases.length - 1) {
            const txt = document.getElementById('feeling-text');
            txt.style.opacity = 0;
            setTimeout(() => {
                currentFeelingIndex++;
                updateFeelingText();
            }, 500);
        } else {
            // End of phases, go to old feelings page content or next step?
            // User said "Phase 1... Phase 8". After that?
            // Maybe go to the original "Feelings" page content (now possibly 'love-question' or just stay)
            // Or navigate to the next logical step 'love-question' (which was after the original feelings page)
            // navigateTo('love-question');
            navigateTo('feeling-gallery');
            startSlider();
        }
    };

    // --- Slider Logic ---
    let sliderInterval;
    let idx = 0; // Initialize index properly
    function startSlider() {
        const wrapper = document.getElementById('slider-wrapper');
        const images = document.querySelectorAll('.slider-img');
        if (!wrapper || images.length === 0) return;

        if (sliderInterval) clearInterval(sliderInterval);

        // Start Heart Rain
        startHeartRain();

        // Initialize first image zoom
        images.forEach(img => img.classList.remove('active-zoom'));
        if (images[0]) images[0].classList.add('active-zoom');

        sliderInterval = setInterval(() => {
            idx++;
            if (idx >= images.length) idx = 0;

            // Simple Slide
            wrapper.style.transform = `translateX(-${idx * 100}%)`;

            // Apply Zoom Effect to current image, remove from others to reset animation
            images.forEach((img, i) => {
                if (i === idx) {
                    img.classList.remove('active-zoom'); // Reset to trigger reflow if needed (though new index usually suffices)
                    void img.offsetWidth; // Trigger reflow
                    img.classList.add('active-zoom');
                } else {
                    img.classList.remove('active-zoom');
                }
            });

        }, 3000); // 3 seconds per slide
    }

    // --- Heart Rain Effect ---
    let heartRainInterval;
    function startHeartRain() {
        if (heartRainInterval) clearInterval(heartRainInterval);

        const container = document.getElementById('feeling-gallery');
        if (!container) return;

        heartRainInterval = setInterval(() => {
            const heart = document.createElement('div');
            heart.classList.add('falling-heart');
            heart.innerHTML = '❤️';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = (Math.random() * 3 + 2) + 's'; // 2-5s
            heart.style.fontSize = (Math.random() * 20 + 20) + 'px'; // 20-40px

            container.appendChild(heart);

            // Cleanup
            setTimeout(() => {
                heart.remove();
            }, 5000);
        }, 300); // Spawn every 300ms
    }

    // --- Forgiveness Logic ---
    let forgiveScale = 1;
    let noForgiveScale = 1;

    window.handleNoForgive = function () {
        // Enlarge Forgive Button
        forgiveScale += 0.5; // Grow big
        const fBtn = document.getElementById('btn-forgive');
        fBtn.style.transform = `scale(${forgiveScale})`;

        // Shrink No Button
        noForgiveScale *= 0.8;
        const nBtn = document.getElementById('btn-no-forgive');
        nBtn.style.transform = `scale(${noForgiveScale})`;
    };

    window.handleForgive = function () {
        window.openModal('ขอบคุณนะครับ ❤️',
            'ขอบคุณที่ยังไม่ทิ้งกัน...\nขอบคุณที่ยังจับมือกันอยู่ทุกวันนี้\n\nนทีรักเตโชมากๆ เลยนะ\nขอโทษนะครับ ❤️'
        );
        // Navigate immediately without delay
        navigateTo('final-promise');
        // Modal will show on top of the new page
    };

    function updateFeelingText() {
        const txt = document.getElementById('feeling-text');
        if (txt) {
            txt.innerText = feelingPhases[currentFeelingIndex];
            txt.style.opacity = 1;
        }
    }
});