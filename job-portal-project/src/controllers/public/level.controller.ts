import { Request, Response } from "express";
import { levelService } from "../../services/public/level.service";

export const levelController = {
    async findAll(req: Request, res: Response) {
        const data = await levelService.findAll();
        return res.json({
            data,
            success: true,
            message: "Get level list success"
        })
    }
}