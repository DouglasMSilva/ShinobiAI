import { Router } from "express";
import { ShinobiController } from "../controllers/ShinobiController";
import type { Request, Response } from "express";

const router = Router();

const shinobiController = new ShinobiController();

router.post("/register", (req: Request, res: Response) => {
    shinobiController.register(req, res);
});
router.post("/signin", (req: Request, res: Response) => {
    shinobiController.signIn(req, res);
});

export default router;