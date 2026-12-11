import { Request, Response } from "express";
import { companyService } from "../../services/public/company.service";
import { PublicCompanyQuery } from "../../types/company.type";

export const companyController = {
    async findAll(req: Request, res: Response) {
        const [data, total] = await companyService.findAll(req.query as unknown as PublicCompanyQuery);
        return res.json({
            data,
            success: true,
            message: "Get company list success",
            meta: {
                total,
                currentPage: req.query.page ? +req.query.page : 1
            }
        })
    }
}