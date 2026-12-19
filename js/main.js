const menuButton = document.querySelector('header button');
const menu = document.querySelector('.menu');
const closeMenuButton = document.querySelector('.menu button');

if (menuButton && menu) {
    menuButton.addEventListener('click', () => {
        menu.classList.toggle('menu-open');
    });
}

if (closeMenuButton && menu) {
    closeMenuButton.addEventListener('click', () => {
        menu.classList.remove('menu-open');
    });
}

function initInfiniteSlider() {
    const containerSlide = document.querySelector('.container-slide');
    
    if (!containerSlide) return;
    
    const wrapper = document.createElement('div');
    wrapper.className = 'container-slide-wrapper';
    
    const images = containerSlide.querySelectorAll('img');
    const imagesArray = Array.from(images);
    
    imagesArray.forEach(img => {
        const clone = img.cloneNode(true);
        wrapper.appendChild(clone);
    });
    
    imagesArray.forEach(img => {
        const clone = img.cloneNode(true);
        wrapper.appendChild(clone);
    });
    
    containerSlide.innerHTML = '';
    containerSlide.appendChild(wrapper);
    
    let scrollPosition = 0;
    const scrollSpeed = 0.5;
    let animationId;
    let isPaused = false;
    let isInitialized = false;
    
    function getSingleSetWidth() {
        if (imagesArray.length === 0) return 0;
        
        let totalWidth = 0;
        const gap = parseInt(getComputedStyle(wrapper).gap) || 0;
        const firstSetImages = Array.from(wrapper.querySelectorAll('img')).slice(0, imagesArray.length);
        
        firstSetImages.forEach((img, index) => {
            if (img.offsetWidth > 0) {
                totalWidth += img.offsetWidth;
                if (index < firstSetImages.length - 1) {
                    totalWidth += gap;
                }
            }
        });
        
        return totalWidth;
    }
    
    function animate() {
        if (isPaused) {
            animationId = requestAnimationFrame(animate);
            return;
        }
        
        const singleSetWidth = getSingleSetWidth();
        
        if (singleSetWidth > 0) {
            scrollPosition += scrollSpeed;
            
            if (scrollPosition >= singleSetWidth) {
                scrollPosition = scrollPosition - singleSetWidth;
            }
            
            wrapper.style.transform = `translateX(-${scrollPosition}px)`;
        }
        
        animationId = requestAnimationFrame(animate);
    }
    
    const allImages = wrapper.querySelectorAll('img');
    let loadedImages = 0;
    
    function checkAndStart() {
        loadedImages++;
        if (loadedImages === allImages.length && !isInitialized) {
            isInitialized = true;
            requestAnimationFrame(() => {
                setTimeout(animate, 100);
            });
        }
    }
    
    if (allImages.length === 0) {
        animate();
    } else {
        allImages.forEach(img => {
            if (img.complete) {
                checkAndStart();
            } else {
                img.addEventListener('load', checkAndStart, { once: true });
                img.addEventListener('error', checkAndStart, { once: true });
            }
        });
    }
    
    containerSlide.addEventListener('mouseenter', () => {
        isPaused = true;
    }, { passive: true });
    
    containerSlide.addEventListener('mouseleave', () => {
        isPaused = false;
    }, { passive: true });
    
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            if (animationId) {
                cancelAnimationFrame(animationId);
                animationId = null;
            }
        } else if (isInitialized) {
            animate();
        }
    }, { passive: true });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initInfiniteSlider);
} else {
    initInfiniteSlider();
}

/* Calculo da altura dos itens da seção de Header */
function setHeaderHeight() {
    const originHeader = document.querySelector('header .component.profile-image');
    const destinyHeader = document.querySelector('.menu-button .component');
    
    if (originHeader && destinyHeader) {
        destinyHeader.style.height = `${originHeader.offsetHeight}px`;
    }
}

function initHeaderHeight() {
    setTimeout(setHeaderHeight, 100);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHeaderHeight);
} else {
    initHeaderHeight();
}

let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(setHeaderHeight, 100);
}, { passive: true });