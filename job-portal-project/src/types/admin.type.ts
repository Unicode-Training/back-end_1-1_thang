import { UserStatus } from "../prisma/generated/prisma/enums";

export type AdminQuery = {
    page: number;
    limit: number;
    q: string;
    status: UserStatus
}