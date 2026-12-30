import { prisma } from "@/lib/prisma";
import type { createBudgetPlans, updateBudgetPlans } from "../dto/budget_plans.dto";

export const budgetPlanRepository = {
    async getAll(userId: string) {
        return prisma.budgetPlan.findMany({
            where: { userId, deletedAt: null },
        });
    },

    async findById(id: string, userId: string) {
        return prisma.budgetPlan.findUnique({
            where: {
                id,
                userId,
                deletedAt: null,
            },
        });
    },

    async createBudgetPlan(input: createBudgetPlans) {
        return prisma.budgetPlan.create({
            data: input,
        });
    },

    async updateBudgetPlans(id: string, userId: string, input: updateBudgetPlans) {
        return prisma.budgetPlan.update({
            where: { id, userId, deletedAt: null },
            data: input,
        });
    },

    async deleteBudgetPlans(id: string, userId: string) {
        return prisma.budgetPlan.update({
            where: { id, userId, deletedAt: null },
            data: {
                deletedAt: new Date(),
                allocations: {
                    updateMany: {
                        where: { deletedAt: null },
                        data: { deletedAt: new Date() },
                    },
                },
            },
        });
    },
};
