import { prisma } from "../../libs/prisma"
import { CompanyDocument } from "../../prisma/generated/prisma/client";

export const companyDocumentService = {
    findAll(companyId: number) {
        return prisma.companyDocument.findMany({
            where: {
                companyId
            },
            orderBy: {
                createdAt: 'desc'
            }
        });
    },

    async create(data: CompanyDocument, companyId: number) {

        return prisma.companyDocument.create({
            data: {
                ...data,
                companyId
            }
        })
    },

    update(data: CompanyDocument, id: number, companyId: number) {
        return prisma.companyDocument.update({
            where: {
                id,
                companyId
            },
            data
        });
    },

    delete(id: number, companyId: number) {
        return prisma.companyDocument.delete({
            where: {
                id,
                companyId
            }
        })
    }
}