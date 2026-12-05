import { Request, Response } from "express";
import { userService } from "../../services/admin/user.service";
import { AdminUserQuery } from "../../types/user.type";

export const userController = {
    async findAll(req: Request, res: Response) {
        const [data, count] = await userService.findAll(req.query as unknown as AdminUserQuery);
        return res.json({
            success: true,
            message: "Get user list success",
            data,
            meta: {
                total: count,
                currentPage: req.query.page ? +req.query.page : 1
            }
        })
    },
    async find(req: Request, res: Response) {
        const { id } = req.params;
        const data = await userService.find(+id!);
        return res.json({
            success: true,
            message: "Get user success",
            data,
        })
    },

    async approve(req: Request, res: Response) {
        const { id } = req.params;
        const data = await userService.approve(+id!);
        return res.json({
            success: true,
            message: 'Approve user success',
            data
        })
    },

    async block(req: Request, res: Response) {
        const { id } = req.params;
        const data = await userService.block(+id!);
        return res.json({
            success: true,
            message: 'Block user success',
            data
        })
    },

    async unblock(req: Request, res: Response) {
        const { id } = req.params;
        const data = await userService.unblock(+id!);
        return res.json({
            success: true,
            message: 'Unblock user success',
            data
        })
    },

    async staffEmployer(req: Request, res: Response) {
        const { id } = req.params;
        const data = await userService.staffEmployer(+id!);
        return res.json({
            success: true,
            message: 'Get staff employer success',
            data
        })
    }
}