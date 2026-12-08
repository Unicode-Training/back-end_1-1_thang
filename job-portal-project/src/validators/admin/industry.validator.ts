import z from "zod";

export const createIndustrySchema = z.object({
    name: z.string({ error: "Name is string" }),
    image: z.string({ error: "Image is string" }),
    status: z.boolean({ error: "Status is true, false" })
})

export const updateIndustrySchema = z.object({
    name: z.string({ error: "Name is string" }).optional(),
    image: z.boolean({ error: "Image is true, false" }),
    icon: z.string({ error: "Icon is string" }).optional(),
})