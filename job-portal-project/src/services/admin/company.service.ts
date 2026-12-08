import HttpException from "../../exceptions/http.exception";
import { prisma } from "../../libs/prisma"
import { AdminCompanyQuery } from "../../types/company.type";

export const companyService = {
    async findAll(query: AdminCompanyQuery) {
        const { page = 1, limit = 10, status, q, industryId } = query;
        const where = {
            ...(status ? {
                verificationStatus: status
            } : {}),
            ...(q ? {
                OR: [
                    {
                        name: {
                            contains: q
                        }
                    },
                    {
                        taxNumber: {
                            contains: q
                        }
                    },
                    {
                        website: {
                            contains: q
                        }
                    }
                ]
            } : {}),
            ...(industryId ? {
                industryId: +industryId
            } : {})
        }
        const [data, count] = await Promise.all([
            prisma.company.findMany({
                include: {
                    industry: true,
                    scale: true,
                    companyAddresses: {
                        where: {
                            isHeadquarter: true
                        },
                        include: {
                            province: true,
                            ward: true
                        }
                    }
                },
                take: +limit,
                skip: (page - 1) * limit,
                where
            }),
            prisma.company.count({
                where
            })
        ]);

        return [data.map(({ companyAddresses, ...val }) => ({ ...val, companyAddresses: companyAddresses[0] })), count]
    },

    async find(id: number) {
        const data = await prisma.company.findUnique({
            where: { id },
            include: {
                industry: true,
                scale: true,
                employerProfiles: true,
                companyDocuments: true,
                companyAddresses: {
                    include: {
                        province: true,
                        ward: true
                    }
                },
            },
        });
        if (!data) {
            throw new HttpException("Company not found", 404)
        }
        return data;
    },

    approve(id: number) {
        return prisma.company.update({
            where: { id },
            data: {
                verificationStatus: "APPROVE"
            }
        })
    },

    rejected(id: number, reason: string) {
        return prisma.company.update({
            where: { id },
            data: {
                verificationStatus: "REJECTED",
                reasonRejected: reason
            }
        })
    },

    block(id: number, reason: string) {
        return prisma.company.update({
            where: { id },
            data: {
                verificationStatus: "BLOCKED",
                reasonBlocked: reason
            }
        })
    },

    unblock(id: number) {
        return prisma.company.update({
            where: { id },
            data: {
                verificationStatus: "APPROVE",
            }
        })
    }
}