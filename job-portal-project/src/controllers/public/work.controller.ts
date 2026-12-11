import { Request, Response } from "express";
import { workService } from "../../services/public/work.service";

export const workController = {
    async findAll(req: Request, res: Response) {
        const data = await workService.findAll();
        return res.json({
            data,
            success: true,
            message: "Get work list success"
        })
    }
}