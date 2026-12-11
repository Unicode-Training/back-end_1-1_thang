import { prisma } from "../../libs/prisma"

export const expService = {
    findAll() {
        return prisma.exp.findMany({
            orderBy: {
                name: 'asc'
            },
            where: {
                status: true
            }
        })
    }
}