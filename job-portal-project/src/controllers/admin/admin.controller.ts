import { Request, Response } from "express";
import { adminService } from "../../services/admin/admin.service";
import { AdminQuery } from "../../types/admin.type";

export const adminController = {
    async findAll(req: Request, res: Response) {
        const [data, count] = await adminService.findAll(req.query as unknown as AdminQuery);
        return res.json({
            success: true,
            data,
            message: "Get list admin success",
            meta: {
                total: count,
                currentPage: req.query.page ? +req.query.page : 1
            }
        });
    },

    async find(req: Request, res: Response) {
        const { id } = req.params;
        const data = await adminService.find(+id!);
        return res.json({
            success: true,
            data,
            message: "Get admin success"
        });
    },

    async create(req: Request, res: Response) {
        const data = await adminService.create(req.body);
        return res.status(201).json({
            success: true,
            data,
            message: "Create admin success"
        });
    },

    async update(req: Request, res: Response) {
        const { id } = req.params;
        const data = await adminService.update(+id!, req.body);
        return res.json({
            success: true,
            data,
            message: "Update admin success"
        });
    },

    async updateStatus(req: Request, res: Response) {
        const { id } = req.params;
        const data = await adminService.updateStatus(+id!, req.body.status);
        return res.json({
            success: true,
            data,
            message: "Update status admin success"
        });
    },

    async delete(req: Request, res: Response) {
        const { id } = req.params;
        const data = await adminService.delete(+id!);
        return res.json({
            success: true,
            data,
            message: "Delete admin success"
        });
    }
}