import { Request, Response } from "express";
import { scaleService } from "../../services/admin/scale.service";

export const scaleController = {
    async findAll(req: Request, res: Response) {
        const data = await scaleService.findAll();
        return res.json({
            success: true,
            data,
            message: "Get list scale success"
        });
    },

    async find(req: Request, res: Response) {
        const { id } = req.params;
        const data = await scaleService.find(+id!);
        return res.json({
            success: true,
            data,
            message: "Get scale success"
        });
    },

    async create(req: Request, res: Response) {
        const data = await scaleService.create(req.body);
        return res.status(201).json({
            success: true,
            data,
            message: "Create scale success"
        });
    },

    async update(req: Request, res: Response) {
        const { id } = req.params;
        const data = await scaleService.update(+id!, req.body);
        return res.json({
            success: true,
            data,
            message: "Update scale success"
        });
    },

    async updateStatus(req: Request, res: Response) {
        const { id } = req.params;
        const data = await scaleService.updateStatus(+id!, req.body.status);
        return res.json({
            success: true,
            data,
            message: "Update status scale success"
        });
    },

    async delete(req: Request, res: Response) {
        const { id } = req.params;
        const data = await scaleService.delete(+id!);
        return res.json({
            success: true,
            data,
            message: "Delete scale success"
        });
    }
}