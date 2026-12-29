export type Transactions = {
    id: string;
    userId: string;
    walletId: string;
    categoryId: string;
    name: string;
    amount: number;
    description: string | null;
    transactionDate: Date;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
};

export type createTransactions = Omit<Transactions, "id" | "createdAt" | "updatedAt" | "deletedAt">;
export type updateTransactions = Partial<Omit<createTransactions, "userId">>;
