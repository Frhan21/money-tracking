import { expect, spyOn, test } from "bun:test";
import { z } from "zod";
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

const schema = z.object({ name: z.string().min(1, "Minimal 1 karakter") });
const post = (body: string) => new Request("http://localhost", { method: "POST", body });

test("parseBody mengembalikan data yang sudah divalidasi", async () => {
    expect(await api.parseBody(post('{"name":"BCA","userId":"orang-lain"}'), schema)).toEqual({ name: "BCA" });
});

test("parseBody menolak input salah dan JSON rusak dengan 400", async () => {
    const invalid = await api.parseBody(post('{"name":""}'), schema).catch((error) => error);
    expect(invalid).toBeInstanceOf(AppError);
    expect(invalid).toMatchObject({
        status: 400,
        message: "Input tidak valid",
        fields: { name: ["Minimal 1 karakter"] },
    });

    const broken = await api.parseBody(post("{rusak"), schema).catch((error) => error);
    expect(broken).toBeInstanceOf(AppError);
    expect(broken.status).toBe(400);
});

test("parseId menerima UUID dan menolak selainnya dengan 404", () => {
    const id = "3f2504e0-4f89-41d3-9a0c-0305e82c3301";
    expect(api.parseId(id)).toBe(id);

    try {
        api.parseId("bukan-uuid");
        expect.unreachable();
    } catch (error) {
        expect(error).toMatchObject({ status: 404, message: "Data tidak ditemukan" });
    }
});
