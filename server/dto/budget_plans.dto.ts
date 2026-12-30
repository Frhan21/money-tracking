import type { BudgetPeriod } from "@/app/generated/prisma/enums";

export type BudgetPlans = {
    id: string;
    userId: string;
    name: string;
    incomeAmount: number;
    period: BudgetPeriod;
    startDate: Date;
    endDate: Date | null;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
};

export type createBudgetPlans = Pick<
    BudgetPlans,
    "userId" | "name" | "incomeAmount" | "period" | "startDate" | "endDate"
>;

export type updateBudgetPlans = Partial<Omit<createBudgetPlans, "userId">>;
