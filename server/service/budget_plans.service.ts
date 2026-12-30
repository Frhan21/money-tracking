import type { BudgetPlan as BudgetPlanRow } from "@/app/generated/prisma/client";
import { AppError } from "@/lib/app-error";
import type { CreateBudgetPlans, UpdateBudgetPlans } from "@/lib/validation/budget_plans";
import type { BudgetPlans } from "../dto/budget_plans.dto";
import { budgetPlanRepository } from "../repository/budget_plans.repository";

export const budgetPlansService = {
    async getAll(userId: string): Promise<BudgetPlans[]> {
        const budgetPlans = await budgetPlanRepository.getAll(userId);
        return budgetPlans.map(toBudgetPlans);
    },

    async findById(id: string, userId: string): Promise<BudgetPlans> {
        const budgetPlan = await budgetPlanRepository.findById(id, userId);
        if (!budgetPlan) throw new AppError(404, "Data tidak ditemukan");
        return toBudgetPlans(budgetPlan);
    },

    async create(userId: string, input: CreateBudgetPlans) {
        const endDate = input.endDate ?? null;
        checkDates(input.startDate, endDate);

        return toBudgetPlans(await budgetPlanRepository.createBudgetPlan({ ...input, endDate, userId }));
    },

    async update(id: string, userId: string, input: UpdateBudgetPlans) {
        const budgetPlan = await budgetPlansService.findById(id, userId);
        // Client boleh mengirim salah satu tanggal saja. Yang tidak dikirim (undefined) memakai nilai lama.
        const startDate = input.startDate ?? budgetPlan.startDate;
        const endDate = input.endDate === undefined ? budgetPlan.endDate : input.endDate;
        checkDates(startDate, endDate);

        return toBudgetPlans(await budgetPlanRepository.updateBudgetPlans(id, userId, input));
    },

    async delete(id: string, userId: string) {
        const budgetPlan = await budgetPlanRepository.findById(id, userId);
        if (!budgetPlan) throw new AppError(404, "Data tidak ditemukan atau tidak sesuai dengan userId");

        return await budgetPlanRepository.deleteBudgetPlans(id, userId);
    },
};

function checkDates(startDate: Date, endDate: Date | null) {
    if (endDate && endDate < startDate) {
        throw new AppError(400, "Tanggal selesai tidak boleh sebelum tanggal mulai");
    }
}

function toBudgetPlans(row: BudgetPlanRow): BudgetPlans {
    return { ...row, incomeAmount: row.incomeAmount.toNumber() };
}
