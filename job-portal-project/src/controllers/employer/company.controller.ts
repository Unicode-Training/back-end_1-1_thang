import { Request, Response } from "express";
import { companyService } from "../../services/employer/company.service";

export const companyController = {
    async create(req: Request, res: Response) {
        const user = req.user;
        const data = await companyService.create(req.body, user!.id);
        return res.status(201).json({
            data,
            success: true,
            message: "Create company success"
        })
    },

    async update(req: Request, res: Response) {
        const data = await companyService.update(req.body, req.companyId!);
        return res.json({
            data,
            success: true,
            message: "Update company success"
        })
    },

    async delete(req: Request, res: Response) {
        const data = await companyService.delete(req.companyId!);
        return res.json({
            data,
            success: true,
            message: "Delete company success"
        })
    }
}