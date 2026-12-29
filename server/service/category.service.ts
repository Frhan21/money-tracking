import { AppError } from "@/lib/app-error";
import type { CategoryInput, CategoryUpdate } from "@/lib/validation/category";
import type { Category } from "../dto/category.dto";
import { categoryRepository } from "../repository/category.repository";

export const categoryService = {
    async getAll(userId: string) {
        return categoryRepository.getAll(userId);
    },

    async findById(id: string, userId: string): Promise<Category> {
        const category = await categoryRepository.findById(id, userId);
        if (!category) throw new AppError(404, "Kategori tidak ditemukan");
        return category;
    },

    async createCategory(input: CategoryInput, userId: string): Promise<Category> {
        return categoryRepository.createCategory({ ...input, userId });
    },

    async updateCategory(id: string, input: CategoryUpdate, userId: string): Promise<Category> {
        const category = await categoryRepository.findById(id, userId);
        if (!category) {
            throw new AppError(404, "Kategori tidak ditemukan");
        }

        const typeChanged = input.type !== undefined && input.type !== category.type;

        if (typeChanged && (await categoryRepository.isUsed(id))) {
            throw new AppError(409, "Tipe kategori tidak bisa diubah karena sudah dipakai");
        }

        return categoryRepository.updateCategory(id, input, userId);
    },

    async deleteCategory(id: string, userId: string): Promise<void> {
        await categoryService.findById(id, userId);
        const { count } = await categoryRepository.deleteUnusedCategory(id, userId);
        if (count === 0) throw new AppError(409, "Kategori masih dipakai transaksi atau budget");
    },
};
