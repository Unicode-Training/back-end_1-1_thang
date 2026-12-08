import HttpException from "../../exceptions/http.exception";
import { prisma } from "../../libs/prisma";
import { Industry } from "../../prisma/generated/prisma/client";

export const industryService = {
    findAll() {
        return prisma.industry.findMany({
            orderBy: {
                name: 'asc'
            }
        })
    },

    async find(id: number) {
        const data = await prisma.industry.findUnique({
            where: { id }
        });
        if (!data) {
            throw new HttpException("Industry not found", 404);
        }
        return data;
    },

    create(data: Industry) {
        return prisma.industry.create({
            data
        })
    },

    update(id: number, data: Industry) {
        return prisma.industry.update({
            where: {
                id
            },
            data
        })
    },

    updateStatus(id: number, status: boolean) {
        return prisma.industry.update({
            where: { id },
            data: {
                status
            }
        })
    },

    delete(id: number) {
        return prisma.industry.delete({
            where: {
                id
            },
        })
    }
}