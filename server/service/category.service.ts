import {
    categorySchema,
    categorySchemaUpdate,
    type CategoryInput,
    type CategoryUpdate,
} from "@/lib/validation/category";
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
        const parsed = categorySchema.safeParse(input);
        if (!parsed.success) {
            throw new Error("Input tidak valid");
        }

        return categoryRepository.createCategory({
            ...parsed.data,
            userId,
        });
    },
    async updateCategory(input: CategoryUpdate, userId: string, id: string): Promise<Category> {
        const parsed = categorySchemaUpdate.safeParse(input);
        if (!parsed.success) {
            throw new Error("Input tidak valid");
        }

        return categoryRepository.updateCategory(parsed.data, id, userId);
    },
};
