import { prisma } from "@/lib/prisma";
import type { CreateCategory, UpdateCategory } from "../dto/category.dto";

export const categoryRepository = {
    async getAll(userId: string) {
        return prisma.category.findMany({
            where: { userId, deletedAt: null },
            include: {
                transactions: {
                    where: { deletedAt: null },
                    take: 5,
                    orderBy: {
                        transactionDate: "desc",
                    },
                },
            },
        });
    },

    async findById(id: string, userId: string) {
        return prisma.category.findUnique({
            where: { id, userId, deletedAt: null },
        });
    },

    async createCategory(input: CreateCategory) {
        return prisma.category.create({
            data: input,
        });
    },

    async updateCategory(id: string, input: UpdateCategory, userId: string) {
        return prisma.category.update({
            where: { id, userId, deletedAt: null },
            data: input,
        });
    },

    // Tidak dipakai = tanpa transaksi dan alokasi budget aktif. Dicek di query yang sama dengan hapusnya.
    async deleteUnusedCategory(id: string, userId: string) {
        return prisma.category.updateMany({
            where: {
                id,
                userId,
                deletedAt: null,
                transactions: { none: { deletedAt: null } },
                budgetAllocations: { none: { deletedAt: null } },
            },
            data: { deletedAt: new Date() },
        });
    },

    async isUsed(id: string) {
        const count = await prisma.category.count({
            where: {
                id,
                OR: [
                    { transactions: { some: { deletedAt: null } } },
                    { budgetAllocations: { some: { deletedAt: null } } },
                ],
            },
        });

        return count > 0;
    },
};
