import { api } from "@/lib/api-response";
import { utils } from "@/lib/api-utils";
import { transactionUpdateSchema } from "@/lib/validation/transaction";
import { requireUserId } from "@/server/service/auth/require-user";
import { transactionService } from "@/server/service/transaction.service";
import type { NextRequest } from "next/server";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: NextRequest, { params }: Context) {
    try {
        const userId = await requireUserId();
        const ids = utils.parseId((await params).id);
        return api.found("Transaction", await transactionService.findById(ids, userId));
    } catch (error) {
        return api.error(error);
    }
}

export async function PATCH(request: NextRequest, { params }: Context) {
    try {
        const userId = await requireUserId();
        const ids = utils.parseId((await params).id);
        const input = await utils.parseBody(request, transactionUpdateSchema);
        return api.updated("Transaction", await transactionService.updateTransaction(ids, userId, input));
    } catch (error) {
        return api.error(error);
    }
}

export async function DELETE(_request: NextRequest, { params }: Context) {
    try {
        const userId = await requireUserId();
        const ids = utils.parseId((await params).id);
        await transactionService.deleteTransaction(ids, userId);
        return api.deleted("Transaction");
    } catch (error) {
        return api.error(error);
    }
}
