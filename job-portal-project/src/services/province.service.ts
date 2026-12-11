import HttpException from "../exceptions/http.exception";
import { prisma } from "../libs/prisma"
import { ProvinceQuery } from "../types/province.type"

export const provinceService = {
    findAllProvince(query: ProvinceQuery) {
        const { q } = query;
        return prisma.province.findMany({
            orderBy: {
                name: 'asc'
            },
            where: {
                ...(q && {
                    name: {
                        contains: q
                    }
                })
            }
        })
    },

    findAllWard(query: ProvinceQuery) {
        const { provinceId, q } = query;
        if (!provinceId) {
            throw new HttpException(`Please provide provinceId`, 400)
            ;
        }
        return prisma.ward.findMany({
            orderBy: {
                name: 'asc'
            },
            where: {
                ...(provinceId && {
                    provinceId: +provinceId
                }),
                ...(q && {
                    name: {
                        contains: q
                    }
                })
            }
        })
    }
}