import { Prisma } from "@/app/generated/prisma/client";
import { AppError } from "./app-error";

export const api = {
    found(label: string, data: unknown) {
        return success(`${label} berhasil didapatkan`, data);
    },

    created(label: string, data: unknown) {
        return success(`${label} berhasil dibuat`, data, 201);
    },

    updated(label: string, data: unknown) {
        return success(`${label} berhasil diperbarui`, data);
    },

    deleted(label: string) {
        return success(`${label} berhasil dihapus`, null);
    },

    error(error: unknown) {
        const { status, message, fields } = toAppError(error);
        return Response.json({ error: { message, fields } }, { status });
    },
};

function success(message: string, data: unknown, status = 200) {
    return Response.json({ message, data }, { status });
}

function toAppError(error: unknown): AppError {
    if (error instanceof AppError) return error;

    if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === "P2002") return new AppError(409, "Data sudah ada"); // melanggar @unique
        if (error.code === "P2025") return new AppError(404, "Data tidak ditemukan"); // baris tidak ada
    }

    // Detailnya cukup di log server, jangan dikirim ke client.
    console.error(error);
    return new AppError(500, "Terjadi kesalahan pada server");
}
