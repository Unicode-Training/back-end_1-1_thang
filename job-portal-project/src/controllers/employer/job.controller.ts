import { Request, Response } from "express";
import { jobService } from "../../services/employer/job.service";
import { JobQuery } from "../../types/job.type";

export const jobController = {
    async findAll(req: Request, res: Response) {
        const [data, total] = await jobService.findAll(+req.companyId!, req.query as unknown as JobQuery);
        return res.json({
            data,
            success: true,
            message: 'Get jobs success',
            meta: {
                total,
                currentPage: req.query.page ? +req.query.page : 1
            }
        })
    },

    async find(req: Request, res: Response) {
        const { id } = req.params;
        const data = await jobService.find(+id!, +req.companyId!);
        return res.json({
            data,
            success: true,
            message: "Get job success"
        })
    },

    async create(req: Request, res: Response) {
        const companyId = req.companyId;
        const data = await jobService.create(req.body, companyId!);
        return res.status(201).json({
            data,
            success: true,
            message: "Create job success"
        })
    },

    async update(req: Request, res: Response) {
        const { id } = req.params;

        const data = await jobService.update(req.body, +id!, req.companyId!);

        return res.json({
            data,
            success: true,
            message: "Update job success"
        })
    },

    async delete(req: Request, res: Response) {
        const { id } = req.params;
        const data = await jobService.delete(+id!, req.companyId!);
        return res.json({
            data,
            success: true,
            message: "Delete job success"
        })

    }
}