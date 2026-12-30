import type { BudgetAllocation as BudgetAllocationRow } from "@/app/generated/prisma/client";
import { AppError } from "@/lib/app-error";
import type { CreateBudgetAllocations, UpdateBudgetAllocations } from "@/lib/validation/budget_allocations";
import type { BudgetAllocations } from "../dto/budget_allocation.dto";
import { budgetAllocationsRepository } from "../repository/budget_allocations.repository";
import { budgetPlansService } from "./budget_plans.service";
import { categoryService } from "./category.service";

export const budgetAllocationService = {
    async getAll(userId: string): Promise<BudgetAllocations[]> {
        const allocations = await budgetAllocationsRepository.getAll(userId);
        return allocations.map(toBudgetAllocations);
    },

    async findById(id: string, userId: string): Promise<BudgetAllocations> {
        const allocation = await budgetAllocationsRepository.findById(id, userId);
        if (!allocation) throw new AppError(404, "Data tidak ditemukan");
        return toBudgetAllocations(allocation);
    },

    async create(userId: string, input: CreateBudgetAllocations): Promise<BudgetAllocations> {
        await budgetPlansService.findById(input.budgetPlanId, userId);

        const category = await categoryService.findById(input.categoryId, userId);
        if (category.type !== "EXPENSE") {
            throw new AppError(400, "Hanya kategori pengeluaran yang bisa dialokasikan");
        }

        const allocations = await budgetAllocationsRepository.getByPlanId(input.budgetPlanId);
        if (allocations.some(a => a.categoryId === input.categoryId)) {
            throw new AppError(409, "Kategori sudah ada di budget plan ini");
        }
        checkTotal(allocations, input.percentage);

        return toBudgetAllocations(await budgetAllocationsRepository.create(input));
    },

    async update(id: string, userId: string, input: UpdateBudgetAllocations): Promise<BudgetAllocations> {
        const allocation = await budgetAllocationService.findById(id, userId);
        const allocations = await budgetAllocationsRepository.getByPlanId(allocation.budgetPlanId);
        // Nilai lama alokasi ini tidak ikut dihitung karena akan diganti.
        checkTotal(
            allocations.filter(a => a.id !== id),
            input.percentage,
        );

        return toBudgetAllocations(await budgetAllocationsRepository.update(id, input, userId));
    },

    async delete(id: string, userId: string) {
        const allocation = await budgetAllocationsRepository.findById(id, userId);
        if (!allocation) throw new AppError(404, "Data tidak ditemukan");
        await budgetAllocationsRepository.delete(id, userId);
    },
};

// Total persentase satu plan maksimal 100%. toFixed(2) membuang selisih desimal JavaScript.
function checkTotal(others: BudgetAllocationRow[], percentage: number) {
    const used = others.reduce((total, a) => total + a.percentage.toNumber(), 0);
    const total = Number((used + percentage).toFixed(2));
    if (total > 100) throw new AppError(400, `Total alokasi menjadi ${total}%, maksimal 100%`);
}

function toBudgetAllocations(row: BudgetAllocationRow): BudgetAllocations {
    return { ...row, percentage: row.percentage.toNumber() };
}
