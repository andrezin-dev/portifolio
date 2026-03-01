document.addEventListener('DOMContentLoaded', () => {
    // Lógica de Seleção de Cores
    const buttons = document.querySelectorAll('.color-btn');
    const root = document.documentElement;
    const colorNameDisplay = document.getElementById('colorName');
    
    // Elemento da imagem do iPhone
    const iphoneImage = document.getElementById('iphoneImage');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove classe active de todos
            buttons.forEach(b => b.classList.remove('active'));
            // Adiciona ao clicado
            btn.classList.add('active');

            // Pega os dados do botão (nome e caminho da imagem)
            const name = btn.getAttribute('data-name');
            const imageSrc = btn.getAttribute('data-image');

            // Atualiza o texto
            colorNameDisplay.textContent = name;
            
            // Animação de troca do texto e da imagem
            colorNameDisplay.style.opacity = 0;
            iphoneImage.style.opacity = 0;
            
            setTimeout(() => {
                colorNameDisplay.style.opacity = 1;
                iphoneImage.src = imageSrc;
                iphoneImage.style.opacity = 1;
            }, 200);
        });
    });

    // Lógica de Animação ao Rolar (Scroll Reveal)
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100; // Distância do topo para ativar

        revealElements.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    
    // Dispara uma vez ao carregar para mostrar o hero imediatamente
    revealOnScroll();
});
