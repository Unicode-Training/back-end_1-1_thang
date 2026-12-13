import { Request, Response } from "express";
import { interestService } from "../../services/public/interest.service";

export const interestController = {
    async findAll(req: Request, res: Response) {
        const data = await interestService.findAll();
        return res.json({
            data,
            success: true,
            message: 'Get interest list success'
        })
    }
}