import { z } from "zod";
import { AppError } from "./app-error";

// Membaca dan memvalidasi input request. Kalau salah, melempar AppError yang ditangani api.error().
export const utils = {
    async parseBody<T extends z.ZodType>(request: Request, schema: T): Promise<z.output<T>> {
        const parsed = schema.safeParse(await request.json().catch(() => null));
        if (!parsed.success) {
            throw new AppError(400, "Input tidak valid", z.flattenError(parsed.error).fieldErrors);
        }
        return parsed.data;
    },

    // ID yang bukan UUID pasti tidak ada, jadi 404 tanpa perlu bertanya ke database.
    parseId(id: string) {
        if (!z.uuid().safeParse(id).success) throw new AppError(404, "Data tidak ditemukan");
        return id;
    },
};
