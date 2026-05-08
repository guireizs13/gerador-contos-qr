document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const contoId = parseInt(params.get('id'));
    const container = document.getElementById('conteudo-conto');

    if (!contoId) {
        container.innerHTML = '<h2 class="erro">Erro: Conto não encontrado. Por favor, leia novamente o QR Code.</h2>';
        return;
    }

    fetch('data/contos.json')
        .then(response => response.json())
        .then(contos => {
            const contoEncontrado = contos.find(c => c.id === contoId);

            if (contoEncontrado) {
                container.innerHTML = `
                    <h1>${contoEncontrado.titulo}</h1>
                    <h3>Por ${contoEncontrado.autor}</h3>
                    <p>${contoEncontrado.texto}</p>
                `;
            } else {
                container.innerHTML = '<h2 class="erro">Conto indisponível ou apagado do sistema.</h2>';
            }
        })
        .catch(erro => {
            console.error("Erro ao carregar os dados:", erro);
            container.innerHTML = '<h2 class="erro">Falha ao carregar a biblioteca de contos. Tente novamente mais tarde.</h2>';
        });
});