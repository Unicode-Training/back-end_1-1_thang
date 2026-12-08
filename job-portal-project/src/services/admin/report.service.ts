import { prisma } from "../../libs/prisma"

export const reportService = {
    async statsCounter() {
        const [jobs, candidates, employers] = await Promise.all([
            prisma.job.aggregate({
                _count: true,
                where: {
                    verificationStatus: "APPROVE"
                }
            }),
            prisma.user.aggregate({
                _count: true,
                where: {
                    role: 'CANDIDATE',
                    status: "ACTIVE"
                }
            }),
            prisma.company.aggregate({
                _count: true,
                where: {
                    verificationStatus: "APPROVE"
                }
            })
        ])

        return {
            jobs: jobs._count,
            candidates: candidates._count,
            employers: employers._count,
        }
    }
}