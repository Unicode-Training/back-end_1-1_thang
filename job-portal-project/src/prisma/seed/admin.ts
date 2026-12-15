
import { prisma } from "../../libs/prisma";
import { Hash } from "../../utils/hashing";

const main = async () => {
    await prisma.$executeRaw`DELETE FROM users WHERE role = 'ADMIN'`;
    await prisma.user.create({
        data: {
            name: 'Admin Demo',
            email: 'admin@gmail.com',
            password: Hash.make('12345678'),
            role: 'ADMIN',
            status: 'ACTIVE'
        }
    })
}

main().catch(error => {
    console.log(error);
}).finally(() => {
    process.exit();
});