import HttpException from "../../exceptions/http.exception";
import { prisma } from "../../libs/prisma";
import { CompanyScale } from "../../prisma/generated/prisma/client";

export const scaleService = {
    findAll() {
        return prisma.companyScale.findMany({
            orderBy: {
                name: 'asc'
            }
        })
    },

    async find(id: number) {
        const data = await prisma.companyScale.findUnique({
            where: { id }
        });
        if (!data) {
            throw new HttpException("Scale not found", 404);
        }
        return data;
    },

    create(data: CompanyScale) {
        return prisma.companyScale.create({
            data
        })
    },

    update(id: number, data: CompanyScale) {
        return prisma.companyScale.update({
            where: {
                id
            },
            data
        })
    },

    updateStatus(id: number, status: boolean) {
        return prisma.companyScale.update({
            where: { id },
            data: {
                status
            }
        })
    },

    delete(id: number) {
        return prisma.companyScale.delete({
            where: {
                id
            },
        })
    }
}