import { Request, Response } from "express";
import { companyDocumentService } from "../../services/employer/company-document.service";

export const companyDocumentController = {
    async findAll(req: Request, res: Response) {
        const data = await companyDocumentService.findAll(req.companyId!);
        return res.json({
            data,
            success: true,
            message: "Get company documents success"
        })
    },

    async create(req: Request, res: Response) {

        const data = await companyDocumentService.create(req.body, req.companyId!);
        return res.status(201).json({
            data,
            success: true,
            message: "Create document success"
        });
    },

    async update(req: Request, res: Response) {
        const { id } = req.params;
        const data = await companyDocumentService.update(req.body, +id!, req.companyId!);
        return res.json({
            data,
            success: true,
            message: "Update document success"
        });
    },

    async delete(req: Request, res: Response) {
        const { id } = req.params;
        const data = await companyDocumentService.delete(+id!, req.companyId!);
        return res.json({
            data,
            success: true,
            message: "Delete document success"
        })
    }
}