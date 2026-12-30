import { api } from "@/lib/api-response";
import { utils } from "@/lib/api-utils";
import { budgetAllocationSchema } from "@/lib/validation/budget_allocations";
import { requireUserId } from "@/server/service/auth/require-user";
import { budgetAllocationService } from "@/server/service/budget_allocations.service";
import type { NextRequest } from "next/server";

export async function GET() {
    try {
        const userId = await requireUserId();
        const allocations = await budgetAllocationService.getAll(userId);
        return api.found("Budget Allocations", allocations);
    } catch (error) {
        return api.error(error);
    }
}

export async function POST(request: NextRequest) {
    try {
        const userId = await requireUserId();
        const input = await utils.parseBody(request, budgetAllocationSchema);
        const allocation = await budgetAllocationService.create(userId, input);
        return api.created("Budget Allocation", allocation);
    } catch (error) {
        return api.error(error);
    }
}
