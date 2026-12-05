function visor() {
    return document.getElementById('resultado');
}

function insert(num) {
    const campo = visor();
    if (campo.textContent === 'Erro') campo.textContent = '';
    campo.textContent += num;
}

function limpar() {
    visor().textContent = '';
}

function back() {
    const campo = visor();
    campo.textContent = campo.textContent === 'Erro' ? '' : campo.textContent.slice(0, -1);
}

function avaliar(expressao) {
    let i = 0;

    function numero() {
        let sinal = 1;
        while (expressao[i] === '+' || expressao[i] === '-') {
            if (expressao[i++] === '-') sinal *= -1;
        }
        const trecho = expressao.slice(i).match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/i);
        if (!trecho) throw new Error('Número inválido');
        i += trecho[0].length;
        return sinal * Number(trecho[0]);
    }

    function termo() {
        let valor = numero();
        while (expressao[i] === '*' || expressao[i] === '/') {
            const operador = expressao[i++];
            const direita = numero();
            valor = operador === '*' ? valor * direita : valor / direita;
            if (!Number.isFinite(valor)) throw new Error('Resultado inválido');
        }
        return valor;
    }

    let valor = termo();
    while (expressao[i] === '+' || expressao[i] === '-') {
        const operador = expressao[i++];
        const direita = termo();
        valor = operador === '+' ? valor + direita : valor - direita;
    }
    if (i !== expressao.length || !Number.isFinite(valor)) throw new Error('Expressão inválida');
    return valor;
}

function calcular() {
    const campo = visor();
    if (!campo.textContent || campo.textContent === 'Erro') return;
    try {
        campo.textContent = String(avaliar(campo.textContent));
    } catch {
        campo.textContent = 'Erro';
    }
}
