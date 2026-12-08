import { Request, Response } from "express";
import { companyService } from "../../services/admin/company.service";
import { AdminCompanyQuery } from "../../types/company.type";

export const companyController = {
    async findAll(req: Request, res: Response) {
        const [data, count] = await companyService.findAll(req.query as unknown as AdminCompanyQuery);
        return res.json({
            data,
            success: true,
            message: "Get company list success",
            meta: {
                total: count,
                currentPage: req.query.page ? +req.query.page : 1
            }
        })
    },

    async find(req: Request, res: Response) {
        const { id } = req.params;
        const data = await companyService.find(+id!);
        return res.json({
            data,
            success: true,
            message: "Get company success",
        })
    },

    async approve(req: Request, res: Response) {
        const { id } = req.params;
        const data = await companyService.approve(+id!);
        return res.json({
            data,
            success: true,
            message: "Approve company success",
        })
    },

    async rejected(req: Request, res: Response) {
        const { id } = req.params;
        const { reasonRejected } = req.body;
        const data = await companyService.rejected(+id!, reasonRejected);
        return res.json({
            data,
            success: true,
            message: "Rejected company success",
        })
    },

    async block(req: Request, res: Response) {
        const { id } = req.params;
        const { reasonBlocked } = req.body;
        const data = await companyService.block(+id!, reasonBlocked);
        return res.json({
            data,
            success: true,
            message: "Blocked company success",
        })
    },

    async unblock(req: Request, res: Response) {
        const { id } = req.params;
        const data = await companyService.unblock(+id!);
        return res.json({
            data,
            success: true,
            message: "Unblocked company success",
        })
    },

}