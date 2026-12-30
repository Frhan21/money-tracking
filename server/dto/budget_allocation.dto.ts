export type BudgetAllocations = {
    id: string;
    budgetPlanId: string;
    categoryId: string;
    percentage: number;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
};

export type createBudgetAllocations = Omit<BudgetAllocations, "id" | "createdAt" | "updatedAt" | "deletedAt">;

export type updateBudgetAllocations = Partial<Pick<BudgetAllocations, "percentage">>;
