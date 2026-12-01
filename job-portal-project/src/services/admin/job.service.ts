import moment from "moment";
import HttpException from "../../exceptions/http.exception";
import { prisma } from "../../libs/prisma"
import { JobAdminQuery } from "../../types/job.type"
import { JobVerificationStatus } from "../../prisma/generated/prisma/enums";
import { Prisma } from "../../prisma/generated/prisma/client";

export const jobService = {
    async findAll(query: JobAdminQuery) {
        const { status, page = 1, limit = 10, q } = query;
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
                        description: {
                            contains: q
                        }
                    },
                    {
                        requirement: {
                            contains: q
                        }
                    }
                ]
            } : {})
        };
        return Promise.all([
            prisma.job.findMany({
                where,
                orderBy: {
                    createdAt: 'desc'
                },
                take: +limit,
                skip: (page - 1) * limit,
                include: {
                    company: {
                        include: {
                            industry: true
                        }
                    }
                }
            }),
            prisma.job.count({ where })
        ])
    },

    async find(id: number) {
        const data = await prisma.job.findUnique({
            where: { id },
            include: {
                company: {
                    include: {
                        companyAddresses: {
                            include: {
                                province: true,
                                ward: true
                            }
                        },
                        industry: true,
                        scale: true
                    }
                },
                jobSkills: {
                    include: {
                        skill: true
                    }
                },
                jobInterests: {
                    include: {
                        interest: true
                    }
                },
                exp: true,
                level: true,
                work: true,
                salary: true
            }
        });
        if (!data) {
            throw new HttpException("Job not found", 404);
        }
        const { company, jobSkills, jobInterests, ...job } = data;
        const { companyAddresses, ...companyInfo } = company;

        return {
            ...job,
            company: companyInfo,
            address: job.addressId ? companyAddresses.find(val => val.id === job.addressId) : companyAddresses.find(val => val.isHeadquarter),
            skills: jobSkills.map(val => val.skill),
            interests: jobInterests.map(val => val.interest),
            ...(data.expire ? { expire: moment(data.expire).format('YYYY-MM-DD') } : {})
        };
    },

    async updateStatus(id: number, { status, rejectReason }: { status: JobVerificationStatus, rejectReason: string }) {
        console.log(status, rejectReason);

        return prisma.job.update({
            where: {
                id
            },
            data: {
                verificationStatus: status,
                rejectReason
            }
        })
    },

    async updateStatusMany(body: { jobId: number, rejectReason: string, status: JobVerificationStatus }[]) {
        const reasonCases = body.map(item => Prisma.sql`WHEN id = ${item.jobId} THEN ${item.rejectReason}`);
        const statusCases = body.map(item => Prisma.sql`WHEN id = ${item.jobId} THEN ${item.status}`);
        const ids = body.map(val => val.jobId);

        const result = await prisma.$executeRaw`
            UPDATE jobs
            SET 
                verificationStatus = CASE ${Prisma.join(statusCases, ' ')} END,
                rejectReason = CASE ${Prisma.join(reasonCases, ' ')} END
            WHERE id IN (${Prisma.join(ids, ',')})   
        `;

        return result;
    }
}

//Mục tiêu: Nối biến gì vào string -> hàm thực thi nó phải biết -> sql injection

// const hello = (strings, ...values) => {
//     console.log(`strings`, strings);
//     console.log(`values`, values);

// }
// const a = "Ok"
// const b = `AB`;
// const c = `C`;
// hello`Hello anh em ${a}: ${b}: ${c}`; 

// const hello = (input: string) => {
//     console.log(input);
// }

// const a = "Ok"
// const b = `AB`;
// const c = `C`;
// hello(`Hello anh em ${a}: ${b}: ${c}`); 