import { api } from "@/lib/api-response";
import { utils } from "@/lib/api-utils";
import { categorySchema } from "@/lib/validation/category";
import { requireUserId } from "@/server/service/auth/require-user";
import { categoryService } from "@/server/service/category.service";

export async function GET() {
    try {
        const userId = await requireUserId();
        return api.found("Kategori", await categoryService.getAll(userId));
    } catch (error) {
        return api.error(error);
    }
}

export async function POST(request: Request) {
    try {
        const userId = await requireUserId();
        const input = await utils.parseBody(request, categorySchema);
        return api.created("Kategori", await categoryService.createCategory(input, userId));
    } catch (error) {
        return api.error(error);
    }
}
