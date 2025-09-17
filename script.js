document.addEventListener('DOMContentLoaded', () => {

    // --- Funcionalidade 1: Barra de Progresso ---
    const progressBar = document.createElement('div');
    progressBar.id = 'progress-bar';
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (window.scrollY / totalHeight) * 100;
        progressBar.style.width = `${progress}%`;
    });

    // --- A lógica do sumário agora está apenas no HTML/CSS ---
    // Este script não precisa mais gerar o sumário
});