import { expect, spyOn, test } from "bun:test";
import { Prisma } from "@/app/generated/prisma/client";
import { api } from "./api-response";
import { AppError } from "./app-error";

test("response sukses berisi message dan data dengan status yang sesuai", async () => {
    const data = { id: "1" };

    const found = api.found("Wallet", data);
    expect(found.status).toBe(200);
    expect(await found.json()).toEqual({ message: "Wallet berhasil didapatkan", data });

    const created = api.created("Wallet", data);
    expect(created.status).toBe(201);
    expect(await created.json()).toEqual({ message: "Wallet berhasil dibuat", data });

    const updated = api.updated("Wallet", data);
    expect(updated.status).toBe(200);
    expect(await updated.json()).toEqual({ message: "Wallet berhasil diperbarui", data });

    const deleted = api.deleted("Wallet");
    expect(deleted.status).toBe(200);
    expect(await deleted.json()).toEqual({ message: "Wallet berhasil dihapus", data: null });
});

test("AppError memakai status, pesan, dan fields miliknya", async () => {
    const response = api.error(new AppError(400, "Input tidak valid", { name: ["Minimal 1 karakter"] }));
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({
        error: { message: "Input tidak valid", fields: { name: ["Minimal 1 karakter"] } },
    });
});

test("error Prisma yang dikenal menjadi 409 dan 404", async () => {
    const prismaError = (code: string) =>
        new Prisma.PrismaClientKnownRequestError("detail internal", { code, clientVersion: "7" });

    const duplicate = api.error(prismaError("P2002"));
    expect(duplicate.status).toBe(409);
    expect(await duplicate.json()).toEqual({ error: { message: "Data sudah ada" } });

    const missing = api.error(prismaError("P2025"));
    expect(missing.status).toBe(404);
    expect(await missing.json()).toEqual({ error: { message: "Data tidak ditemukan" } });
});

test("error tak dikenal dicatat di log dan pesan aslinya tidak bocor", async () => {
    const log = spyOn(console, "error").mockImplementation(() => {});
    const cause = new Error("password database salah");

    const response = api.error(cause);
    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ error: { message: "Terjadi kesalahan pada server" } });
    expect(log).toHaveBeenCalledWith(cause);

    log.mockRestore();
});
