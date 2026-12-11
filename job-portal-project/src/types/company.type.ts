import { VerificationStatus } from "../prisma/generated/prisma/enums";

export type AdminCompanyQuery = {
    page: number,
    limit: number;
    status: VerificationStatus;
    q: string;
    industryId: number;
}

export type PublicCompanyQuery = {
    page: number,
    limit: number;
    q: string;
    industryId: number;
}