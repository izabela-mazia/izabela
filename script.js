// 1. Progress Bar on Scroll
const progressBar = document.getElementById('progressBar');
window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = (scrollTop / scrollHeight) * 100;
    progressBar.style.width = scrollPercent + '%';
});

// 2. Custom Cursor (Desktop only)
const cursorDot = document.getElementById('cursorDot');
if(window.matchMedia("(pointer: fine)").matches) {
    document.addEventListener('mousemove', (e) => {
        cursorDot.style.left = e.clientX - 4 + 'px';
        cursorDot.style.top = e.clientY - 4 + 'px';
    });
} else {
    cursorDot.style.display = 'none';
}

// 3. Typing Effect
const typingTarget = document.getElementById('typingTarget');
const textArray = ["Futuro Sustentável", "Agricultura Familiar", "Reforma Agrária", "O MST"];
let arrayIndex = 0, charIndex = 0, isDeleting = false;

function typeEffect() {
    const currentWord = textArray[arrayIndex];
    typingTarget.innerHTML = `O Futuro <em>${currentWord.substring(0, charIndex)}</em><span class="typed-cursor">|</span>`;
    
    if (!isDeleting && charIndex < currentWord.length) {
        charIndex++;
        setTimeout(typeEffect, 100);
    } else if (isDeleting && charIndex > 0) {
        charIndex--;
        setTimeout(typeEffect, 50);
    } else {
        isDeleting = !isDeleting;
        if (!isDeleting) arrayIndex = (arrayIndex + 1) % textArray.length;
        setTimeout(typeEffect, 1500);
    }
}
typeEffect();

// 4. Scroll Reveal
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
    });
}, { threshold: 0.1 });
reveals.forEach(el => observer.observe(el));

// 5. Animated Counters
const counters = document.querySelectorAll('.stat-number');
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = +entry.target.getAttribute('data-target');
            const increment = target / 50;
            let current = 0;
            
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    entry.target.innerText = Math.ceil(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    entry.target.innerText = target;
                }
            };
            updateCounter();
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

// 6. Accordion
const accHeaders = document.querySelectorAll('.accordion-header');
accHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const item = header.parentElement;
        const body = item.querySelector('.accordion-body');
        const inner = item.querySelector('.accordion-body-inner');
        const isActive = item.classList.contains('active');

        // Close all
        document.querySelectorAll('.accordion-item').forEach(i => {
            i.classList.remove('active');
            i.querySelector('.accordion-body').style.maxHeight = null;
        });

        // Open clicked if wasn't active
        if (!isActive) {
            item.classList.add('active');
            body.style.maxHeight = inner.scrollHeight + 'px';
        }
    });
});

// 7. SVG Timeline Draw
const timelinePath = document.getElementById('timelinePath');
if(timelinePath) {
    const mstSection = document.getElementById('mst');
    window.addEventListener('scroll', () => {
        const sectionTop = mstSection.getBoundingClientRect().top;
        const screenPos = window.innerHeight / 1.3;
        if(sectionTop < screenPos) {
            timelinePath.classList.add('drawn');
        }
    });
}

// 8. Modals (Padrão - Ler Mais)
const modalOverlay = document.getElementById('modalOverlay');

function openModal(title, text) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalText').textContent = text;
    modalOverlay.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modalOverlay.classList.remove('show');
    document.body.style.overflow = 'auto';
}

modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
});

// 9. Support Modal & FAB (Botão Apoiar)
const supportModal = document.getElementById('supportModalOverlay');

function openSupportModal() {
    supportModal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeSupportModal() {
    supportModal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

supportModal.addEventListener('click', (e) => {
    if (e.target === supportModal) closeSupportModal();
});

function thankYouSupport() {
    document.getElementById('supportModalContent').innerHTML = `
        <h3 class="modal-title" style="text-align: center; font-size: 40px; margin-bottom: 20px;">Obrigado! 🌾✊</h3>
        <p class="modal-text" style="text-align: center; font-size: 18px;">A luta pela terra e por um futuro sustentável precisa de pessoas como você. Juntos, somos mais fortes!</p>
        <button class="btn-primary btn-full-width" style="margin-top: 30px;" onclick="closeSupportModal()">Fechar</button>
    `;
}