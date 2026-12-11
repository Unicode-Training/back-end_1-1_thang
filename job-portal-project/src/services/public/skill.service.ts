import { prisma } from "../../libs/prisma";
import { PublicSkillQuery } from "../../types/skill.type";

export const skillService = {
    findAll(query: PublicSkillQuery) {
        const { q } = query;
        return prisma.skill.findMany({
            where: {
                status: true,
                ...(q && {
                    name: {
                        contains: q
                    }
                })
            },
            orderBy: {
                name: 'asc'
            }
        })
    }
}