import { Request, Response } from "express";
import { loggingService } from "../../services/logging.service";
import { LoggingQuery } from "../../types/logging.type";

export const loggingController = {
    async findAll(req: Request, res: Response) {
        const [data, count] = await loggingService.findAll(req.query as unknown as LoggingQuery);
        return res.json({
            data,
            success: true,
            message: "Get logging success",
            meta: {
                total: count,
                currentPage: req.query.page ? +req.query.page : 1
            }
        })
    }
}