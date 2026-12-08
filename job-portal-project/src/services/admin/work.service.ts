import HttpException from "../../exceptions/http.exception";
import { prisma } from "../../libs/prisma";
import { Work } from "../../prisma/generated/prisma/client";

export const workService = {
    findAll() {
        return prisma.work.findMany({
            orderBy: {
                name: 'asc'
            }
        })
    },

    async find(id: number) {
        const data = await prisma.work.findUnique({
            where: { id }
        });
        if (!data) {
            throw new HttpException("Work not found", 404);
        }
        return data;
    },

    create(data: Work) {
        return prisma.work.create({
            data
        })
    },

    update(id: number, data: Work) {
        return prisma.work.update({
            where: {
                id
            },
            data
        })
    },

    updateStatus(id: number, status: boolean) {
        return prisma.work.update({
            where: { id },
            data: {
                status
            }
        })
    },

    delete(id: number) {
        return prisma.work.delete({
            where: {
                id
            },
        })
    }
}