import { Request, Response } from "express";
import { scaleService } from "../../services/employer/scale.service";

export const scaleController = {
    async findAll(req: Request, res: Response) {
        const data = await scaleService.findAll();
        return res.json({
            data,
            success: true,
            message: "Get scale list success"
        })
    }
}