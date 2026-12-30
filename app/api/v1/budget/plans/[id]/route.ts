import { api } from "@/lib/api-response";
import { utils } from "@/lib/api-utils";
import { updateBudgetPlansSchema } from "@/lib/validation/budget_plans";
import { requireUserId } from "@/server/service/auth/require-user";
import { budgetPlansService } from "@/server/service/budget_plans.service";
import type { NextRequest } from "next/server";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: NextRequest, { params }: Context) {
    try {
        const userId = await requireUserId();
        const ids = await utils.parseId((await params).id);
        const plans = await budgetPlansService.findById(ids, userId);
        return api.found("Budget Plan", plans);
    } catch (error) {
        return api.error(error);
    }
}

export async function PATCH(request: NextRequest, { params }: Context) {
    try {
        const userId = await requireUserId();
        const ids = utils.parseId((await params).id);
        const input = await utils.parseBody(request, updateBudgetPlansSchema);
        const updatedPlan = await budgetPlansService.update(ids, userId, input);
        return api.updated("Budget Plan", updatedPlan);
    } catch (error) {
        return api.error(error);
    }
}

export async function DELETE(_request: NextRequest, { params }: Context) {
    try {
        const userId = await requireUserId();
        const ids = utils.parseId((await params).id);
        await budgetPlansService.delete(ids, userId);
        return api.deleted("Budget Plan");
    } catch (error) {
        return api.error(error);
    }
}
