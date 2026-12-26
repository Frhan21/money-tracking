import { prisma } from "@/lib/prisma";
import type { CreateCategory, UpdateCategory } from "../dto/category.dto";

export const categoryRepository = {
    async getAll(userId: string) {
        return prisma.category.findMany({
            where: { userId, deletedAt: null },
            include: { transactions: true },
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

    async updateCategory(input: UpdateCategory, id: string, userId: string) {
        return prisma.category.update({
            where: { id, userId, deletedAt: null },
            data: input,
        });
    },

    async deleteCategory(id: string, userId: string) {
        return prisma.category.update({
            where: { id, userId, deletedAt: null },
            data: { deletedAt: new Date() },
        });
    },
};
