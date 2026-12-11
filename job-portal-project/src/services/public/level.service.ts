import { prisma } from "../../libs/prisma"

export const levelService = {
    findAll() {
        return prisma.level.findMany({
            where: {
                status: true
            },
            orderBy: {
                name: 'asc'
            }
        })
    }
}