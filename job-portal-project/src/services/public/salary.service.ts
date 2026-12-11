import { prisma } from "../../libs/prisma"

export const salaryService = {
    findAll() {
        return prisma.salary.findMany({
            where: {
                status: true
            },
            orderBy: {
                position: 'asc'
            }
        })
    }
}