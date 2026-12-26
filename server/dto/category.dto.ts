import type { TransactionType } from "@/app/generated/prisma/enums";

export type Category = {
    id: string;
    userId: string;
    name: string;
    type: TransactionType;
    createdAt: Date;
    updatedAt: Date;
};

export type CreateCategory = Pick<Category, "name" | "type" | "userId">;
export type UpdateCategory = Partial<Pick<Category, "name" | "type">>;
