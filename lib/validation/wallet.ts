import z from "zod";

export const walletSchema = z.object({
    name: z.string().min(1, "Minimal 1 karakter"),
    type: z.enum(["CASH", "BANK", "E_WALLET", "INVESTMENT", "OTHER"]),
    initialBalance: z
        .number()
        .min(0, "Saldo tidak boleh negatif")
        .max(9_999_999_999_999.99, "Saldo terlalu besar"), // batas kolom Decimal(15,2)
});

export const updateWalletSchema = walletSchema.partial();

export type WalletInput = z.infer<typeof walletSchema>;
export type WalletUpdate = z.infer<typeof updateWalletSchema>;
