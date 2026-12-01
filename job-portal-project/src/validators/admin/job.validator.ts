import z from "zod";

export const jobUpdateStatusSchema = z.object({
    status: z.enum(['PENDING', 'APPROVE', 'REJECTED'], "Status only: PENDING, APPROVE, REJECTED"),
    rejectReason: z.string({ error: 'rejectReason is string' }).optional()
}).refine(({ status, rejectReason }) => {
    if (status === 'REJECTED' && !rejectReason) {
        return false;
    }
    return true
}, {
    message: 'rejectReason is required',
    path: ['rejectReason']
})

export const jobUpdateStatusManySchema = z.array(z.object({
    jobId: z.number({ error: "Job ID is number" }),
    rejectReason: z.string({ error: "reason is string" }).optional(),
    status: z.enum(['PENDING', 'APPROVE', 'REJECTED'], "Status only: PENDING, APPROVE, REJECTED")
}).refine(({ status, rejectReason }) => {
    if (status === 'REJECTED' && !rejectReason) {
        return false;
    }
    return true
}, {
    message: 'rejectReason is required',
    path: ['rejectReason']
})).min(1);