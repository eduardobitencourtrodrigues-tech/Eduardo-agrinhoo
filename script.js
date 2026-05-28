/**
 * Calcula o nível de sustentabilidade com base nas escolhas do usuário
 * e atualiza a interface com o feedback visual apropriado.
 */
function calcularSustentabilidade() {
    // 1. Captura dos elementos do formulário (seleção do usuário)
    const energiaElement = document.getElementById('energia');
    const aguaElement = document.getElementById('agua');
    const defensivosElement = document.getElementById('defensivos');
    const divResultado = document.getElementById('resultado');

    // Validação de segurança caso os elementos não existam na página
    if (!energiaElement || !aguaElement || !defensivosElement || !divResultado) {
        console.error("Erro: Um ou mais elementos do formulário não foram encontrados.");
        return;
    }

    const energia = energiaElement.value;
    const agua = aguaElement.value;
    const defensivos = defensivosElement.value;
    
    // 2. Sistema de Pontuação
    let pontuacao = 0;

    // Lógica para a Fonte de Energia
    switch (energia) {
        case 'solar':   pontuacao += 3; break;
        case 'rede':    pontuacao += 2; break;
        case 'diesel':  pontuacao += 0; break;
    }

    // Lógica para a Técnica de Irrigação
    switch (agua) {
        case 'gotejamento': pontuacao += 3; break;
        case 'aspersao':    pontuacao += 2; break;
        case 'manual':      pontuacao += 1; break;
    }

    // Lógica para o Uso de Defensivos
    switch (defensivos) {
        case 'organico': pontuacao += 3; break;
        case 'misto':    pontuacao += 2; break;
        case 'quimico':  pontuacao += 0; break;
    }

    // 3. Definição do Feedback Baseado na Pontuação Total
    let mensagem = "";
    let corFundo = "";
    let corTexto = "";

    if (pontuacao >= 8) {
        // Nível Alto (Sustentável)
        mensagem = "🌱 **Excelente!** Suas práticas são altamente sustentáveis. Você está protegendo o solo e economizando recursos preciosos. Continue liderando pelo exemplo!";
        corFundo = "#e8f5e9"; // Verde bem claro
        corTexto = "#1b5e20"; // Verde escuro
    } else if (pontuacao >= 5) {
        // Nível Médio (Moderado)
        mensagem = "🌾 **Bom caminho!** Você já adota práticas conscientes, mas ainda há espaço para melhorias em eficiência energética ou gestão de recursos.";
        corFundo = "#fff3e0"; // Laranja/Amarelo claro
        corTexto = "#e65100"; // Laranja escuro
    } else {
        // Nível Baixo (Crítico)
        mensagem = "⚠️ **Alerta de Impacto!** Seu manejo atual consome muitos recursos e gera alta pegada de carbono. Considere migrar para tecnologias limpas e defensivos biológicos.";
        corFundo = "#ffebee"; // Vermelho claro
        corTexto = "#b71c1c"; // Vermelho escuro
    }

    // 4. Atualização Dinâmica do HTML e CSS via DOM
    divResultado.innerHTML = mensagem;
    divResultado.style.backgroundColor = corFundo;
    divResultado.style.color = corTexto;
    divResultado.style.border = `1px solid ${corTexto}`;
    
    // Torna a caixinha invisível visível na tela
    divResultado.style.display = 'block';
}