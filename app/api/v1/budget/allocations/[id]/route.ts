import { api } from "@/lib/api-response";
import { utils } from "@/lib/api-utils";
import { updateBudgetAlloctionsSchema } from "@/lib/validation/budget_allocations";
import { requireUserId } from "@/server/service/auth/require-user";
import { budgetAllocationService } from "@/server/service/budget_allocations.service";
import type { NextRequest } from "next/server";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: NextRequest, { params }: Context) {
    try {
        const userId = await requireUserId();
        const ids = utils.parseId((await params).id);
        const allocation = await budgetAllocationService.findById(ids, userId);
        return api.found("Budget Allocation", allocation);
    } catch (error) {
        return api.error(error);
    }
}

export async function PATCH(request: NextRequest, { params }: Context) {
    try {
        const userId = await requireUserId();
        const ids = utils.parseId((await params).id);
        const input = await utils.parseBody(request, updateBudgetAlloctionsSchema);
        const updatedAllocation = await budgetAllocationService.update(ids, userId, input);
        return api.updated("Budget Allocation", updatedAllocation);
    } catch (error) {
        return api.error(error);
    }
}

export async function DELETE(_request: NextRequest, { params }: Context) {
    try {
        const userId = await requireUserId();
        const ids = utils.parseId((await params).id);
        await budgetAllocationService.delete(ids, userId);
        return api.deleted("Budget Allocations");
    } catch (error) {
        return api.error(error);
    }
}
