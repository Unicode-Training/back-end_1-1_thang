import HttpException from "../../exceptions/http.exception";
import { prisma } from "../../libs/prisma"
import { JobApproveLog } from "../../prisma/generated/prisma/client"

export const jobApproveService = {
    async getCompanyId(userId: number) {
        const profile = await prisma.employerProfile.findUnique({
            where: {
                userId
            }
        });
        if (!profile) {
            throw new HttpException("Profile not found", 404)
        }

        return profile.companyId;
    },
    async findByJob(jobId: number, userId: number) {

        const companyId = await this.getCompanyId(userId);

        return prisma.jobApproveLog.findMany({
            where: {
                jobId,
                job: {
                    companyId
                }
            }
        })
    },

    async update(id: number, data: JobApproveLog, userId: number) {
        const companyId = await this.getCompanyId(userId);
        return prisma.jobApproveLog.update({
            where: {
                id,
                job: {
                    companyId
                }
            },
            data
        })
    }
}