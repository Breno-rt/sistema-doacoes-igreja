const URL_API = "https://script.google.com/macros/s/AKfycbzWaSwcEmk3J0JRhg9upewdQwWpSEsT39lqVCqQ0bnVNXGT0BxcRzYoTRvQAP_szeNu/exec";

// Função para facilitar o preenchimento do horário
const configurarDataAutomatica = () => {
    const campoData = document.getElementById('dataHora');
    if (campoData) {
        const agora = new Date();
        // Ajuste para o fuso horário local
        agora.setMinutes(agora.getMinutes() - agora.getTimezoneOffset());
        campoData.value = agora.toISOString().slice(0, 16);
    }
};

// Lógica de Envio para o Google Sheets
const manipularEnvio = (e) => {
    e.preventDefault();
    
    const btn = document.getElementById('btn-cadastrar');

    // Feedback visual imediato
    btn.innerText = "Enviando para a nuvem...";
    btn.disabled = true;

    // CAPTURA CORRIGIDA: Agora pegamos o valor direto do SELECT pelo ID
    const dados = {
        data: document.getElementById('dataHora').value,
        responsavel: document.getElementById('responsavel').value,
        tipo: document.getElementById('tipo').value, // <-- CORREÇÃO AQUI
        destino: document.getElementById('destino').value
    };

    fetch(URL_API, {
        method: 'POST',
        mode: 'no-cors', 
        cache: 'no-cache',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(dados)
    })
    .then(() => {
        // Delay para o Google processar
        setTimeout(() => {
            alert("Doação registrada com sucesso!");
            window.location.href = "index.html";
        }, 800);
    })
    .catch(err => {
        console.error("Erro na API:", err);
        alert("Ops! Houve um erro ao salvar. Verifique sua internet.");
        btn.innerText = "Finalizar Registro";
        btn.disabled = false;
    });
};

// Inicialização das funções
configurarDataAutomatica();
document.getElementById('form-doacao').addEventListener('submit', manipularEnvio);