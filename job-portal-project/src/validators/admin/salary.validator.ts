import z from "zod";

export const createSalarySchema = z.object({
    name: z.string({ error: "Name is string" }),
    position: z.number({ error: "Position is number" }),
    status: z.boolean({ error: "Status is true, false" }),
    value: z.number({ error: "Value is number" }).optional()
})

export const updateSalarySchema = z.object({
    name: z.string({ error: "Name is string" }).optional(),
    position: z.number({ error: "Position is number" }).optional(),
    status: z.boolean({ error: "Status is true, false" }).optional(),
    value: z.number({ error: "Value is number" }).optional()
})