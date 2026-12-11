import { Request, Response } from "express";
import { salaryService } from "../../services/public/salary.service";

export const salaryController = {
    async findAll(req: Request, res: Response) {
        const data = await salaryService.findAll();
        return res.json({
            data,
            success: true,
            message: "Get salary list success"
        })
    }
}