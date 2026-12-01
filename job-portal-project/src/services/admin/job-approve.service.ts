import { prisma } from "../../libs/prisma"
import { JobApproveLog } from "../../prisma/generated/prisma/client"

export const jobApproveService = {
    findByJob(jobId: number) {
        return prisma.jobApproveLog.findMany({
            where: {
                jobId
            }
        })
    },

    create(jobId: number, data: JobApproveLog) {
        return prisma.jobApproveLog.create({
            data: {
                ...data,
                jobId
            }
        })
    },

    updateStatus(id: number, data: JobApproveLog) {
        return prisma.jobApproveLog.update({
            where: {
                id
            },
            data
        })
    }
}