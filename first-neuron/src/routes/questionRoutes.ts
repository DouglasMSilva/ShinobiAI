import { Router } from "express";
import type { Request, Response } from "express";
import { QuestionController } from "../controllers/QuestionController";

const router = Router();

const questionController = new QuestionController();

router.get("/", (req: Request, res: Response) => {
   questionController.getQuestions(req, res);
});
router.post("/train_ai", (req: Request, res: Response) => {
    questionController.trainAi(req, res);
});

export default router;