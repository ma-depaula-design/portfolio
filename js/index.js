/* Calculo da altura dos itens da seção de Introduction */
function setIntroductionHeight() {
    const originIntroduction = document.querySelector('.introduction .text-section');
    const destinyIntroduction = document.querySelector('.introduction .brands .list');
    
    if (originIntroduction && destinyIntroduction) {
        destinyIntroduction.style.height = `${originIntroduction.offsetHeight}px`;
    }
}

function initIntroductionHeight() {
    setTimeout(setIntroductionHeight, 100);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initIntroductionHeight);
} else {
    initIntroductionHeight();
}

let resizeTimeoutIntro;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeoutIntro);
    resizeTimeoutIntro = setTimeout(setIntroductionHeight, 100);
}, { passive: true });