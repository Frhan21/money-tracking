import type { Wallet as WalletRow } from "@/app/generated/prisma/client";
import { AppError } from "@/lib/app-error";
import type { WalletInput, WalletUpdate } from "@/lib/validation/wallet";
import type { Wallet } from "../dto/wallet.dto";
import { walletRepository } from "../repository/wallet.repository";

export const walletService = {
    async getAll(userId: string): Promise<Wallet[]> {
        const wallets = await walletRepository.getAll(userId);
        return wallets.map(toWallet);
    },

    async findById(id: string, userId: string): Promise<Wallet> {
        const wallet = await walletRepository.findById(id, userId);
        if (!wallet) throw new AppError(404, "Wallet tidak ditemukan");
        return toWallet(wallet);
    },

    async createWallet(input: WalletInput, userId: string): Promise<Wallet> {
        return toWallet(await walletRepository.createWallet({ ...input, userId }));
    },

    async updateWallet(id: string, input: WalletUpdate, userId: string): Promise<Wallet> {
        return toWallet(await walletRepository.updateWallet(id, input, userId));
    },

    async deleteWallet(id: string, userId: string): Promise<void> {
        await walletService.findById(id, userId);
        const { count } = await walletRepository.deleteUnusedWallet(id, userId);
        if (count === 0) throw new AppError(409, "Wallet masih dipakai transaksi atau goal");
    },
};

function toWallet(row: WalletRow): Wallet {
    return { ...row, initialBalance: row.initialBalance.toNumber() };
}
