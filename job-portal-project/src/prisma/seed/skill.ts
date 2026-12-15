import { prisma } from "../../libs/prisma";

const main = async () => {
    await prisma.$transaction([
        prisma.$executeRaw`SET FOREIGN_KEY_CHECKS = 0;`,
        prisma.$executeRaw`TRUNCATE TABLE skills;`,
        prisma.$executeRaw`SET FOREIGN_KEY_CHECKS = 1;`,
    ]);
    await prisma.skill.createMany({
        data: [
            {
                name: 'React',
                status: true
            },
            {
                name: 'TypeScript',
                status: true,
            },
            {
                name: 'Next.js',
                status: true
            },
            {
                name: 'GraphQL',
                status: true
            },
            {
                name: 'Tailwind CSS',
                status: true
            },
            {
                name: 'NodeJS',
                status: true
            },
            {
                name: 'NestJS',
                status: true
            },
            {
                name: 'RESTful API',
                status: true
            }
        ]
    });
}

main().catch(error => {
    console.log(error);
}).finally(() => {
    process.exit();
});