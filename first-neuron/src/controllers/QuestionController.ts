import type { Request, Response } from "express";
import pool from "../config/database";
import { AiService } from "../services/AiService";

export class QuestionController {

    private aiService: AiService;
    
    constructor() {
        this.aiService = new AiService();
    }

    async getQuestions(req: Request, res: Response) {
        // O front vai passar o tipo na query string: ?type=ninjutsu
        const { type } = req.query;

        try {
            const [rows] = await (pool as any).execute(
                'SELECT id, type_question, question, option_a, option_b, option_c, option_d, correct_option FROM quiz_questions WHERE type_question=?', [type]
            );
            return res.status(200).json(rows);
        } catch (error) {
        console.error("Erro ao buscar questões do quiz: ", error);
        return res.status(500).json({ error: 'Erro interno do servidor.' }); 
        }
    }

    async trainAi(req: Request, res: Response) {
        // Captura o JSON enviado pelo fetch do método 'finishQuiz'
        const { ninjutsu, taijutsu, genjutsu, target } = req.body;

        try {
            // Executa o algoritmo de treinamento passando a linha de entrada
            // (Ajuste os parâmetros se o seu aiService.train pedir de outra forma)
            await this.aiService.train(ninjutsu, taijutsu, genjutsu, target);
            return res.status(200).json({ message: "Treinamento da IA executado com sucesso." });
        } catch (error) {
            console.error("Erro no processamento do treino da IA:", error);
            return res.status(500).json({ error: "Erro interno no servidor." });
        }
    }
}