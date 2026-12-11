import { Request } from "express";
import { prisma } from "../../libs/prisma"
import { EmployerProfile } from "../../prisma/generated/prisma/client";
import { Hash } from "../../utils/hashing";
import { EmployerProfile as EmployerProfileValidator } from "../../validators/employer/employer-profile.validator";
import { EmployerProfileUpdateInput, UserUpdateInput } from "../../prisma/generated/prisma/models";
import { userService } from "../user.service";
import HttpException from "../../exceptions/http.exception";

export const employerProfileService = {
    async findAll(companyId: number) {
        const data = await prisma.employerProfile.findMany({
            where: {
                companyId
            },
            include: {
                user: {
                    omit: {
                        password: true
                    }
                }
            }
        });
        return data.map((item) => {
            return {
                ...item.user,
                isOwner: item.isOwner,
                position: item.position,
                bio: item.bio,
                verificationStatus: item.verificationStatus,

            }
        })
    },

    async create(data: EmployerProfileValidator, companyId: number) {

        return prisma.user.create({
            data: {
                name: data.name,
                email: data.email,
                password: Hash.make(data.password),
                status: data.status!,
                role: "EMPLOYER",
                employerProfile: {
                    create: {
                        position: data.position!,
                        bio: data.bio!,
                        companyId,
                        verificationStatus: data.verificationStatus!
                    }
                }
            }
        })
    },

    async assignProfile(data: EmployerProfile, companyId: number) {
        return prisma.employerProfile.create({
            data: {
                ...data,
                companyId
            }
        })
    },

    async verifyProfile(data: EmployerProfile, id: number, companyId: number) {
        return prisma.employerProfile.update({
            where: {
                companyId,
                id
            },
            data
        })
    },

    async delete(id: number, companyId: number) {
        return prisma.employerProfile.delete({
            where: {
                id,
                companyId
            }
        })
    },

    async currentProfile(req: Request) {
        const employer = { ...req.employerProfile };
        const user = { ...req.user };
        delete user.id;
        delete employer.id;
        return {
            ...user,
            ...employer,
        }
    },

    async updateCurrentProfile(profileId: number, userId: number, { name, email, ...data }: EmployerProfileUpdateInput & UserUpdateInput) {
        if (email) {
            const existing = await userService.existingEmail(email as string, userId);
            if (existing) {
                throw new HttpException("Email existing", 409);
            }
        }
        const { user, ...employer } = await prisma.employerProfile.update({
            where: {
                id: profileId,
            },
            data: {
                ...data,
                user: {
                    update: {
                        ...(name ? { name } : {}),
                        ...(email ? { email } : {}),
                    }
                }
            },
            include: {
                user: true
            }
        });

        return {
            name: user.name,
            email: user.email,
            ...employer
        }
    }
}