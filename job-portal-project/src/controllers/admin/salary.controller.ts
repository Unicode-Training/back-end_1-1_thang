import { Request, Response } from "express";
import { salaryService } from "../../services/admin/salary.service";

export const salaryController = {
    async findAll(req: Request, res: Response) {
        const data = await salaryService.findAll();
        return res.json({
            success: true,
            data,
            message: "Get list salary success"
        });
    },

    async find(req: Request, res: Response) {
        const { id } = req.params;
        const data = await salaryService.find(+id!);
        return res.json({
            success: true,
            data,
            message: "Get salary success"
        });
    },

    async create(req: Request, res: Response) {
        const data = await salaryService.create(req.body);
        return res.status(201).json({
            success: true,
            data,
            message: "Create salary success"
        });
    },

    async update(req: Request, res: Response) {
        const { id } = req.params;
        const data = await salaryService.update(+id!, req.body);
        return res.json({
            success: true,
            data,
            message: "Update salary success"
        });
    },

    async updateStatus(req: Request, res: Response) {
        const { id } = req.params;
        const data = await salaryService.updateStatus(+id!, req.body.status);
        return res.json({
            success: true,
            data,
            message: "Update status salary success"
        });
    },

    async delete(req: Request, res: Response) {
        const { id } = req.params;
        const data = await salaryService.delete(+id!);
        return res.json({
            success: true,
            data,
            message: "Delete salary success"
        });
    }
}