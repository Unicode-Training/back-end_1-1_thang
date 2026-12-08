import HttpException from "../../exceptions/http.exception";
import { prisma } from "../../libs/prisma";
import { Skill } from "../../prisma/generated/prisma/client";

export const skillService = {
    findAll() {
        return prisma.skill.findMany({
            orderBy: {
                name: 'asc'
            }
        })
    },

    async find(id: number) {
        const data = await prisma.skill.findUnique({
            where: { id }
        });
        if (!data) {
            throw new HttpException("Skill not found", 404);
        }
        return data;
    },

    create(data: Skill) {
        return prisma.skill.create({
            data
        })
    },

    update(id: number, data: Skill) {
        return prisma.skill.update({
            where: {
                id
            },
            data
        })
    },

    updateStatus(id: number, status: boolean) {
        return prisma.skill.update({
            where: { id },
            data: {
                status
            }
        })
    },

    delete(id: number) {
        return prisma.skill.delete({
            where: {
                id
            },
        })
    }
}