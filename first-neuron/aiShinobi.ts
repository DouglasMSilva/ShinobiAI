// 0. DEFINIÇÃO DE INTERFACE (A Solução definitiva para o TS parar de reclamar)
interface ITrainingData {
    x: [number, number, number]; // Uma tupla exata de 3 números
    reality: number;
}



// 1. DADOS DE TREINAMENTO (A BASE DE CONHECIMENTO)

// Uma lista com vários ninjas e o "gabarito" (reality) do Hokage para cada um
const trainingBase: ITrainingData[] = [
    { x: [10, 5, 2], reality: 1 },  // Ninja forte em Ninjutsu, acima do mínimo em Taijutsu e mínimo em Genjutsu -> Passa
    { x: [2, 3, 1], reality: 0 }, // Ninja muito fraco -> Reprova
    { x: [8, 8, 8], reality: 1 }, // Ninja equilibrado -> Passa
    { x: [1, 2, 8] ,reality: 0 }, // Só tem Genjutsu, mas pontos baixos no resto -> Reprova
];

// 2. PARÂMETROS INICIASI DO NEURÔNIO (PALPITES INICIAIS)

let w: [number, number, number] = [6, 4, 2]; // Pesos iniciais aleatórios
let b: number = -80; // Bias inicial (linha de corte)
const learningRate: number = 0.1; // Taxa de Aprendizado (Doses homeopáticas)

// 3. O LOOP DO TREINAMENTO (A MÁGICA DA IA)

// REFORÇO: O primeiro 'for' dita as ÉPOCAS. A IA vai repetir o livro de treino até 1000 vezes se precisar
for (let e = 0; e <= 1000; e++) {
    let epochErrors: number = 0; // Reseta o contador de erros a cada nova época

    // NOVO: Substituído o 'forEach' por um loop 'for' tradicional baseado no tamanho da nossa base.
    for (let i = 0; i < trainingBase.length; i++) {
        const ninja: any = trainingBase[i]; // Pega o ninja atual da iteração


        // SEGURO: Se o ninja não existir, para o loop interno ou pula.
        if (!ninja) break;

        // PASSO 1: O Palpite (Forward Pass)
        // Calcula o potencial bruto multiplicando as notas atuais pelos pesos guardados na memória 'w'
        const sumPoints: number = (ninja.x[0] * w[0]) + (ninja.x[1] * w[1]) * (ninja.x[2] * w[2]);
        const z: number = sumPoints + b;
        const expectation: number = z >= 0 ? 1 : 0; // O Palpite do Neurônio (1 para aprovado, 0 para reprovado)


        // PASSO 2: O Puxão de Orelha (Loss / Cálculo do Erro)
        // Compara a realidade rígida do Hokage com o palpite gerado pela IA
        const error: number = ninja.reality - expectation;

        // PASSOS 3 e 4: Descobrindo os Culpados e Ajustando os Pesos (Otimização)
        if (error !== 0) {
            epochErrors++; // Registra que a IA cometeu uma falha nesta época/iteração

            // Correção homeopática dos pesos baseada no erro cometido e na força da entrada
            w[0] = w[0] + (learningRate * error * ninja.x[0]);
            w[1] = w[1] + (learningRate * error * ninja.x[1]);
            w[2] = w[2] + (learningRate * error * ninja.x[2]);
            
            // Correção e ajuste do viés interno (Bias)
            b = b + (learningRate * error);
        }
    }

    // CRITÉRIO DE PARADA: Se o loop interno rodou por TODOS os ninjas e 'epochErrors' continuou 0
    // ISTO É, sem erros na época em questão
    if (epochErrors === 0) {
        console.log(`O neurônio convergiu (aprendeu tudo) na época ${e}!`);
        
        console.log(`Pesos Finais Treinados: [${w.map(n => n.toFixed(2))}]`);
        // NOVO: Substituído o '.map' por um print direto formatando cada peso manualmente
        console.log(`Pesos Finais Calibrados: [w0: ${w[0].toFixed(2)}, w1: ${w[1].toFixed(2)}, w2: ${w[2].toFixed(2)}]`);
        console.log(`Bias Final Calibrado: ${b.toFixed(2)}`);
        break; // Rompe o loop das 1000 épocas
    }
    
}


