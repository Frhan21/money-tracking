import { prisma } from "@/lib/prisma";
import type { createBudgetAllocations, updateBudgetAllocations } from "../dto/budget_allocation.dto";

export const budgetAllocationsRepository = {
    async getAll(userId: string) {
        return prisma.budgetAllocation.findMany({
            where: { deletedAt: null, budgetPlan: { userId } },
        });
    },

    async findById(id: string, userId: string) {
        return prisma.budgetAllocation.findUnique({
            where: {
                id,
                deletedAt: null,
                budgetPlan: {
                    userId,
                },
            },
            include: {
                category: {
                    select: {
                        name: true,
                        createdAt: true,
                        updatedAt: true,
                    },
                },
                budgetPlan: {
                    select: {
                        name: true,
                        period: true,
                    },
                },
            },
        });
    },

    async getByPlanId(budgetPlanId: string) {
        return prisma.budgetAllocation.findMany({
            where: { budgetPlanId, deletedAt: null },
        });
    },

    async create(input: createBudgetAllocations) {
        return prisma.budgetAllocation.create({
            data: input,
        });
    },

    async update(id: string, input: updateBudgetAllocations, userId: string) {
        return prisma.budgetAllocation.update({
            where: {
                id,
                deletedAt: null,
                budgetPlan: {
                    userId,
                },
            },
            data: input,
        });
    },

    async delete(id: string, userId: string) {
        return prisma.budgetAllocation.update({
            where: {
                id,
                deletedAt: null,
                budgetPlan: {
                    userId,
                },
            },
            data: { deletedAt: new Date() },
        });
    },
};
