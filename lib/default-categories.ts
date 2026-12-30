import type { TransactionType } from "@/app/generated/prisma/enums";

// Kategori awal untuk akun baru. User bebas mengubah atau menghapusnya.
export const defaultCategories: { name: string; type: TransactionType }[] = [
    { name: "Gaji", type: "INCOME" },
    { name: "Bonus", type: "INCOME" },
    { name: "Lainnya", type: "INCOME" },
    { name: "Makan & Minum", type: "EXPENSE" },
    { name: "Transportasi", type: "EXPENSE" },
    { name: "Belanja", type: "EXPENSE" },
    { name: "Tagihan", type: "EXPENSE" },
    { name: "Kesehatan", type: "EXPENSE" },
    { name: "Hiburan", type: "EXPENSE" },
    { name: "Lainnya", type: "EXPENSE" },
];
