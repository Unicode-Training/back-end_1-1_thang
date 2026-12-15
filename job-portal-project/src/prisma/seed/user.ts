
import { prisma } from "../../libs/prisma";
import { Hash } from "../../utils/hashing";

const main = async () => {
    await prisma.$transaction([
        prisma.$executeRaw`SET FOREIGN_KEY_CHECKS = 0;`,
        prisma.$executeRaw`TRUNCATE TABLE users;`,
        prisma.$executeRaw`SET FOREIGN_KEY_CHECKS = 1;`,
    ]);
    await prisma.user.createMany({
        data: [
            {
                name: "User 1",
                email: "user1@gmail.com",
                password: Hash.make('123456'),
                status: 'ACTIVE',
                role: "EMPLOYER"
            },
            {
                name: "User 2",
                email: "user2@gmail.com",
                password: Hash.make('123456'),
                status: 'ACTIVE',
                role: "EMPLOYER"
            },
            {
                name: "User 3",
                email: "user3@gmail.com",
                password: Hash.make('123456'),
                status: 'ACTIVE',
                role: "EMPLOYER"
            },
            {
                name: "User 4",
                email: "user4@gmail.com",
                password: Hash.make('123456'),
                status: 'ACTIVE',
                role: "EMPLOYER"
            },
            {
                name: "User 5",
                email: "user5@gmail.com",
                password: Hash.make('123456'),
                status: 'ACTIVE',
                role: "CANDIDATE"
            },
            {
                name: "User 6",
                email: "user6@gmail.com",
                password: Hash.make('123456'),
                status: 'ACTIVE',
                role: "CANDIDATE"
            },
            {
                name: "User 7",
                email: "user7@gmail.com",
                password: Hash.make('123456'),
                status: 'ACTIVE',
                role: "CANDIDATE"
            },
            {
                name: "User 8",
                email: "user8@gmail.com",
                password: Hash.make('123456'),
                status: 'ACTIVE',
                role: "CANDIDATE"
            },
            {
                name: "User 9",
                email: "user9@gmail.com",
                password: Hash.make('123456'),
                status: 'ACTIVE',
                role: "CANDIDATE"
            }
        ]
    });
}

main().catch(error => {
    console.log(error);
}).finally(() => {
    process.exit();
});

//4 employer
//5 candidate