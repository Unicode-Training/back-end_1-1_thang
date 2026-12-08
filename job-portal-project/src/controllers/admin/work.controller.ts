import { Request, Response } from "express";
import { workService } from "../../services/admin/work.service";

export const workController = {
    async findAll(req: Request, res: Response) {
        const data = await workService.findAll();
        return res.json({
            success: true,
            data,
            message: "Get list work success"
        });
    },

    async find(req: Request, res: Response) {
        const { id } = req.params;
        const data = await workService.find(+id!);
        return res.json({
            success: true,
            data,
            message: "Get work success"
        });
    },

    async create(req: Request, res: Response) {
        const data = await workService.create(req.body);
        return res.status(201).json({
            success: true,
            data,
            message: "Create work success"
        });
    },

    async update(req: Request, res: Response) {
        const { id } = req.params;
        const data = await workService.update(+id!, req.body);
        return res.json({
            success: true,
            data,
            message: "Update work success"
        });
    },

    async updateStatus(req: Request, res: Response) {
        const { id } = req.params;
        const data = await workService.updateStatus(+id!, req.body.status);
        return res.json({
            success: true,
            data,
            message: "Update status work success"
        });
    },

    async delete(req: Request, res: Response) {
        const { id } = req.params;
        const data = await workService.delete(+id!);
        return res.json({
            success: true,
            data,
            message: "Delete work success"
        });
    }
}