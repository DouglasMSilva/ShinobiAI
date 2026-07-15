// Relembrando o tipo que define a estrutura de cada camada
type NeuralLayer = {
    weights: number[][];
    biases: number[];
};

class DeepShinobiNetwork {
    private layers: NeuralLayer[] = [];

    constructor() {
        // ... (Aquelas mesmas 4 camadas que inicializamos no passo anterior)
        this.layers.push({
            weights: [[0.5, 0.2, -0.1], [0.1, -0.6, 0.4], [0.8, 0.3, 0.9]],
            biases: [0,1, -0.2, 0.3]
        });
        this.layers.push({
            weights: [[0.5, 0.2, -0.1], [0.1, -0.6, 0.4], [0.8, 0.3, 0.9]],
             biases: [0.1, -0.2, 0.3]
        });
        this.layers.push({
            weights: [[0.6, 0.1, 0.2], [-0.3, 0.5, 0.1], [0.2, 0.4, 0.7]],
            biases: [0.0, 0.1, -0.1]
        });
        this.layers.push({
            weights: [[0.9, 0.2, 0.1], [0.1, 0.8, 0.3], [0.4, 0.2, 0.9]],
            biases: [0.2, -0.3, 0.1]
        });
    }

    private sigmoid(x: number): number {
        return 1 / (1 + Math.exp(-x));
    }

    // --- PARTE 2: O FLUXO DINÂMICO DE CAMADA EM CAMADA
    public feedForward(inputSignals: number[]): number[] {
        // O sinal começa recebendo os atributos brutos do Ninja
        let currentSignals = [ ...inputSignals];

        // Varre cada uma das camadas da nossa rede sequencialmente
        //l escolhe a camada (o vão horizontal)
        for (let l = 0; l < this.layers.length; l++) {
            const layer = this.layers[l];

            // Descobre quantos neurônios de destino existem nesta camada atual
            const numOutputs: any = layer?.biases.length;
            const nextSignals: number[] = new Array(numOutputs).fill(0);
            
            // Determina se vamos aplicar a Sigmóide (Camadas Ocultas)
            const isOutputLayer = (l === this.layers.length - 1);

            // j foca no destino (coluna vertical da direita no desenho)
            // LOOP J: Foca em calcular o valor do neurônio de destino por vez
            for (let j = 0; j < numOutputs; j++) {
                let sumPoints = 0;

                // i varre a origem (coluna vertical da esquerda no desenho)
                // LOOP I: Coleta os sinais de todos os neurônios da camada anterior
                for (let i = 0; i < currentSignals.length; i++) {
                    sumPoints += currentSignals[i]! * layer?.weights[i]![j]!;
                }

                // Soma o Bias do neurônio correspondente
                const z = sumPoints + layer?.biases[j]!;

                // Aplica a função de ativação correta dependendo de onde estamos
                if (isOutputLayer) {
                    nextSignals[j] = z; // Saída de regressão linear
                } else {
                    nextSignals[j] = this.sigmoid(z); // Camada oculta: passa pela Sigmóide
                }
            }

            // O sinal gerado agora vira a entrada para a PRÓXIMA camada do loop 
            currentSignals = nextSignals;
        }

        // Retorna o array final contendo as 3 predições [O_Nin, O_Tai, O_Gen]
        return currentSignals;
    }
}

// --- TESTANDO O FLUXO INTEIRO ---
const network = new DeepShinobiNetwork();
const ninjaAttributes = [8, 7, 4]; // Exemplo de entrada
const finalPrediction = network.feedForward(ninjaAttributes);

console.log(`Predições finais da rede: ${[finalPrediction.map(n => n.toFixed(4))]}.`);