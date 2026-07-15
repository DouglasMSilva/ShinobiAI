import type { Request, Response } from 'express';
import { IShinobi } from '../models/Shinobi';
import pool from '../config/database';

export class ShinobiController {

    // Método para logar
    async signIn(req: Request, res: Response): Promise<any> {
    try {
        const { email, password } = req.body;

        // Validação simples
        if (!email || !password) {
            return res.status(400).json({
                message: "Os campos de e-mail e senha são obrigatórios."
            });
        }

        // Executa a busca
        const [rows]: any = await (pool as any).execute(
            "SELECT * FROM shinobis WHERE email=? AND password=?",
            [email.trim(), password] // Adicionado .trim() para evitar espaços acidentais no e-mail
        );

        if (rows.length === 0) {
            return res.status(401).json({
                message: "E-mail ou senha incorretos. Acesso negado."
            });
        }

        // CORREÇÃO SEGURA: Usa desestruturação para remover a senha do objeto
        // Isso extrai a propriedade 'password' e agrupa todo o resto em 'shinobiRest'
        const { password: _, ...shinobiRest } = rows[0];

        // Retornar a resposta positiva de login bem-sucedido
        return res.status(200).json({
            message: "Autenticação realizada com sucesso.",
            data: shinobiRest // Envia o objeto limpo, sem passar pelo operador delete
        });

    } catch (error: any) {
        console.error("Erro interno no login:", error); // Adicionado para você ver o erro real no terminal do VS Code
        return res.status(500).json({ 
            message: "Erro interno no servidor.", 
            error: error.message 
        });
    }
}

    // Método para cadastrar o ninja
    async register(req: Request, res: Response): Promise<any> {
        try {
            const { name, email, password, birth_date, village, main_element, level } = req.body;

            // Validação simples
            if (!name || !email || !password || !birth_date || !village || !main_element || !level) {
                return res.status(400).json({ message: "Todos os campos devem ser preenchidos." });
            }

            // Aqui faremos o insert do MYSQL
            const [result] = await (pool as any).execute( `INSERT INTO shinobis (name, email, password, birth_date, village, main_element, level) VALUES (?, ?, ?, ?, ?, ?, ?)`, [name, email, password, birth_date, village, main_element, level]); 
            
            return res.status(201).json({
                message: "Estudante matriculado na Academia Ninja com sucesso.",
                data: { name, email, village, main_element, level }
            });

        } catch (error: any) {
            return res.status(500).json(error);
        }
    }
}