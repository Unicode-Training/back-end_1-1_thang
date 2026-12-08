import HttpException from "../../exceptions/http.exception";
import { prisma } from "../../libs/prisma";
import { User, UserRole, UserStatus } from "../../prisma/generated/prisma/client";
import { AdminQuery } from "../../types/admin.type";
import { Hash } from "../../utils/hashing";

export const adminService = {
    findAll(query: AdminQuery) {
        const { q, page = 1, limit = 10 } = query;
        const where = {
            role: 'ADMIN' as UserRole,
            ...(q && {
                OR: [
                    {
                        name: {
                            contains: q
                        }
                    },
                    {
                        email: {
                            contains: q
                        }
                    }
                ]
            })
        }
        return Promise.all([
            prisma.user.findMany({
                orderBy: {
                    name: 'asc'
                },
                where,
                omit: {
                    password: true
                },
                take: +limit,
                skip: (page - 1) * limit
            }),
            prisma.user.count({ where })
        ])
    },

    async find(id: number) {
        const data = await prisma.user.findUnique({
            where: { id, role: 'ADMIN' },
            omit: {
                password: true
            }
        });
        if (!data) {
            throw new HttpException("Admin not found", 404);
        }
        return data;
    },

    existingEmail(email: string, id: number = 0) {
        return prisma.user.count({
            where: {
                email,
                ...(id && {
                    id: {
                        not: id
                    }
                })
            }
        })
    },

    async create(data: User) {
        const existing = await this.existingEmail(data.email);
        if (existing) {
            throw new HttpException("Email existing", 409);
        }
        return prisma.user.create({
            data: {
                ...data,
                password: Hash.make(data.password!),
                role: 'ADMIN'
            },
            omit: {
                password: true
            }
        })
    },

    async update(id: number, data: User) {
        const existing = await this.existingEmail(data.email, id);
        if (existing) {
            throw new HttpException("Email existing", 409);
        }
        return prisma.user.update({
            where: {
                id,
                role: 'ADMIN'
            },
            data: {
                ...data,
                ...(data.password && {
                    password: Hash.make(data.password!)
                })
            },
            omit: {
                password: true
            }
        })
    },

    updateStatus(id: number, status: UserStatus) {
        return prisma.user.update({
            where: { id },
            data: {
                status
            },
            omit: {
                password: true
            }
        })
    },

    delete(id: number) {
        return prisma.user.delete({
            where: {
                id
            },
            omit: {
                password: true
            }
        })
    }
}