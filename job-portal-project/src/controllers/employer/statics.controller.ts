import { Request, Response } from "express";
import { staticsService } from "../../services/employer/statics.service";

export const staticsController = {
    async countAll(req: Request, res: Response) {

        const data = await staticsService.countAll(req.companyId!);
        return res.json({
            data,
            success: true,
            message: "Get stats success"
        })
    }
}