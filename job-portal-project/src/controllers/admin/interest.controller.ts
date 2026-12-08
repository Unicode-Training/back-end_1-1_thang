import { Request, Response } from "express";
import { interestService } from "../../services/admin/interest.service";

export const interestController = {
    async findAll(req: Request, res: Response) {
        const data = await interestService.findAll();
        return res.json({
            success: true,
            data,
            message: "Get list interest success"
        });
    },

    async find(req: Request, res: Response) {
        const { id } = req.params;
        const data = await interestService.find(+id!);
        return res.json({
            success: true,
            data,
            message: "Get interest success"
        });
    },

    async create(req: Request, res: Response) {
        const data = await interestService.create(req.body);
        return res.status(201).json({
            success: true,
            data,
            message: "Create interest success"
        });
    },

    async update(req: Request, res: Response) {
        const { id } = req.params;
        const data = await interestService.update(+id!, req.body);
        return res.json({
            success: true,
            data,
            message: "Update interest success"
        });
    },

    async updateStatus(req: Request, res: Response) {
        const { id } = req.params;
        const data = await interestService.updateStatus(+id!, req.body.status);
        return res.json({
            success: true,
            data,
            message: "Update status interest success"
        });
    },

    async delete(req: Request, res: Response) {
        const { id } = req.params;
        const data = await interestService.delete(+id!);
        return res.json({
            success: true,
            data,
            message: "Delete interest success"
        });
    }
}