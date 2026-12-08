import { Request, Response } from "express";
import { reportService } from "../../services/admin/report.service";

export const reportController = {
    async statsCounter(req: Request, res: Response) {
        const data = await reportService.statsCounter();
        return res.json({
            data,
            success: true,
            message: "Get stats counter success"
        })
    }
}