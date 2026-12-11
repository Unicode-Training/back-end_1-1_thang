import { prisma } from "../../libs/prisma"

export const scaleService = {
    findAll() {
        return prisma.companyScale.findMany({
            orderBy: {
                name: 'asc'
            }
        })
    }
}