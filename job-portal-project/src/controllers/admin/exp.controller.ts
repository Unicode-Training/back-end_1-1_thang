import { Request, Response } from "express";
import { expService } from "../../services/admin/exp.service";

export const expController = {
    async findAll(req: Request, res: Response) {
        const data = await expService.findAll();
        return res.json({
            success: true,
            data,
            message: "Get list exp success"
        });
    },

    async find(req: Request, res: Response) {
        const { id } = req.params;
        const data = await expService.find(+id!);
        return res.json({
            success: true,
            data,
            message: "Get exp success"
        });
    },

    async create(req: Request, res: Response) {
        const data = await expService.create(req.body);
        return res.status(201).json({
            success: true,
            data,
            message: "Create exp success"
        });
    },

    async update(req: Request, res: Response) {
        const { id } = req.params;
        const data = await expService.update(+id!, req.body);
        return res.json({
            success: true,
            data,
            message: "Update exp success"
        });
    },

    async updateStatus(req: Request, res: Response) {
        const { id } = req.params;
        const data = await expService.updateStatus(+id!, req.body.status);
        return res.json({
            success: true,
            data,
            message: "Update status exp success"
        });
    },

    async delete(req: Request, res: Response) {
        const { id } = req.params;
        const data = await expService.delete(+id!);
        return res.json({
            success: true,
            data,
            message: "Delete exp success"
        });
    }
}