document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('quiz-form');
    const resultadoDiv = document.getElementById('quiz-resultado');

    const nomesAreas = {
        web: 'Desenvolvimento Web',
        software: 'Engenharia de Software',
        dados: 'Ciência de Dados',
        engenhariaDados: 'Bancos de Dados e Engenharia de Dados',
        redes: 'Redes de Computadores e Sistemas Distribuídos',
        seguranca: 'Segurança da Informação',
        suporte: 'Suporte e Infraestrutura de TI',
        ia: 'Inteligência Artificial e Aprendizado de Máquina',
        ux: 'Interação Humano-Computador e UX',
        grafica: 'Computação Gráfica e Processamento de Imagens',
        pesquisa: 'Pesquisa Científica em Computação'
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const contagem = {};
        const selecionados = form.querySelectorAll('input[type="radio"]:checked');

        selecionados.forEach(radio => {
            const areas = radio.value.split(',');
            areas.forEach(area => {
                contagem[area] = (contagem[area] || 0) + 1;
            });
        });

        const ordenadas = Object.keys(contagem).sort((a, b) => contagem[b] - contagem[a]);

        const top3 = ordenadas.slice(0, 3);

        let htmlResultado = '<h3>Áreas sugeridas para você explorar:</h3><ul>';
        top3.forEach(area => {
            htmlResultado += `<li><strong>${nomesAreas[area]}</strong></li>`;
        });
        htmlResultado += '</ul>';
        htmlResultado += '<div style="margin-top: 20px;"><a href="areas.html" class="botao">Explore as áreas!</a></div>';

        resultadoDiv.innerHTML = htmlResultado;
        resultadoDiv.hidden = false;
        resultadoDiv.scrollIntoView({ behavior: 'smooth' });
    });

    form.addEventListener('reset', () => {
        resultadoDiv.hidden = true;
        resultadoDiv.innerHTML = '';
    });
});