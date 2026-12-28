import { prisma } from "@/lib/prisma";
import type { CreateWalletDto, UpdateWalletDto } from "../dto/wallet.dto";

export const walletRepository = {
    async getAll(userId: string) {
        return prisma.wallet.findMany({
            where: { userId, deletedAt: null },
        });
    },

    async findById(id: string, userId: string) {
        return prisma.wallet.findUnique({
            where: { userId, id, deletedAt: null },
        });
    },

    async createWallet(input: CreateWalletDto) {
        return prisma.wallet.create({
            data: input,
        });
    },

    async updateWallet(id: string, input: UpdateWalletDto, userId: string) {
        return prisma.wallet.update({
            where: { id, userId, deletedAt: null },
            data: input,
        });
    },

    // Syarat "tidak dipakai" ada di query yang sama supaya cek dan hapus terjadi sekaligus.
    async deleteUnusedWallet(id: string, userId: string) {
        return prisma.wallet.updateMany({
            where: {
                id,
                userId,
                deletedAt: null,
                transactions: { none: { deletedAt: null } },
                contributions: { none: { deletedAt: null } },
            },
            data: { deletedAt: new Date() },
        });
    },
};
