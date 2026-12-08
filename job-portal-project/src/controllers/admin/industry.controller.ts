import { Request, Response } from "express";
import { industryService } from "../../services/admin/industry.service";

export const industryController = {
    async findAll(req: Request, res: Response) {
        const data = await industryService.findAll();
        return res.json({
            success: true,
            data,
            message: "Get list industry success"
        });
    },

    async find(req: Request, res: Response) {
        const { id } = req.params;
        const data = await industryService.find(+id!);
        return res.json({
            success: true,
            data,
            message: "Get industry success"
        });
    },

    async create(req: Request, res: Response) {
        const data = await industryService.create(req.body);
        return res.status(201).json({
            success: true,
            data,
            message: "Create industry success"
        });
    },

    async update(req: Request, res: Response) {
        const { id } = req.params;
        const data = await industryService.update(+id!, req.body);
        return res.json({
            success: true,
            data,
            message: "Update industry success"
        });
    },

    async updateStatus(req: Request, res: Response) {
        const { id } = req.params;
        const data = await industryService.updateStatus(+id!, req.body.status);
        return res.json({
            success: true,
            data,
            message: "Update status industry success"
        });
    },

    async delete(req: Request, res: Response) {
        const { id } = req.params;
        const data = await industryService.delete(+id!);
        return res.json({
            success: true,
            data,
            message: "Delete industry success"
        });
    }
}