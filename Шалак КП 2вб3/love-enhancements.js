(function setupProgressBar() {

    const progressBarContainer = document.createElement('div');
    progressBarContainer.id = 'progressBarContainer';
    progressBarContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 4px;
        background-color: rgba(216, 194, 182, 0.5);
        z-index: 10000;
    `;
    
    const progressBarFill = document.createElement('div');
    progressBarFill.id = 'progressBarFill';
    progressBarFill.style.cssText = `
        width: 0%;
        height: 100%;
        background: linear-gradient(90deg, #b4875a, #fc0005, #b4875a);
        transition: width 0.3s ease-out;
        border-radius: 0 4px 4px 0;
        box-shadow: 0 0 10px rgba(252, 0, 5, 0.5);
    `;
    
    progressBarContainer.appendChild(progressBarFill);
    document.body.insertBefore(progressBarContainer, document.body.firstChild);

    function updateProgressBar() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        const scrollPercent = (scrollTop / (documentHeight - windowHeight)) * 100;
        progressBarFill.style.width = scrollPercent + '%';
    }

    const scrollBtn = document.createElement('button');
    scrollBtn.id = 'scrollTopBtn';
    scrollBtn.innerHTML = '↑';
    scrollBtn.title = 'Наверх';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: #b4875a;
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 24px;
        display: none;
        justify-content: center;
        align-items: center;
        z-index: 999;
        transition: all 0.3s;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    `;
    
    scrollBtn.addEventListener('mouseenter', () => {
        scrollBtn.style.background = '#fc0005';
        scrollBtn.style.transform = 'scale(1.1)';
    });
    
    scrollBtn.addEventListener('mouseleave', () => {
        scrollBtn.style.background = '#b4875a';
        scrollBtn.style.transform = 'scale(1)';
    });
    
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    document.body.appendChild(scrollBtn);

    window.addEventListener('scroll', () => {
        updateProgressBar();

        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        scrollBtn.style.display = scrollTop > 300 ? 'flex' : 'none';
    });
    
    window.addEventListener('resize', updateProgressBar);
    updateProgressBar();
})();
(function setupLazyLoading() {

    const allImages = document.querySelectorAll('img');

    allImages.forEach(img => {

        if (img.hasAttribute('data-src')) return;
        
        const originalSrc = img.src;
        if (originalSrc && !originalSrc.includes('data:image')) {
            img.setAttribute('data-src', originalSrc);
            img.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"%3E%3C/svg%3E';
            img.classList.add('lazy-image');
            img.style.opacity = '0';
            img.style.transform = 'translateY(20px)';
            img.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        }
    });

    const style = document.createElement('style');
    style.textContent = `
        .lazy-image.loaded {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const src = img.getAttribute('data-src');
                    
                    if (src) {

                        const tempImg = new Image();
                        tempImg.onload = () => {
                            img.src = src;
                            img.classList.add('loaded');
                        };
                        tempImg.onerror = () => {
                            img.src = src; 
                            img.classList.add('loaded');
                        };
                        tempImg.src = src;
                        
                        img.removeAttribute('data-src');
                    } else {
                        img.classList.add('loaded');
                    }
                    
                    imageObserver.unobserve(img);
                }
            });
        }, {
            rootMargin: '100px 0px 100px 0px', 
            threshold: 0.01
        });

        const lazyImages = document.querySelectorAll('.lazy-image');
        lazyImages.forEach(img => imageObserver.observe(img));
    } else {
        const lazyImages = document.querySelectorAll('.lazy-image');
        lazyImages.forEach(img => {
            const src = img.getAttribute('data-src');
            if (src) {
                img.src = src;
                img.classList.add('loaded');
            }
        });
    }
    
    const contentBlocks = document.querySelectorAll('.love img, .heart, .text, .vector, .textglav, .podval, .podval-link, .textsoc, .photosoc');
    
    contentBlocks.forEach(block => {
        if (block.style.opacity !== '0') {
            block.style.opacity = '0';
            block.style.transform = 'translateY(30px)';
            block.style.transition = 'opacity 0.7s cubic-bezier(0.4, 0, 0.2, 1), transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)';
        }
    });
    
    if ('IntersectionObserver' in window) {
        const contentObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    contentObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '50px 0px 50px 0px'
        });
        
        contentBlocks.forEach(block => contentObserver.observe(block));
    } else {
        contentBlocks.forEach(block => {
            block.style.opacity = '1';
            block.style.transform = 'translateY(0)';
        });
    }
})();