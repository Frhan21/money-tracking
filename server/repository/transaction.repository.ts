import { prisma } from "@/lib/prisma";
import type { TransactionsFilter } from "@/lib/validation/transaction";
import type { createTransactions, updateTransactions } from "../dto/transaction.dto";

export const transactionsRepository = {
    async getAll(userId: string, { month, walletId, categoryId }: TransactionsFilter) {
        const start = new Date(`${month}-01`);
        const end = new Date(start);
        end.setUTCMonth(end.getUTCMonth() + 1);

        return prisma.transaction.findMany({
            where: {
                userId,
                walletId: walletId,
                categoryId: categoryId,
                deletedAt: null,
                transactionDate: { gte: start, lt: end },
            },
            orderBy: [{ transactionDate: "desc" }, { createdAt: "desc" }],
            include: {
                category: { select: { name: true, type: true } },
                wallet: { select: { name: true } },
            },
        });
    },

    async findById(id: string, userId: string) {
        return prisma.transaction.findUnique({
            where: { id, userId, deletedAt: null },
            include: {
                category: { select: { name: true, type: true } },
                wallet: { select: { name: true } },
            },
        });
    },

    async createTransactions(input: createTransactions) {
        return prisma.transaction.create({
            data: input,
        });
    },

    async updateTransactions(id: string, userId: string, input: updateTransactions) {
        return prisma.transaction.update({
            where: { id, userId, deletedAt: null },
            data: input,
        });
    },

    async deleteTransactions(id: string, userId: string) {
        return prisma.transaction.update({
            where: { id, userId, deletedAt: null },
            data: { deletedAt: new Date() },
        });
    },
};
