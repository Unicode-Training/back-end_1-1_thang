import { NextFunction, Request, Response } from "express";
import { companyService } from "../services/employer/company.service";
import HttpException from "../exceptions/http.exception";

export const companyVerifyMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    const isCompanyVerified = await companyService.isVerified(req.companyId!);
    if (!isCompanyVerified) {
        throw new HttpException("Company is unverified", 403);
    }
    next();
}