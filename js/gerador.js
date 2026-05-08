document.addEventListener("DOMContentLoaded", () => {
    const baseUrl = window.location.href.replace('index.html', '') + 'conto.html?id=';
    
    fetch('data/contos.json')
        .then(response => response.json())
        .then(contos => {
            const listaDiv = document.getElementById('lista-contos');
            
            contos.forEach(conto => {
                const itemDiv = document.createElement('div');
                itemDiv.className = 'conto-item';
                
                itemDiv.innerHTML = `
                    <div>
                        <strong>${conto.titulo}</strong> <br>
                        <small>${conto.autor}</small>
                    </div>
                    <button onclick="gerarQRCode(${conto.id}, '${conto.titulo}')">Gerar QR Code</button>
                `;
                listaDiv.appendChild(itemDiv);
            });
        });
});

let qrcode = null;

function gerarQRCode(id, titulo) {
    const containerInfo = document.getElementById('qr-container');
    const qrDiv = document.getElementById('qrcode');
    const tituloDiv = document.getElementById('qr-titulo');
    
    const baseUrl = window.location.href.replace('index.html', '').replace(/\/$/, '') + '/conto.html?id=';
    const linkFinal = baseUrl + id;

    qrDiv.innerHTML = "";
    tituloDiv.innerText = `QR Code: ${titulo}`;
    containerInfo.style.display = "block";

    qrcode = new QRCode(qrDiv, {
        text: linkFinal,
        width: 200,
        height: 200,
        colorDark : "#000000",
        colorLight : "#ffffff",
        correctLevel : QRCode.CorrectLevel.H
    });
}