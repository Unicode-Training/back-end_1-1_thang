import z from "zod";

export const jobApproveUpdateSchema = z.object({
    status: z.enum(['SUBMITED']),
    note: z.string({ error: "Note is string" }).optional()
})