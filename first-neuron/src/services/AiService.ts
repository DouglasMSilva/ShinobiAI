import pool from '../config/database';
import { IShinobiTrainData } from '../interfaces/INeuron';

// Interfaces para tipagem estrita do banco de dados
interface IDbWeight {
    layer_id: number;
    source_index: number;
    destination_index: number;
    weight: number | string;
}

interface IDbBias {
    layer_id: number;
    destination_index: number;
    bias: number | string;
}

// Definição do formato de uma camada na memória RAM
interface ILayer {
    weights: number[][]; // Matriz: Linha i (Origem), Coluna j (Destino)
    biases: number[];    // Lista de Biases de cada neurônio de destino
}

export class AiService {
    // ATRIBUTOS PRIVADOS
    private neuralLayer: ILayer[] = [];
    private learningRate: number = 0.1; // Taxa de calibração dos pesos e biases

    // Função de Ativação Sigmóide (Espreme o sinal entre 0.0 e 1.0)
    private sigmoid(x: number): number {
        return 1 / (1 + Math.exp(-x));
    }

    /**
     * MICRO: Processa a transição de sinais de uma única parede de neurônios para a outra.
     **/
    private forwardPropagation(currentSignals: number[], currentLayer: ILayer): number[] {
        const newSignals: number[] = [];
        const totalDestinies = currentLayer.biases.length;

        // LOOP J: Varre verticalmente cada neurônio da direita (Destinos)
        for (let j = 0; j < totalDestinies; j++) {
            let ponderedSum: number = 0;

            // LOOP I: Lê os sinais que entraram do andar anterior (Origens)
            for (let i = 0; i < currentSignals.length; i++) {
                const entrySignal: number = currentSignals[i] ?? 0;

                // Proteção de curto-circuito: 100% à prova de undefined
                const connectionWeight: number = (currentLayer.weights[i]! && currentLayer.weights[i]![j]!) || 0;

                // Multiplicação do sinal de entrada pelo peso acumulado
                ponderedSum += entrySignal * connectionWeight;
            }

            // Aplica o Bias individual daquele destino com fallback de segurança e ativa
            ponderedSum += currentLayer.biases[j] || 0;
            const activatedSignal: number = this.sigmoid(ponderedSum);

            // Adiciona o sinal ativado na esteira de saída desta camada
            newSignals.push(activatedSignal);
        }
        return newSignals;
    }

    /** * MACRO: A predição gerencia os dados passando-os por todas as camadas
     * da rede de forma encadeada utilizando substituição pura (=).
     **/
    public predict(ninjutsu: number, taijutsu: number, genjutsu: number): number[] {
        let currentSignals: number[] = [ninjutsu, taijutsu, genjutsu];

        // LOOP L: Passa o bastão de camada em camada pela estrada substituindo os sinais atuais
        for (let l = 0; l < this.neuralLayer.length; l++) {
            const layer = this.neuralLayer[l];
            if (layer) {
                currentSignals = this.forwardPropagation(currentSignals, layer);
            }
        }

        return currentSignals;
    }

    /**
     * TREINO SIMPLIFICADO: Ajusta os pesos da rede com base no acerto ou erro.
     * target = 1 (Se o Shinobi acertou a questão)
     * target = 0 (Se o Shinobi errou a questão)
     */
    public train(ninjutsu: number, taijutsu: number, genjutsu: number, target: number): void {
        
        // PASSO 1: Pegar o chute atual da IA para esse Shinobi
        const chuteDaIa = this.predict(ninjutsu, taijutsu, genjutsu)[0] || 0;

        // PASSO 2: Calcular o tamanho do vacilo (Erro)
        const erro = target - chuteDaIa;

        // Se o erro for insignificante, a IA já domina o padrão, não altera nada
        if (Math.abs(erro) < 0.001) return;

        // PASSO 3: Ajustar os botões de volume (Pesos e Biases) de leve na RAM
        this.neuralLayer.forEach(camada => {
            
            // 1. Ajustando os Biases da camada
            for (let j = 0; j < camada.biases.length; j++) {
                // Novo Bias = Bias Antigo + (Taxa de Aprendizado * Erro)
                camada.biases[j] = (camada.biases[j] || 0) + (this.learningRate * erro);
            }

            // 2. Ajustando os Pesos Matriciais (Linhas i e Colunas j)
            for (let i = 0; i < camada.weights.length; i++) {
                if (camada.weights[i]) {
                    for (let j = 0; j < camada.weights[i]!.length; j++) {
                        // Novo Peso = Peso Antigo + (Taxa * Erro * Fator de Ajuste)
                        camada.weights[i]![j] = (camada.weights[i]![j] || 0) + (this.learningRate * erro * 0.5);
                    }
                }
            }
        });
    }

