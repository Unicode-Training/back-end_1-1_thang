import HttpException from "../../exceptions/http.exception";
import { prisma } from "../../libs/prisma";
import { Level } from "../../prisma/generated/prisma/client";

export const levelService = {
    findAll() {
        return prisma.level.findMany({
            orderBy: {
                name: 'asc'
            }
        })
    },

    async find(id: number) {
        const data = await prisma.level.findUnique({
            where: { id }
        });
        if (!data) {
            throw new HttpException("Level not found", 404);
        }
        return data;
    },

    create(data: Level) {
        return prisma.level.create({
            data
        })
    },

    update(id: number, data: Level) {
        return prisma.level.update({
            where: {
                id
            },
            data
        })
    },

    updateStatus(id: number, status: boolean) {
        return prisma.level.update({
            where: { id },
            data: {
                status
            }
        })
    },

    delete(id: number) {
        return prisma.level.delete({
            where: {
                id
            },
        })
    }
}