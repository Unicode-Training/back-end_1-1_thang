import { prisma } from "../../libs/prisma"
import { VerificationStatus } from "../../prisma/generated/prisma/enums";
import { PublicCompanyQuery } from "../../types/company.type"

export const companyService = {
    findAll(query: PublicCompanyQuery) {
        const { q, page = 1, limit = 12 } = query;
        const where = {
            verificationStatus: "APPROVE" as VerificationStatus,
            ...(q && {
                name: {
                    contains: q
                }
            })
        }
        return Promise.all([
            prisma.company.findMany({
                orderBy: {
                    name: 'asc'
                },
                where,
                take: +limit,
                skip: (page - 1) * limit
            }),
            prisma.company.count({
                where
            })
        ])
    }
}