import { Request, Response } from "express";
import { ProvinceQuery } from "../types/province.type";
import { provinceService } from "../services/province.service";

export const provinceController = {
    async findAllProvince(req: Request, res: Response) {
        const data = await provinceService.findAllProvince(req.query as unknown as ProvinceQuery);
        return res.json({
            data,
            success: true,
            message: "Get province list success"
        })
    },

    async findAllWard(req: Request, res: Response) {
        const data = await provinceService.findAllWard(req.query as unknown as ProvinceQuery);
        return res.json({
            data,
            success: true,
            message: "Get ward list success"
        })
    },
}