import { prisma } from "../../libs/prisma"

export const interestService = {
    findAll() {
        return prisma.interest.findMany({
            where: {
                status: true
            },
            orderBy: {
                name: 'asc'
            }
        });
    }
}