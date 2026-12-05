export type AdminUserQuery = {
    q: string;
    limit: number;
    page: number;
    role: "EMPLOYER" | "CANDIDATE"
}