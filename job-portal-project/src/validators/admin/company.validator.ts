import z from "zod";

export const companyRejectedSchema = z.object({
    reasonRejected: z.string({ error: "reasonRejected is string" }).optional()
})