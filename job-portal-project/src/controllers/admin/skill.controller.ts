import { Request, Response } from "express";
import { skillService } from "../../services/admin/skill.service";

export const skillController = {
    async findAll(req: Request, res: Response) {
        const data = await skillService.findAll();
        return res.json({
            success: true,
            data,
            message: "Get list skill success"
        });
    },

    async find(req: Request, res: Response) {
        const { id } = req.params;
        const data = await skillService.find(+id!);
        return res.json({
            success: true,
            data,
            message: "Get skill success"
        });
    },

    async create(req: Request, res: Response) {
        const data = await skillService.create(req.body);
        return res.status(201).json({
            success: true,
            data,
            message: "Create skill success"
        });
    },

    async update(req: Request, res: Response) {
        const { id } = req.params;
        const data = await skillService.update(+id!, req.body);
        return res.json({
            success: true,
            data,
            message: "Update skill success"
        });
    },

    async updateStatus(req: Request, res: Response) {
        const { id } = req.params;
        const data = await skillService.updateStatus(+id!, req.body.status);
        return res.json({
            success: true,
            data,
            message: "Update status skill success"
        });
    },

    async delete(req: Request, res: Response) {
        const { id } = req.params;
        const data = await skillService.delete(+id!);
        return res.json({
            success: true,
            data,
            message: "Delete skill success"
        });
    }
}