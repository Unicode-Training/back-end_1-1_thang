import HttpException from "../../exceptions/http.exception";
import { prisma } from "../../libs/prisma";
import { Salary } from "../../prisma/generated/prisma/client";

export const salaryService = {
    findAll() {
        return prisma.salary.findMany({
            orderBy: {
                name: 'asc'
            }
        })
    },

    async find(id: number) {
        const data = await prisma.salary.findUnique({
            where: { id }
        });
        if (!data) {
            throw new HttpException("Salary not found", 404);
        }
        return data;
    },

    create(data: Salary) {
        return prisma.salary.create({
            data
        })
    },

    update(id: number, data: Salary) {
        return prisma.salary.update({
            where: {
                id
            },
            data
        })
    },

    updateStatus(id: number, status: boolean) {
        return prisma.salary.update({
            where: { id },
            data: {
                status
            }
        })
    },

    delete(id: number) {
        return prisma.salary.delete({
            where: {
                id
            },
        })
    }
}