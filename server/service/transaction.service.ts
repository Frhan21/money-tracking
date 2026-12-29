import type { Transaction as TransactionRow } from "@/app/generated/prisma/client";
import { AppError } from "@/lib/app-error";
import type { CreateTransactions, TransactionsFilter, UpdateTransactions } from "@/lib/validation/transaction";
import type { Transactions } from "../dto/transaction.dto";
import { transactionsRepository } from "../repository/transaction.repository";
import { categoryService } from "./category.service";
import { walletService } from "./wallet.service";

export const transactionService = {
    async getAll(userId: string, filter: TransactionsFilter): Promise<Transactions[]> {
        const transctions = await transactionsRepository.getAll(userId, filter);
        return transctions.map(toTransaction);
    },

    async findById(id: string, userId: string): Promise<Transactions> {
        const transaction = await transactionsRepository.findById(id, userId);
        if (!transaction) throw new AppError(404, "Transaksi tidak ditemukan");
        return toTransaction(transaction);
    },

    async createTransaction(userId: string, input: CreateTransactions): Promise<Transactions> {
        if (input.walletId) await walletService.findById(input.walletId, userId);
        if (input.categoryId) await categoryService.findById(input.categoryId, userId);

        return toTransaction(
            await transactionsRepository.createTransactions({
                ...input,
                description: input.description ?? null,
                userId,
            }),
        );
    },

    async updateTransaction(id: string, userId: string, input: UpdateTransactions): Promise<Transactions> {
        if (input.walletId) await walletService.findById(input.walletId, userId);
        if (input.categoryId) await categoryService.findById(input.categoryId, userId);
        return toTransaction(await transactionsRepository.updateTransactions(id, userId, input));
    },

    async deleteTransaction(id: string, userId: string) {
        return await transactionsRepository.deleteTransactions(id, userId);
    },
};

function toTransaction(row: TransactionRow): Transactions {
    return { ...row, amount: row.amount.toNumber() };
}
