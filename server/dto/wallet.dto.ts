import type { WalletType } from "@/app/generated/prisma/enums";

export type Wallet = {
    id: string;
    userId: string;
    name: string;
    type: WalletType;
    initialBalance: number;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
};

export type CreateWalletDto = Pick<Wallet, "name" | "type" | "initialBalance" | "userId">;
export type UpdateWalletDto = Partial<Omit<CreateWalletDto, "userId">>;