    /**
     * LOADBRAIN: Busca a estrutura de pesos e biases dinâmica mapeada por camada (layer_id) do MySQL
     */
    public async loadBrain(): Promise<void> {
        try {
            const [weightRows] = await (pool as any).execute(`
                SELECT layer_id, source_index, destination_index, weight
                FROM mlp_weights
                ORDER BY layer_id, source_index, destination_index
            `);

            const [biasRows] = await (pool as any).execute(`
                SELECT layer_id, destination_index, bias
                FROM mlp_biases
                ORDER BY layer_id, destination_index
            `);

            const dbWeights = weightRows as IDbWeight[];
            const dbBiases = biasRows as IDbBias[];

            if (dbWeights.length === 0 || dbBiases.length === 0) {
                throw new Error("Nenhum dado estruturado de MLP encontrado no banco.");
            }

            // --- MECANISMO DE MONTAGEM DA REDE NA RAM ---
            const maxLayerId = Math.max(...dbBiases.map(b => b.layer_id));
            const layers: ILayer[] = [];

            // Inicializa as estruturas vazias para cada camada encontrada
            for (let l = 0; l <= maxLayerId; l++) {
                layers.push({ weights: [], biases: [] });
            }

            // 1. Mapeando os biases nas suas respectivas camadas
            dbBiases.forEach(b => {
                const layer = layers[b.layer_id];
                if (layer) {
                    layer.biases[b.destination_index] = Number(b.bias);
                }
            });

            // 2. Aloca dinamicamente TODAS as camadas vindas do banco de dados, sem travar na 0
            dbWeights.forEach(w => {
                const layer = layers[w.layer_id];
                if (layer) {
                    if (!layer.weights[w.source_index]) {
                        layer.weights[w.source_index] = [];
                    }
                    layer.weights[w.source_index]![w.destination_index]! = Number(w.weight);
                }
            });

            this.neuralLayer = layers;
            console.log(`Estrutura MLP carregada com sucesso do MySQL. Total de camadas: ${this.neuralLayer.length}`);
        } catch (error) {
            console.error(`ERRO CRÍTICO NO LOADBRAIN DA MLP: ${error}`);
        }
    }

    /**
     * SAVEBRAIN: Descarrega as alterações da memória RAM para consolidar as tabelas do MySQL
     */
    public async saveBrain(): Promise<void> {
        try {
            // Limpa os registros antigos para evitar duplicações cartesianas
            await pool.execute(`TRUNCATE TABLE mlp_weights`);
            await pool.execute(`TRUNCATE TABLE mlp_biases`);

            for (let l = 0; l < this.neuralLayer.length; l++) {
                const camada = this.neuralLayer[l]!;

                // Salva Biases da camada l
                for (let j = 0; j < camada.biases.length; j++) {
                    await (pool as any).execute(
                        `INSERT INTO mlp_biases (layer_id, destination_index, bias) VALUES (?, ?, ?)`,
                        [l, j, camada.biases[j]]
                    );
                }

                // Salva Pesos da camada l
                for (let i = 0; i < camada.weights.length; i++) {
                    if (camada.weights[i]) {
                        for (let j = 0; j < camada.weights[i]!.length; j++) {
                            const peso = camada.weights[i]![j];
                            if (peso !== undefined) {
                                await (pool as any).execute(
                                    `INSERT INTO mlp_weights (layer_id, source_index, destination_index, weight) VALUES (?, ?, ?, ?)`,
                                    [l, i, j, peso]
                                );
                            }
                        }
                    }
                }
            }
            console.log("Cérebro sincronizado e persistido com sucesso no banco de dados.");
        } catch (error) {
            console.error(`ERRO CRÍTICO AO SALVAR O CÉREBRO NO MYSQL: ${error}`);
        }
    }
}