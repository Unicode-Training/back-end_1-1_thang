import { Request, Response } from "express";
import { jobService } from "../../services/admin/job.service";
import { JobAdminQuery } from "../../types/job.type";

export const jobController = {
    async findAll(req: Request, res: Response) {
        const [data, count] = await jobService.findAll(req.query as unknown as JobAdminQuery);
        return res.json({
            data,
            meta: {
                total: count,
                currentPage: req.query.page ? +req.query.page : 1
            },
            success: true,
            message: "Get job success"
        })
    },

    async find(req: Request, res: Response) {
        const { id } = req.params;
        const data = await jobService.find(+id!);
        return res.json({
            data,
            success: true,
            message: "Get job success"
        })
    },

    async updateStatus(req: Request, res: Response) {
        const { id } = req.params;
        const data = await jobService.updateStatus(+id!, req.body);
        return res.json({
            data,
            success: true,
            message: 'Update status success'
        })
    },

    async updateManyStatus(req: Request, res: Response) {
        const data = await jobService.updateStatusMany(req.body);
        return res.json({
            data,
            success: true,
            message: "Update many status success"
        })
    }
}