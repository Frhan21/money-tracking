import { api } from "@/lib/api-response";
import { utils } from "@/lib/api-utils";
import { updateWalletSchema } from "@/lib/validation/wallet";
import { requireUserId } from "@/server/service/auth/require-user";
import { walletService } from "@/server/service/wallet.service";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Context) {
    try {
        const userId = await requireUserId();
        const id = utils.parseId((await params).id);
        return api.found("Wallet", await walletService.findById(id, userId));
    } catch (error) {
        return api.error(error);
    }
}

export async function PATCH(request: Request, { params }: Context) {
    try {
        const userId = await requireUserId();
        const id = utils.parseId((await params).id);
        const input = await utils.parseBody(request, updateWalletSchema);
        return api.updated("Wallet", await walletService.updateWallet(id, input, userId));
    } catch (error) {
        return api.error(error);
    }
}

export async function DELETE(_request: Request, { params }: Context) {
    try {
        const userId = await requireUserId();
        const id = utils.parseId((await params).id);
        await walletService.deleteWallet(id, userId);
        return api.deleted("Wallet");
    } catch (error) {
        return api.error(error);
    }
}
