import z from "zod";

export const jobApproveCreateSchema = z.object({
    updateRequired: z.string({ error: 'updateRequired is string' })
})

export const jobApproveStatusSchema = z.object({
    status: z.enum(['REJECTED', 'APPROVE', 'CANCEL'])
})