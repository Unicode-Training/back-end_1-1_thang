import HttpException from "../../exceptions/http.exception";
import { prisma } from "../../libs/prisma";
import { Exp } from "../../prisma/generated/prisma/client";

export const expService = {
    findAll() {
        return prisma.exp.findMany({
            orderBy: {
                name: 'asc'
            }
        })
    },

    async find(id: number) {
        const data = await prisma.exp.findUnique({
            where: { id }
        });
        if (!data) {
            throw new HttpException("Exp not found", 404);
        }
        return data;
    },

    create(data: Exp) {
        return prisma.exp.create({
            data
        })
    },

    update(id: number, data: Exp) {
        return prisma.exp.update({
            where: {
                id
            },
            data
        })
    },

    updateStatus(id: number, status: boolean) {
        return prisma.exp.update({
            where: { id },
            data: {
                status
            }
        })
    },

    delete(id: number) {
        return prisma.exp.delete({
            where: {
                id
            },
        })
    }
}