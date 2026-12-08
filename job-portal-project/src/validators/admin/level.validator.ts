import z from "zod";

export const createLevelSchema = z.object({
    name: z.string({ error: "Name is string" }),
    status: z.boolean({ error: "Status is true, false" })
})

export const updateLevelSchema = z.object({
    name: z.string({ error: "Name is string" }).optional(),
    status: z.boolean({ error: "Status is true, false" }).optional()
})