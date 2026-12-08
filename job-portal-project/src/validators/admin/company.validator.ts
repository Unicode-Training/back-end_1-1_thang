import z from "zod";

export const companyRejectedSchema = z.object({
    reasonRejected: z.string({ error: "reasonRejected is string" }).optional()
})

export const companyBlockedSchema = z.object({
    reasonBlocked: z.string({ error: "reasonBlocked is string" }).optional()
})