import { AiService } from "./services/AiService";
import pool from "./config/database";
import { IShinobiTrainData } from "./interfaces/INeuron";

async function run() {
    try {
        console.log("=== INITIALIZING PERCEPTRON TRAINING TEST ===");

        // Instância do neurônio na memória
        const ai = new AiService();

        // Dispara a busca no MySQL para carregar os pesos iniciais
        await ai.loadBrain();

        // LINHAS DE AUDITORIA: Vamos ver o que veio do banco de verdade antes do treino
        console.log("\nESTADO ATUAL DOS PESOS NA RAM (PRÉ-TREINO):");
        console.log(ai);
        console.log("----------------------------------------\n");

        // Cria-se o Dataset (Livro de Estudos) baseado na interface tipada
        // reality: 1 = Aprovado, 0 = Reprovado.
        const trainingDataset1: IShinobiTrainData[] = [
            { ninjutsu: 9, taijutsu: 8, genjutsu: 7, reality: 1 }, // Elite (Deve aprovar)
            { ninjutsu: 1, taijutsu: 2, genjutsu: 1, reality: 0 }, // Muito fraco (Deve reprovar)
            { ninjutsu: 8, taijutsu: 9, genjutsu: 6, reality: 1 }, // Monstro no Taijutsu (Deve aprovar)
            { ninjutsu: 2, taijutsu: 1, genjutsu: 3, reality: 0 }  // Fraco (Deve reprovar)
        ];

        const trainingDataset2: IShinobiTrainData[] = [
            // O NOVO CONTEXTO: Notas baixas, mas com critérios de aprovação diferentes
            { ninjutsu: 3, taijutsu: 4, genjutsu: 2, reality: 1 }, // Pelo critério antigo seria reprovado, mas a realidade exige aprovação (1)
            { ninjutsu: 1, taijutsu: 1, genjutsu: 1, reality: 0 }, // Muito fraco, deve rodar (0)
            { ninjutsu: 4, taijutsu: 3, genjutsu: 3, reality: 1 }, // Mediano/baixo que precisa passar (1)
            { ninjutsu: 2, taijutsu: 1, genjutsu: 2, reality: 0 }  // Fraco, deve rodar (0)
        ];

        // Rodamos o treinamento passando o dataset e o limite máximo de épocas
        // Definimos um teto de 50 épocas para ele tentar atingir a perfeição
        await ai.train(trainingDataset2, 50);

        console.log("\n=== PÓS-TREINO: ESTADO DOS PESOS NA RAM ===");
        console.log(ai);
        console.log("----------------------------------------");

        console.log("\nTESTANDO PREDIÇÃO COM OS PESOS ATUALIZADOS:");
        // Executa a predição para avaliar o comportamento do neurônio com pesos novos
        const prediction = ai.predict(9, 8, 3);

        prediction === 1 
            ? console.log("Resultado: Estudante aprovado. Parabéns! Você agora é um Genin.")
            : console.log("Resultado: Estudante reprovado.");

        console.log("\nTest finished!");
    } catch (error) {
        console.error("Error during test execution:", error);
    } finally {
        await pool.end();
        console.log("Database connection closed.");
    }
}

run();