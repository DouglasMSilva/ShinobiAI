type IRedeNeural = {
    weights: number[][];
    biases: number[];
}

// 1. DEFINIÇÃO DOS DADOS CRUS (Sem classes)
const redeNeural: IRedeNeural[] = [
    // CAMADA 0: O vão que conecta as Entradas (3) aos neurônios ocultos [H1, H2, H3]
    {
        weights: [
            [0.5, 0.2, -0.1], 
            [0.1, -0.6, 0.4], 
            [0.8, 0.3, 0.9] 
        ],
        biases: [0.3, -0.1, 0.2], // [Bias do H1, Bias do H2, Bias do H3]
    }, 
    // CAMADA 1: O vão que conecta [H1, H2, H3] às Saídas [S1, S2, S3]
    {
        weights: [ 
            [0.5, 0.2, -0.1],  
            [0.1, -0.6, 0.4],  
            [0.8, 0.3, 0.9] 
        ],
        biases: [0.1, 0.5, -0.3], // [Bias do S1, Bias do S2, Bias do S3]
    }
];

// Função de ativação ajustada com o sinal de (+)
function sigmoide(z: number): number {
    return 1 / (1 + Math.exp(-z));
}

// 2. A FUNÇÃO DE PROCESSAMENTO (O Feedforward Puro)
function processarRede(sinaisEntrada: number[], estruturaRede: IRedeNeural[]): number[] {
    
    // Colocamos as características iniciais (Ninjutsu, Taijutsu, Genjutsu) na mesa
    let sinaisAtuais = sinaisEntrada; 

    // LOOP L: Abre a folha do vão horizontal atual (camadaAtual)
    for (let l = 0; l < estruturaRede.length; l++) {

        const camadaAtual: any = estruturaRede[l]; 
        const totalDestinos = camadaAtual.biases.length; // Quantos neurônios há na direita? (3)

        // Criamos a esteira vazia que vai juntar TODAS as respostas dessa coluna da direita
        let novosSinais: number[] = [];

        // =========================================================================
        // LOOP J: Começa a descer a coluna da direita, neurônio por neurônio
        // =========================================================================
        for (let j = 0; j < totalDestinos; j++) {

            // j = 0 (focado no H1). j = 1 (focado no H2). j = 2 (focado no H3).
            // Para o neurônio 'j' da vez, criamos um balde de pontos zerado:
            let somaPonderada: number = 0;

            // LOOP I: Varre a coluna da esquerda inteira jogando pontos no balde do 'j'
            for (let i = 0; i < sinaisAtuais.length; i++) {
                const sinalDeOrigem: any = sinaisAtuais[i];
                const pesoDeConexao = camadaAtual.weights[i][j]; // 'j' trava a COLUNA da matriz de pesos

                somaPonderada += sinalDeOrigem * pesoDeConexao;
            }

            // =========================================================================
            // A AMARRAÇÃO DO INDICE 'J' (O fechamento da conta)
            // =========================================================================
            // O loop 'i' acabou de coletar tudo. O balde 'somaPonderada' está cheio.
            // Agora o 'j' finaliza o seu trabalho individual usando o seu próprio índice:
            
            // 1. Ele soma o BIAS específico dele: se j=0, usa biases[0], se j=1, usa biases[1]...
            const resultadoComBias = somaPonderada + camadaAtual.biases[j];
            
            // 2. Ele passa esse total pelo filtro da Sigmóide
            const sinalFinalDoNeuronio = sigmoide(resultadoComBias);
            
            // 3. Ele coloca esse resultado final na gaveta 'j' da nossa esteira temporária
            novosSinais[j] = sinalFinalDoNeuronio;

            // O loop 'j' sobe e repete tudo isso para o PRÓXIMO neurônio da direita...
        }

        // =========================================================================
        // FINALIZAÇÃO DO LOOP L (A passagem de bastão horizontal)
        // =========================================================================
        // O loop 'j' terminou! Todos os neurônios da direita (H1, H2, H3) foram calculados.
        // A esteira 'novosSinais' agora está completamente cheia.
        
        // Jogamos a bandeja antiga fora e colocamos a nova esteira no lugar:
        sinaisAtuais = novosSinais;

        // O loop 'l' ganha +1 e dá o passo horizontal para o próximo vão...
    }

    // Fim de todos os vãos! O que sobrou na mesa são as respostas finais.
    return sinaisAtuais;
}

// 3. EXECUTANDO
const entradasBrutas = [1.0, 0.5, 0.2]; 
const resultadoFinal = processarRede(entradasBrutas, redeNeural);

console.log(`Resultado das Saídas Finais: ${resultadoFinal}.`);