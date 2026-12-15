
import { prisma } from "../../libs/prisma";

const main = async () => {
    await prisma.$transaction([
        prisma.$executeRaw`SET FOREIGN_KEY_CHECKS = 0;`,
        prisma.$executeRaw`TRUNCATE TABLE company;`,
        prisma.$executeRaw`TRUNCATE TABLE employer_profiles;`,
        prisma.$executeRaw`SET FOREIGN_KEY_CHECKS = 1;`,
    ]);

    const [industry, scale] = await Promise.all([
        prisma.user.findMany({
            where: {
                role: "EMPLOYER"
            }
        }),
        prisma.industry.findMany(),
        prisma.companyScale.findMany(),
    ]);

    const industryIds = industry.map(val => val.id);
    const scaleIds = scale.map(val => val.id);


    //Create company
    await prisma.company.createMany({
        data: [
            {
                industryId: industryIds[Math.floor(Math.random() * industryIds.length)] as unknown as number,
                scaleId: scaleIds[Math.floor(Math.random() * scaleIds.length)] as unknown as number,
                name: 'Unicode Academy',
                taxNumber: '111000',
            },
            {
                industryId: industryIds[Math.floor(Math.random() * industryIds.length)] as unknown as number,
                scaleId: scaleIds[Math.floor(Math.random() * scaleIds.length)] as unknown as number,
                name: 'FPT',
                taxNumber: '111001',
            },
            {
                industryId: industryIds[Math.floor(Math.random() * industryIds.length)] as unknown as number,
                scaleId: scaleIds[Math.floor(Math.random() * scaleIds.length)] as unknown as number,
                name: 'VNPT',
                taxNumber: '111002',
            },
            {
                industryId: industryIds[Math.floor(Math.random() * industryIds.length)] as unknown as number,
                scaleId: scaleIds[Math.floor(Math.random() * scaleIds.length)] as unknown as number,
                name: 'Viettel',
                taxNumber: '111003',
            }
        ]
    });

    const company = await prisma.company.findMany();
    for (const item of company) {
        await prisma.employerProfile.create({
            data: {
                userId: item.id,
                companyId: item.id,
                verificationStatus: "APPROVE",
                isOwner: true,
                position: "Quản lý tuyển dụng"
            }
        })
    }

}

main().catch(error => {
    console.log(error);
}).finally(() => {
    process.exit();
});