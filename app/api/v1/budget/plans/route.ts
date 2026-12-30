import { api } from "@/lib/api-response";
import { utils } from "@/lib/api-utils";
import { budgetPlanSchema } from "@/lib/validation/budget_plans";
import { requireUserId } from "@/server/service/auth/require-user";
import { budgetPlansService } from "@/server/service/budget_plans.service";
import type { NextRequest } from "next/server";

export async function GET() {
    try {
        const userId = await requireUserId();
        const plans = await budgetPlansService.getAll(userId);
        return api.found("Budget Plans", plans);
    } catch (error) {
        return api.error(error);
    }
}

export async function POST(request: NextRequest) {
    try {
        const userId = await requireUserId();
        const input = await utils.parseBody(request, budgetPlanSchema);
        const res = await budgetPlansService.create(userId, input);
        return api.created("Budget Plans", res);
    } catch (error) {
        return api.error(error);
    }
}
