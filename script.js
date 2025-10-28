// Alterna entre modo claro e escuro
const button = document.getElementById('theme-toggle');
button.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    button.textContent = 
        document.body.classList.contains('dark-mode') 
        ? 'Tema Claro' 
        : 'Tema Escuro';
});

// Frases dinâmicas no rodapé
const frases = [
    "“O direito não socorre os que dormem.” — brocardo jurídico",
    "“A Constituição não é um ponto de chegada, mas um caminho.”",
    "“A justiça é o primeiro dever do Estado.”",
    "“Conhecer a Constituição é conhecer seus próprios direitos.”"
];

function fraseAleatoria() {
    const randomIndex = Math.floor(Math.random() * frases.length);
    document.getElementById('quote').textContent = frases[randomIndex];
}

// Exibe uma frase ao carregar
window.onload = fraseAleatoria;
