import z from "zod";

export const createScaleSchema = z.object({
    name: z.string({ error: "Name is string" }),
})

export const updateScaleSchema = z.object({
    name: z.string({ error: "Name is string" }).optional(),
})