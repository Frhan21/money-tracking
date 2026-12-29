import { expect, test } from "bun:test";
import { z } from "zod";
import { utils } from "./api-utils";
import { AppError } from "./app-error";

const schema = z.object({ name: z.string().min(1, "Minimal 1 karakter") });
const post = (body: string) => new Request("http://localhost", { method: "POST", body });

test("parseBody mengembalikan data yang sudah divalidasi", async () => {
    expect(await utils.parseBody(post('{"name":"BCA","userId":"orang-lain"}'), schema)).toEqual({ name: "BCA" });
});

test("parseBody menolak input salah dan JSON rusak dengan 400", async () => {
    const invalid = await utils.parseBody(post('{"name":""}'), schema).catch((error) => error);
    expect(invalid).toBeInstanceOf(AppError);
    expect(invalid).toMatchObject({
        status: 400,
        message: "Input tidak valid",
        fields: { name: ["Minimal 1 karakter"] },
    });

    const broken = await utils.parseBody(post("{rusak"), schema).catch((error) => error);
    expect(broken).toBeInstanceOf(AppError);
    expect(broken.status).toBe(400);
});

test("parseId menerima UUID dan menolak selainnya dengan 404", () => {
    const id = "3f2504e0-4f89-41d3-9a0c-0305e82c3301";
    expect(utils.parseId(id)).toBe(id);

    try {
        utils.parseId("bukan-uuid");
        expect.unreachable();
    } catch (error) {
        expect(error).toMatchObject({ status: 404, message: "Data tidak ditemukan" });
    }
});
