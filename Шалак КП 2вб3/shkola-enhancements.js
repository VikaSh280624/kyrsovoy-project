(function setupScrollEvents() {
    const elementsToAnimate = document.querySelectorAll('.sh1, .sh2, .sh3, .sh4, .sh5, .sh6, .sh7, .v1, .v2, .v3, .v4, .v5, .v6');

    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    });

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                scrollObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '50px' });
    
    elementsToAnimate.forEach(el => scrollObserver.observe(el));

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const body = document.body;
        body.style.backgroundPositionY = `${scrolled * 0.3}px`;
    });
})();

(function setupPreloader() {

    const preloader = document.createElement('div');
    preloader.id = 'preloader';
    preloader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: #EED9CD;
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        transition: opacity 0.5s ease-out;
        flex-direction: column;
        gap: 20px;
    `;

    const spinner = document.createElement('div');
    spinner.style.cssText = `
        width: 60px;
        height: 60px;
        border: 5px solid #D8C2B6;
        border-top-color: #b4875a;
        border-radius: 50%;
        animation: spin 1s linear infinite;
    `;

    const loadingText = document.createElement('p');
    loadingText.textContent = 'Загрузка...';
    loadingText.style.cssText = `
        font-family: 'Raleway', sans-serif;
        font-size: 18px;
        color: #2C190B;
    `;

    const percentText = document.createElement('p');
    percentText.style.cssText = `
        font-family: 'Raleway', sans-serif;
        font-size: 24px;
        color: #b4875a;
        font-weight: bold;
    `;
    percentText.textContent = '0%';
    
    preloader.appendChild(spinner);
    preloader.appendChild(loadingText);
    preloader.appendChild(percentText);
    document.body.appendChild(preloader);

    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);

    let progress = 0;
    const images = document.querySelectorAll('img');
    const totalImages = images.length;
    let loadedImages = 0;
    
    function updateProgress() {
        progress = (loadedImages / totalImages) * 100;
        percentText.textContent = `${Math.floor(progress)}%`;
        if (loadedImages === totalImages) {
            setTimeout(() => {
                preloader.style.opacity = '0';
                setTimeout(() => {
                    preloader.remove();
                }, 500);
            }, 500);
        }
    }
    if (totalImages === 0) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => preloader.remove(), 500);
        }, 1000);
    } else {
        images.forEach(img => {
            if (img.complete) {
                loadedImages++;
                updateProgress();
            } else {
                img.addEventListener('load', () => {
                    loadedImages++;
                    updateProgress();
                });
                img.addEventListener('error', () => {
                    loadedImages++;
                    updateProgress();
                });
            }
        });
    }
})();


(function setupRandomInvitation() {

    const inviteBtn = document.createElement('button');
    inviteBtn.textContent = 'Пригласить друга';
    inviteBtn.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 30px;
        background: #b4875a;
        color: white;
        border: none;
        padding: 12px 20px;
        border-radius: 50px;
        font-family: 'Raleway', sans-serif;
        font-size: 16px;
        cursor: pointer;
        z-index: 999;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        transition: all 0.3s;
        font-weight: bold;
    `;
    
    inviteBtn.addEventListener('mouseenter', () => {
        inviteBtn.style.transform = 'scale(1.05)';
        inviteBtn.style.background = '#fc0005';
    });
    
    inviteBtn.addEventListener('mouseleave', () => {
        inviteBtn.style.transform = 'scale(1)';
        inviteBtn.style.background = '#b4875a';
    });
    
    document.body.appendChild(inviteBtn);
    function generateInviteCode() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let code = '';
        for (let i = 0; i < 8; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return code;
    }
    function generateInviteMessage() {
        const messages = [
            'Привет! Присоединяйся ко мне на сайте!',
            'Хочешь узнать обо мне больше? Переходи по ссылке!',
            'Дружба начинается здесь! Жду тебя!',
            'Узнай интересные факты обо мне!',
            'Давай дружить! Заходи на мой сайт!'
        ];
        return messages[Math.floor(Math.random() * messages.length)];
    }
    function generateExpiryDate() {
        const date = new Date();
        date.setDate(date.getDate() + Math.floor(Math.random() * 30) + 1);
        return date.toLocaleDateString('ru-RU');
    }
    
    inviteBtn.addEventListener('click', () => {
        const inviteCode = generateInviteCode();
        const message = generateInviteMessage();
        const expiryDate = generateExpiryDate();
        const inviteModal = document.createElement('div');
        inviteModal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10001;
            backdrop-filter: blur(5px);
        `;
        
        const inviteCard = document.createElement('div');
        inviteCard.style.cssText = `
            background: white;
            padding: 30px;
            border-radius: 20px;
            max-width: 400px;
            text-align: center;
            font-family: 'Raleway', sans-serif;
            animation: slideIn 0.3s ease-out;
        `;
        
        inviteCard.innerHTML = `
            <h2 style="color: #b4875a; margin-bottom: 20px;">Приглашение для тебя</h2>
            <div style="background: #f0ebe3; padding: 20px; border-radius: 15px; margin: 20px 0;">
                <p style="color: #2C190B; margin-bottom: 10px;"><strong>Для тебя:</strong></p>
                <p style="color: #fc0005; margin-bottom: 15px;">"${message}"</p>
                <p style="color: #2C190B; margin-bottom: 10px;"><strong>Твой уникальный код:</strong></p>
                <p style="font-size: 32px; font-weight: bold; color: #b4875a; letter-spacing: 5px;">${inviteCode}</p>
                <p style="color: #656565; margin-top: 15px; font-size: 12px;">Действителен до: ${expiryDate}</p>
            </div>
            <div style="display: flex; gap: 10px; justify-content: center;">
                <button id="copyCodeBtn" style="background: #b4875a; color: white; border: none; padding: 10px 20px; border-radius: 25px; cursor: pointer;"> Скопировать код</button>
                <button id="closeInviteBtn" style="background: #656565; color: white; border: none; padding: 10px 20px; border-radius: 25px; cursor: pointer;">Закрыть</button>
            </div>
        `;
        
        inviteModal.appendChild(inviteCard);
        document.body.appendChild(inviteModal);
        const animStyle = document.createElement('style');
        animStyle.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateY(-50px);
                    opacity: 0;
                }
                to {
                    transform: translateY(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(animStyle);
        
        document.getElementById('copyCodeBtn').addEventListener('click', () => {
            navigator.clipboard.writeText(inviteCode);
            alert('Код скопирован в буфер обмена!');
        });
        
        document.getElementById('closeInviteBtn').addEventListener('click', () => {
            inviteModal.remove();
        });
        
        inviteModal.addEventListener('click', (e) => {
            if (e.target === inviteModal) {
                inviteModal.remove();
            }
        });
    });
})();

(function setupPageVisibility() {
    const hiddenVideo = document.createElement('video');
    hiddenVideo.id = 'bgVideo';
    hiddenVideo.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        z-index: -1;
        opacity: 0.1;
        pointer-events: none;
    `;
    
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 360;
    const ctx = canvas.getContext('2d');
    
    let animationId;
    let hue = 0;
    
    function drawAnimation() {
        hue = (hue + 1) % 360;
        ctx.fillStyle = `hsl(${hue}, 70%, 60%)`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = 'white';
        ctx.font = '30px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('♪', canvas.width/2, canvas.height/2);
        
        animationId = requestAnimationFrame(drawAnimation);
    }
    
    drawAnimation();
    
    let isVideoPlaying = true;

    function handleVisibilityChange() {
        const statusDiv = document.createElement('div');
        statusDiv.id = 'visibilityStatus';
        
        if (document.hidden) {
            if (animationId) {
                cancelAnimationFrame(animationId);
                animationId = null;
                isVideoPlaying = false;
            }

            statusDiv.textContent = ' Ты переключил вкладку... Вернись!';
            statusDiv.style.cssText = `
                position: fixed;
                bottom: 20px;
                left: 20px;
                background: rgba(0,0,0,0.8);
                color: #ff6b6b;
                padding: 10px 15px;
                border-radius: 10px;
                font-family: 'Raleway', sans-serif;
                font-size: 14px;
                z-index: 10000;
                animation: fadeInOut 0.3s ease-out;
                pointer-events: none;
            `;

            document.title = ' Вернись на сайт ';
            
        } else {
            if (!animationId) {
                animationId = requestAnimationFrame(drawAnimation);
                isVideoPlaying = true;
            }

            statusDiv.textContent = 'Добро пожаловать обратно';
            statusDiv.style.cssText = `
                position: fixed;
                bottom: 20px;
                left: 20px;
                background: rgba(0,0,0,0.8);
                color: #6bff8b;
                padding: 10px 15px;
                border-radius: 10px;
                font-family: 'Raleway', sans-serif;
                font-size: 14px;
                z-index: 10000;
                animation: fadeInOut 0.3s ease-out;
                pointer-events: none;
            `;

            document.title = 'Школа - Личный сайт';
        }

        const oldStatus = document.getElementById('visibilityStatus');
        if (oldStatus) oldStatus.remove();
        document.body.appendChild(statusDiv);

        setTimeout(() => {
            if (statusDiv && statusDiv.parentNode) {
                statusDiv.style.opacity = '0';
                setTimeout(() => {
                    if (statusDiv.parentNode) statusDiv.remove();
                }, 500);
            }
        }, 3000);
    }

    const animStyle = document.createElement('style');
    animStyle.textContent = `
        @keyframes fadeInOut {
            from {
                transform: translateX(-100px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(animStyle);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    let isBlinking = false;
    setInterval(() => {
        if (document.hidden) {
            isBlinking = !isBlinking;
            const favicon = document.querySelector('link[rel="icon"]');
            if (favicon && isBlinking) {
                const faviconCanvas = document.createElement('canvas');
                faviconCanvas.width = 32;
                faviconCanvas.height = 32;
                const faviconCtx = faviconCanvas.getContext('2d');
                faviconCtx.fillStyle = '#fc0005';
                faviconCtx.fillRect(0, 0, 32, 32);
                faviconCtx.fillStyle = 'white';
                faviconCtx.font = '20px Arial';
                faviconCtx.fillText('!', 12, 24);
                favicon.href = faviconCanvas.toDataURL();
            }
        }
    }, 1000);
})();

(function setupThreeJS() {
    window.addEventListener('load', async () => {
        try {
            const THREE = await import('https://unpkg.com/three@0.128.0/build/three.module.js');
            const container = document.createElement('div');
            container.id = 'threeContainer';
            container.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                pointer-events: none;
                z-index: 0;
            `;
            document.body.insertBefore(container, document.body.firstChild);
            const scene = new THREE.Scene();
            scene.background = null; 
            const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
            camera.position.z = 30;
            const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setClearColor(0x000000, 0);
            container.appendChild(renderer.domElement);
            const geometry = new THREE.BoxGeometry(1, 1.4, 0.3);
            const colors = [0xb4875a, 0xd8c2b6, 0xfc0005, 0xeed9cd, 0x2c190b];
            const cubes = [];
            const cubeCount = 50;
            for (let i = 0; i < cubeCount; i++) {
                const material = new THREE.MeshStandardMaterial({
                    color: colors[Math.floor(Math.random() * colors.length)],
                    roughness: 0.3,
                    metalness: 0.7,
                    emissive: Math.random() > 0.8 ? 0x442200 : 0x000000,
                    emissiveIntensity: Math.random() * 0.3
                });
                const cube = new THREE.Mesh(geometry, material);

                cube.position.x = (Math.random() - 0.5) * 50;
                cube.position.y = (Math.random() - 0.5) * 30;
                cube.position.z = (Math.random() - 0.5) * 40 - 20;
                cube.rotation.x = Math.random() * Math.PI * 2;
                cube.rotation.y = Math.random() * Math.PI * 2;
                cube.rotation.z = Math.random() * Math.PI * 2;
                cube.userData = {
                    speedX: (Math.random() - 0.5) * 0.01,
                    speedY: (Math.random() - 0.5) * 0.01,
                    speedZ: (Math.random() - 0.5) * 0.01,
                    rotSpeed: (Math.random() - 0.5) * 0.02,
                    floatSpeed: 0.5 + Math.random() * 1,
                    floatHeight: 1 + Math.random() * 2,
                    startY: cube.position.y
                };
                
                scene.add(cube);
                cubes.push(cube);
            }
            const sphereGeometry = new THREE.SphereGeometry(0.3, 16, 16);
            const spheres = [];
            for (let i = 0; i < 100; i++) {
                const material = new THREE.MeshStandardMaterial({
                    color: 0xff6699,
                    emissive: 0x441133,
                    emissiveIntensity: 0.3,
                    transparent: true,
                    opacity: 0.6
                });
                
                const sphere = new THREE.Mesh(sphereGeometry, material);
                sphere.position.x = (Math.random() - 0.5) * 60;
                sphere.position.y = (Math.random() - 0.5) * 40;
                sphere.position.z = (Math.random() - 0.5) * 50 - 25;
                
                sphere.userData = {
                    speed: 0.005 + Math.random() * 0.01,
                    direction: Math.random() * Math.PI * 2
                };
                
                scene.add(sphere);
                spheres.push(sphere);
            }

            const ambientLight = new THREE.AmbientLight(0x404040);
            scene.add(ambientLight);
            const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
            directionalLight.position.set(1, 2, 1);
            scene.add(directionalLight);
            const backLight = new THREE.PointLight(0xb4875a, 0.5);
            backLight.position.set(-2, 1, -3);
            scene.add(backLight);
            const fillLight = new THREE.PointLight(0xd8c2b6, 0.3);
            fillLight.position.set(2, 1, 2);
            scene.add(fillLight);
            let time = 0;
            
            function animate() {
                requestAnimationFrame(animate);
                time += 0.016;

                cubes.forEach(cube => {
                    cube.rotation.x += cube.userData.rotSpeed;
                    cube.rotation.y += cube.userData.rotSpeed * 0.7;
                    cube.rotation.z += cube.userData.rotSpeed * 0.5;
                    cube.position.y = cube.userData.startY + Math.sin(time * cube.userData.floatSpeed) * cube.userData.floatHeight * 0.2;
                });
                
                spheres.forEach(sphere => {
                    sphere.position.x += Math.sin(time * sphere.userData.speed) * 0.02;
                    sphere.position.y += Math.cos(time * sphere.userData.speed * 0.7) * 0.02;
                    sphere.rotation.x += 0.02;
                    sphere.rotation.y += 0.03;
                    if (Math.abs(sphere.position.x) > 35) sphere.position.x *= -0.9;
                    if (Math.abs(sphere.position.y) > 25) sphere.position.y *= -0.9;
                });
                camera.position.x = Math.sin(time * 0.05) * 2;
                camera.position.y = Math.cos(time * 0.07) * 1.5;
                camera.lookAt(0, 0, 0);
                renderer.render(scene, camera);
            }
            animate();
            window.addEventListener('resize', () => {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
            });
            
        } catch (error) {
            console.log('Three.js не загрузился:', error);
        }
    });
})();