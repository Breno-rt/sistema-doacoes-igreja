const URL_API = "https://script.google.com/macros/s/AKfycbzWaSwcEmk3J0JRhg9upewdQwWpSEsT39lqVCqQ0bnVNXGT0BxcRzYoTRvQAP_szeNu/exec";

async function buscarDoacoes() {
    const listaCards = document.getElementById('lista-doacoes');
    const corpoTabela = document.getElementById('corpo-lista-compacta');
    const contadorMes = document.getElementById('contador-mes');
    
    try {
        const resposta = await fetch(URL_API, {
            method: 'GET',
            redirect: 'follow' 
        });

        if (!resposta.ok) throw new Error('Falha na resposta da rede');

        const dados = await resposta.json();

        // Limpa tudo antes de preencher
        listaCards.innerHTML = '';
        if (corpoTabela) corpoTabela.innerHTML = '';

        if (!dados || dados.length === 0) {
            listaCards.innerHTML = '<p class="empty-msg">Nenhum registro encontrado.</p>';
            return;
        }

        // --- LÓGICA DE FILTRO DO MÊS ATUAL ---
        const agora = new Date();
        const mesAtual = agora.getMonth();
        const anoAtual = agora.getFullYear();

        const doacoesDoMes = dados.filter(doacao => {
            if (!doacao.data) return false;
            const dataDoacao = new Date(doacao.data);
            return dataDoacao.getMonth() === mesAtual && dataDoacao.getFullYear() === anoAtual;
        });

        if (contadorMes) {
            contadorMes.innerText = `${doacoesDoMes.length} remessas em ${agora.toLocaleDateString('pt-BR', {month: 'long'})}`;
        }

        // --- 1. PREENCHER A TABELA (Resumo do Mês) ---
        [...doacoesDoMes].reverse().forEach(doacao => {
            const dataObj = new Date(doacao.data);
            const dataCurta = dataObj.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });

            if (corpoTabela) {
                const linha = document.createElement('tr');
                linha.innerHTML = `
                    <td>${dataCurta}</td>
                    <td><strong>${doacao.responsavel}</strong></td>
                    <td><span class="mini-tag" data-tipo="${doacao.tipo.toLowerCase()}">${doacao.tipo}</span></td>
                    <td>${doacao.destino}</td>
                `;
                corpoTabela.appendChild(linha);
            }
        });

        // --- 2. MOSTRAR APENAS A ÚLTIMA DOAÇÃO (Card de Destaque) ---
        // Pegamos o último item do array (o mais recente da planilha)
        const ultimaDoacao = dados[dados.length - 1];

        const dataObj = new Date(ultimaDoacao.data);
        const dataFormatada = dataObj.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }) + 
                             ' - ' + 
                             dataObj.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

        const card = document.createElement('article');
        // Adicionei a classe 'destaque' para podermos estilizar diferente no CSS
        card.className = 'card-registro destaque'; 
        card.innerHTML = `
            <div class="card-header">
                <span class="tag-categoria" data-tipo="${ultimaDoacao.tipo.toLowerCase()}">${ultimaDoacao.tipo}</span>
                <span class="data-hora">Última atualização: ${dataFormatada}</span>
            </div>
            <div class="card-body">
                <p><strong>Quem realizou:</strong> ${ultimaDoacao.responsavel}</p>
                <p><strong>Destino:</strong> ${ultimaDoacao.destino}</p>
            </div>
        `;
        
        // Inserimos apenas esse card único
        listaCards.appendChild(card);

    } catch (erro) {
        console.error("Erro:", erro);
        listaCards.innerHTML = '<p class="empty-msg">Erro ao carregar dados.</p>';
    }
}

document.addEventListener('DOMContentLoaded', buscarDoacoes);