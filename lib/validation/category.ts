import z from "zod";

export const categorySchema = z.object({
    name: z.string().min(1, "Minimal 1 karakter"),
    type: z.enum(["INCOME", "EXPENSE"]),
});

export const categorySchemaUpdate = categorySchema.partial();

export type CategoryInput = z.infer<typeof categorySchema>;
export type CategoryUpdate = z.infer<typeof categorySchemaUpdate>;
