import { AppError } from "@/lib/app-error";
import { userRepository } from "@/server/repository/user.repository";
import { getServerSession } from "next-auth";
import { authOptions } from "./auth.config";

// JWT tetap berlaku sampai kedaluwarsa walaupun user sudah dihapus, jadi user dicek lagi ke database.
export async function requireUserId() {
    const session = await getServerSession(authOptions);
    if (!session || !(await userRepository.isActive(session.user.id))) {
        throw new AppError(401, "Autentikasi diperlukan");
    }
    return session.user.id;
}
