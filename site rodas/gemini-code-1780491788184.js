document.addEventListener("DOMContentLoaded", () => {
    
    // 1. ANIMAÇÕES DE SCROLL (Intersection Observer)
    // Seleciona todos os elementos que possuem a classe .fade-up
    const faders = document.querySelectorAll('.fade-up');

    const appearOptions = {
        threshold: 0.15, // O elemento deve estar 15% visível para ativar
        rootMargin: "0px 0px -50px 0px" 
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                // Adiciona a classe que ativa as transições CSS
                entry.target.classList.add('visible');
                // Deixa de observar após a primeira aparição
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // 2. SISTEMA DE GALERIA (Lightbox Modal)
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.lightbox-close');
    const galleryImages = document.querySelectorAll('.gallery-img');

    // Abrir o modal ao clicar na imagem
    galleryImages.forEach(img => {
        img.addEventListener('click', () => {
            lightbox.classList.add('active');
            lightboxImg.src = img.src;
            // Previne rolagem do fundo enquanto o modal está aberto
            document.body.style.overflow = 'hidden';
        });
    });

    // Fechar ao clicar no "X"
    closeBtn.addEventListener('click', closeLightbox);

    // Fechar ao clicar fora da imagem (no fundo escuro)
    lightbox.addEventListener('click', (e) => {
        if (e.target !== lightboxImg) {
            closeLightbox();
        }
    });

    // Fechar com a tecla ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });

    function closeLightbox() {
        lightbox.classList.remove('active');
        // Restaura a rolagem do fundo
        document.body.style.overflow = 'auto';
    }

});