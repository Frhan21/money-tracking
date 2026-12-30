import z from "zod";

export const budgetPlanSchema = z.object({
    name: z.string().min(1, "Minimal 1 karakter"),
    incomeAmount: z.number().positive().max(9_999_999_999_999.99, "Nominal terlalu besar"),
    period: z.enum(["WEEKLY", "MONTHLY", "YEARLY"]),
    startDate: z.iso.date("Format tanggal harus YYYY-MM-DD").transform(v => new Date(v)),
    endDate: z.iso
        .date("Format tanggal harus YYYY-MM-DD")
        .transform(v => new Date(v))
        .nullish(), // null = plan tanpa tanggal selesai
});

export const updateBudgetPlansSchema = budgetPlanSchema.partial();

export type CreateBudgetPlans = z.infer<typeof budgetPlanSchema>;
export type UpdateBudgetPlans = z.infer<typeof updateBudgetPlansSchema>;
