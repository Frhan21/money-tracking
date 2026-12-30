import { defaultCategories } from "@/lib/default-categories";
import { prisma } from "@/lib/prisma";
import type { CreateUser } from "../dto/user.dto";

const omit = { passwordHash: true } as const;

export const userRepository = {
    async getAll() {
        return prisma.user.findMany({
            where: { deletedAt: null },
            omit,
        });
    },

    async findById(id: string) {
        return prisma.user.findUnique({
            where: { id, deletedAt: null },
            include: {
                wallets: true,
                transactions: true,
                budgetPlans: true,
                goals: true,
            },
            omit,
        });
    },

    async isActive(id: string) {
        const user = await prisma.user.findUnique({ where: { id, deletedAt: null }, select: { id: true } });
        return user !== null;
    },

    async findByUsername(username: string) {
        return prisma.user.findUnique({
            where: { username, deletedAt: null },
        });
    },

    async findByEmail(email: string) {
        return prisma.user.findUnique({
            where: { email, deletedAt: null },
        });
    },

    // Nested create = satu transaksi: kalau kategori gagal dibuat, user juga batal dibuat.
    async createUser(input: CreateUser) {
        return prisma.user.create({
            data: { ...input, categories: { create: defaultCategories } },
            omit,
        });
    },

    async findByAccount(provider: string, providerAccountId: string) {
        return prisma.account.findUnique({
            where: { provider_providerAccountId: { provider, providerAccountId }, user: { deletedAt: null } },
        });
    },

    async createOAuthUser(input: CreateUser, provider: string, providerAccountId: string) {
        return prisma.user.create({
            data: {
                ...input,
                accounts: { create: { provider, providerAccountId } },
                categories: { create: defaultCategories },
            },
            omit,
        });
    },
};
