import { prisma } from "../../libs/prisma"

export const staticsService = {
    async countAll(companyId: number) {
        //Mốc đầu ngày hôm nay
        const startOfToday = new Date();
        startOfToday.setHours(0, 0, 0, 0);

        //Mốc đầu ngày mai
        const startOfTomorrow = new Date(startOfToday);
        startOfTomorrow.setDate(startOfTomorrow.getDate() + 1);

        const [jobCountActive, candidate, interviewToday] = await Promise.all([
            prisma.job.count({
                where: {
                    companyId: companyId,
                    verificationStatus: "APPROVE",
                    OR: [
                        {
                            expire: {
                                gte: new Date
                            }
                        },
                        {
                            expire: null
                        }
                    ]
                }
            }),
            prisma.jobApply.count({
                where: {
                    job: {
                        companyId: companyId
                    }
                }
            }),
            prisma.jobApply.count({
                where: {
                    jobApplyStatuses: {
                        some: {
                            interviewDate: {
                                gte: startOfToday,
                                lt: startOfTomorrow
                            }
                        }
                    },
                    job: {
                        companyId: companyId
                    }
                }
            })
        ]);

        return {
            jobCountActive,
            candidate,
            interviewToday
        }
    }
}