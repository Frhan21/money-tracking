import type { CategoryInput, CategoryUpdate } from "@/lib/validation/category";
import type { Category } from "../dto/category.dto";
import { categoryRepository } from "../repository/category.repository";

export const categoryService = {
    async getAll(userId: string) {
        return categoryRepository.getAll(userId);
    },

    async findById(id: string, userId: string) {
        return categoryRepository.findById(id, userId);
    },

    async createCategory(input: CategoryInput, userId: string): Promise<Category> {
        return categoryRepository.createCategory({ ...input, userId });
    },

    async updateCategory(input: CategoryUpdate, userId: string, id: string): Promise<Category> {
        return categoryRepository.updateCategory(input, id, userId);
    },
};
