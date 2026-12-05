import HttpException from "../../exceptions/http.exception";
import { prisma } from "../../libs/prisma"
import { UserRole } from "../../prisma/generated/prisma/enums";
import { AdminUserQuery } from "../../types/user.type";

export const userService = {
    async findAll(query: AdminUserQuery) {
        const { limit = 10, page = 1, role, q } = query;
        const where = {
            ...(role && ['EMPLOYER', 'CANDIDATE'].includes(role) ? { role } : {
                role: {
                    in: ['EMPLOYER', 'CANDIDATE'] as UserRole[]
                }
            }),
            ...(q ? {
                OR: [
                    {
                        name: {
                            contains: q
                        },
                    },
                    {
                        email: {
                            contains: q
                        },
                    },
                    {
                        candidate: {
                            phone: {
                                contains: q
                            }
                        }
                    },
                    {
                        employerProfile: {
                            phone: {
                                contains: q
                            }
                        }
                    }
                ]
            } : {})
        }
        const [data, count] = await Promise.all([
            prisma.user.findMany({
                omit: {
                    password: true
                },
                where,
                take: +limit,
                skip: (page - 1) * limit,
                include: {
                    employerProfile: {
                        include: {
                            company: true
                        }
                    }
                }
            }),
            prisma.user.count({
                where
            })
        ]);

        return [data.map(({ employerProfile, ...val }) => {
            return {
                ...val,
                company: employerProfile?.company
            }
        }), count]
    },

    async find(id: number) {
        const user = await prisma.user.findUnique({
            where: { id },
            omit: {
                password: true
            },
            include: {
                candidate: {
                    include: {
                        candidateExps: {
                            orderBy: {
                                startDate: 'asc'
                            }
                        },
                        candidateEducations: {
                            orderBy: {
                                startYear: 'asc'
                            }
                        },
                        candidateSkills: {
                            include: {
                                skill: true
                            }
                        },
                        jobApplies: true,
                        province: true,
                        ward: true
                    }
                },
                employerProfile: {
                    include: {
                        company: true
                    }
                },

            }
        });
        if (!user) {
            throw new HttpException("User not found", 404);
        }

        const { candidateSkills, ...candidateData } = user.candidate || {}
        return {
            ...user,
            ...(user.candidate ? {
                candidate: {
                    ...candidateData,
                    skills: candidateSkills!.map(val => val.skill)
                }
            } : {})
        };
    },

    approve(id: number) {
        return prisma.user.update({
            omit: {
                password: true
            },
            where: {
                id,
                role: {
                    in: ['EMPLOYER', 'CANDIDATE'] as UserRole[]
                }
            },
            data: {
                status: "ACTIVE"
            }
        })
    },

    block(id: number) {
        return prisma.user.update({
            omit: {
                password: true
            },
            where: {
                id,
                role: {
                    in: ['EMPLOYER', 'CANDIDATE'] as UserRole[]
                }
            },
            data: {
                status: "BLOCKED"
            }
        })
    },

    unblock(id: number) {
        return prisma.user.update({
            omit: {
                password: true
            },
            where: {
                id,
                role: {
                    in: ['EMPLOYER', 'CANDIDATE'] as UserRole[]
                }
            },
            data: {
                status: "ACTIVE"
            }
        })
    },

    async staffEmployer(id: number) {
        const profile = await prisma.employerProfile.findUnique({
            where: {
                userId: id
            }
        });
        if (!profile) {
            throw new HttpException("Profile not found", 404);
        }
        return prisma.employerProfile.findMany({
            where: {
                companyId: profile.companyId,
                isOwner: false
            }
        })
    }
}