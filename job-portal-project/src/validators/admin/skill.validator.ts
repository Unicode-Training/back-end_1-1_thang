import z from "zod";

export const createSkillSchema = z.object({
    name: z.string({ error: "Name is string" }),
    status: z.boolean({ error: "Status is true, false" })
})

export const updateSkillSchema = z.object({
    name: z.string({ error: "Name is string" }).optional(),
    status: z.boolean({ error: "Status is true, false" }).optional()
})