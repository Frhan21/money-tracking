import z from "zod";

export const budgetAllocationSchema = z.object({
    budgetPlanId: z.uuid(),
    categoryId: z.uuid(),
    percentage: z.number().positive().max(100, "Maksimal adalah 100%"),
});

export const updateBudgetAlloctionsSchema = budgetAllocationSchema.pick({ percentage: true });

export type CreateBudgetAllocations = z.infer<typeof budgetAllocationSchema>;
export type UpdateBudgetAllocations = z.infer<typeof updateBudgetAlloctionsSchema>;
