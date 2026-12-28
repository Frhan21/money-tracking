import { api } from "@/lib/api-response";
import { walletSchema } from "@/lib/validation/wallet";
import { requireUserId } from "@/server/service/auth/require-user";
import { walletService } from "@/server/service/wallet.service";

export async function GET() {
    try {
        const userId = await requireUserId();
        return api.found("Wallet", await walletService.getAll(userId));
    } catch (error) {
        return api.error(error);
    }
}

export async function POST(request: Request) {
    try {
        const userId = await requireUserId();
        const input = await api.parseBody(request, walletSchema);
        return api.created("Wallet", await walletService.createWallet(input, userId));
    } catch (error) {
        return api.error(error);
    }
}
