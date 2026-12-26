import { Prisma } from "@/app/generated/prisma/client";
import { categorySchema } from "@/lib/validation/category";
import { authOptions } from "@/server/service/auth/auth.config";
import { categoryService } from "@/server/service/category.service";
import { getServerSession } from "next-auth";
import { NextResponse, type NextRequest } from "next/server";
import z from "zod";

export async function GET() {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ error: "Autentikasi diperlukan" }, { status: 401 });
        }
        const categories = await categoryService.getAll(session.user.id);
        return NextResponse.json({ mesage: "Data Kategori berhasil didapatkan", data: categories }, { status: 201 });
    } catch (error) {
        if (error instanceof Error) {
            NextResponse.json(
                {
                    error: error.message,
                },
                { status: 404 },
            );
        }
    }
}

export async function POST(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ error: "Autentikasi diperlukan" }, { status: 401 });
        }

        const parsed = categorySchema.safeParse(await request.json().catch(() => null));
        if (!parsed.success) {
            const fields = z.flattenError(parsed.error).fieldErrors;
            return NextResponse.json({ error: { message: "Input tidak valid", fields } }, { status: 400 });
        }

        const category = await categoryService.createCategory(parsed.data, session.user.id);
        return NextResponse.json({ data: category }, { status: 201 });
    } catch (error) {
        // P2002: melanggar @@unique([userId, name, type])
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
            return NextResponse.json({ error: "Kategori sudah ada" }, { status: 409 });
        }
        throw error;
    }
}
