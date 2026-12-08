import z from "zod";

export const createAdminSchema = z.object({
    name: z.string({ error: "Name is string" }),
    email: z.string({ error: "Email is string" }).pipe(z.email('Email invalid')),
    password: z.string({ error: "Password is string" }).min(8, "Password min length 8 charactors"),
    status: z.enum(['INACTIVE', 'ACTIVE', 'BLOCLED'], 'Status is: INACTIVE, ACTIVE, BLOCLED')
})

export const updateAdminSchema = z.object({
    name: z.string({ error: "Name is string" }).optional(),
    email: z.string({ error: "Email is string" }).pipe(z.email('Email invalid')).optional(),
    password: z.string({ error: "Password is string" }).min(8, "Password min length 8 charactors").optional(),
    status: z.enum(['INACTIVE', 'ACTIVE', 'BLOCLED'], 'Status is: INACTIVE, ACTIVE, BLOCLED').optional()
})