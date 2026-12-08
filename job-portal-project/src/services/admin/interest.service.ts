import HttpException from "../../exceptions/http.exception";
import { prisma } from "../../libs/prisma";
import { Interest } from "../../prisma/generated/prisma/client";

export const interestService = {
    findAll() {
        return prisma.interest.findMany({
            orderBy: {
                name: 'asc'
            }
        })
    },

    async find(id: number) {
        const data = await prisma.interest.findUnique({
            where: { id }
        });
        if (!data) {
            throw new HttpException("Interest not found", 404);
        }
        return data;
    },

    create(data: Interest) {
        return prisma.interest.create({
            data
        })
    },

    update(id: number, data: Interest) {
        return prisma.interest.update({
            where: {
                id
            },
            data
        })
    },

    updateStatus(id: number, status: boolean) {
        return prisma.interest.update({
            where: { id },
            data: {
                status
            }
        })
    },

    delete(id: number) {
        return prisma.interest.delete({
            where: {
                id
            },
        })
    }
}