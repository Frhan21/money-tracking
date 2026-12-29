import { api } from "@/lib/api-response";
import { utils } from "@/lib/api-utils";
import { categorySchemaUpdate } from "@/lib/validation/category";
import { requireUserId } from "@/server/service/auth/require-user";
import { categoryService } from "@/server/service/category.service";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Context) {
    try {
        const userId = await requireUserId();
        const id = utils.parseId((await params).id);
        return api.found("Kategori", await categoryService.findById(id, userId));
    } catch (error) {
        return api.error(error);
    }
}

export async function PATCH(request: Request, { params }: Context) {
    try {
        const userId = await requireUserId();
        const id = utils.parseId((await params).id);
        const input = await utils.parseBody(request, categorySchemaUpdate);
        return api.updated("Kategori", await categoryService.updateCategory(id, input, userId));
    } catch (error) {
        return api.error(error);
    }
}

export async function DELETE(_request: Request, { params }: Context) {
    try {
        const userId = await requireUserId();
        const id = utils.parseId((await params).id);
        await categoryService.deleteCategory(id, userId);
        return api.deleted("Kategori");
    } catch (error) {
        return api.error(error);
    }
}
