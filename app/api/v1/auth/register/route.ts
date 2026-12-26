import { registerSchema } from "@/lib/validation/auth";
import { register } from "@/server/service/auth/auth.service";
import z from "zod";

export async function POST(request: Request) {
    try {
        const parsed = registerSchema.safeParse(await request.json().catch(() => null));
        if (!parsed.success) {
            const fields = z.flattenError(parsed.error).fieldErrors;
            return Response.json({ error: { message: "Input tidak valid", fields } }, { status: 400 });
        } // <- if ditutup di sini

        return Response.json({ data: await register(parsed.data) }, { status: 201 });
    } catch (error) {
        if (error instanceof Error && error.message.endsWith("sudah terdaftar")) {
            return Response.json({ error: { message: error.message } }, { status: 409 });
        }
        throw error; // <- error lain diteruskan
    }
}
