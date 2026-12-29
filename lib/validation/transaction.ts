import z from "zod";

export const transactionFilterSchema = z.object({
    month: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Format bulan harus YYYY-MM"),
    walletId: z.uuid().optional(),
    categoryId: z.uuid().optional(),
});

export const transactionSchema = z.object({
    walletId: z.uuid(),
    categoryId: z.uuid(),
    name: z.string().min(3, "Minimal 3 karakter"),
    amount: z.number().positive("Nominal harus lebih dari 0").max(9_999_999_999_999.99, "Nominal terlalu besar"),
    description: z.string().nullish(),
    transactionDate: z.iso.date("Format tanggal harus YYYY-MM-DD").transform(v => new Date(v)),
});

export const transactionUpdateSchema = transactionSchema.partial();

export type TransactionsFilter = z.infer<typeof transactionFilterSchema>;
export type CreateTransactions = z.infer<typeof transactionSchema>;
export type UpdateTransactions = z.infer<typeof transactionUpdateSchema>;
