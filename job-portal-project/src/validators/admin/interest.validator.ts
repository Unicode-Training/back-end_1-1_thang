import z from "zod";

export const createInterestSchema = z.object({
    name: z.string({ error: "Name is string" }),
    description: z.string({ error: "Description is string" }).optional(),
    icon: z.string({ error: "Icon is string" }).optional(),
    status: z.boolean({ error: "Status is true, false" })
})

export const updateInterestSchema = z.object({
    name: z.string({ error: "Name is string" }).optional(),
    description: z.string({ error: "Description is string" }).optional(),
    status: z.boolean({ error: "Status is true, false" }).optional(),
    icon: z.string({ error: "Icon is string" }).optional(),
})