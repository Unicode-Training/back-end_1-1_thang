import { prisma } from "../../libs/prisma"

export const candidateSavedService = {

    async save(candidateId: number, companyId: number) {
        return prisma.candidateSaved.create({
            data: {
                companyId,
                candidateId
            }
        })

    },

    async unsaved(candidateId: number, companyId: number) {
        return prisma.candidateSaved.deleteMany({
            where: {
                companyId,
                candidateId
            }
        })
    },

    async findAllSaved(companyId: number) {
        const data = await prisma.candidateSaved.findMany({
            where: {
                companyId
            },
            include: {
                candidate: {
                    include: {
                        user: true
                    }
                }
            }
        });
        return data.map(({ candidate }) => {
            const { user, ...item } = candidate;
            return {
                ...item,
                name: user.name,
                email: user.email,
                status: user.status
            }
        })
    }
}