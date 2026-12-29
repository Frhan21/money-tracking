import { api } from "@/lib/api-response";
import { utils } from "@/lib/api-utils";
import { AppError } from "@/lib/app-error";
import { transactionFilterSchema, transactionSchema } from "@/lib/validation/transaction";
import { requireUserId } from "@/server/service/auth/require-user";
import { transactionService } from "@/server/service/transaction.service";
import type { NextRequest } from "next/server";
import z from "zod";

export async function GET(request: NextRequest) {
    try {
        const userId = await requireUserId();
        const query = Object.fromEntries(new URL(request.url).searchParams);
        const filter = transactionFilterSchema.safeParse(query);
        if (!filter.success) {
            throw new AppError(400, "Filter tidak valid", z.flattenError(filter.error).fieldErrors);
        }

        return api.found("Transactions", await transactionService.getAll(userId, filter.data));
    } catch (error) {
        return api.error(error);
    }
}

export async function POST(request: NextRequest) {
    try {
        const userId = await requireUserId();
        const input = await utils.parseBody(request, transactionSchema);
        return api.created("Transaction", await transactionService.createTransaction(userId, input));
    } catch (error) {
        return api.error(error);
    }
}
