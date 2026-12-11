import { Request, Response } from "express";
import { expService } from "../../services/public/exp.service";

export const expController = {
    async findAll(req: Request, res: Response) {
        const data = await expService.findAll();
        return res.json({
            data,
            success: true,
            message: 'Get list exp success'
        })
    }
}