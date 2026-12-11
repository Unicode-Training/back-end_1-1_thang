import { prisma } from "../../libs/prisma"

export const workService = {
    findAll() {
        return prisma.work.findMany({
            where: {
                status: true
            },
            orderBy: {
                name: 'asc'
            }
        });
    }
}