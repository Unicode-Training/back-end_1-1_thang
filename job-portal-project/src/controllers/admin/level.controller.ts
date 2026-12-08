import { Request, Response } from "express";
import { levelService } from "../../services/admin/level.service";

export const levelController = {
    async findAll(req: Request, res: Response) {
        const data = await levelService.findAll();
        return res.json({
            success: true,
            data,
            message: "Get list level success"
        });
    },

    async find(req: Request, res: Response) {
        const { id } = req.params;
        const data = await levelService.find(+id!);
        return res.json({
            success: true,
            data,
            message: "Get level success"
        });
    },

    async create(req: Request, res: Response) {
        const data = await levelService.create(req.body);
        return res.status(201).json({
            success: true,
            data,
            message: "Create level success"
        });
    },

    async update(req: Request, res: Response) {
        const { id } = req.params;
        const data = await levelService.update(+id!, req.body);
        return res.json({
            success: true,
            data,
            message: "Update level success"
        });
    },

    async updateStatus(req: Request, res: Response) {
        const { id } = req.params;
        const data = await levelService.updateStatus(+id!, req.body.status);
        return res.json({
            success: true,
            data,
            message: "Update status level success"
        });
    },

    async delete(req: Request, res: Response) {
        const { id } = req.params;
        const data = await levelService.delete(+id!);
        return res.json({
            success: true,
            data,
            message: "Delete level success"
        });
    }
}