import { Request, Response } from "express";
import { skillService } from "../../services/public/skill.service";
import { PublicSkillQuery } from "../../types/skill.type";

export const skillController = {
    async findAll(req: Request, res: Response) {
        const data = await skillService.findAll(req.query as unknown as PublicSkillQuery);
        return res.json({
            data,
            success: true,
            message: "Get skill list success"
        })
    }
}