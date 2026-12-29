import { api } from "@/lib/api-response";
import { utils } from "@/lib/api-utils";
import { registerSchema } from "@/lib/validation/auth";
import { register } from "@/server/service/auth/auth.service";

export async function POST(request: Request) {
    try {
        const input = await utils.parseBody(request, registerSchema);
        return api.created("Akun", await register(input));
    } catch (error) {
        return api.error(error);
    }
}
