import { AppError } from "@/lib/app-error";
import type { LoginInput, RegisterInput } from "@/lib/validation/auth";
import type { User } from "@/server/dto/user.dto";
import { userRepository } from "@/server/repository/user.repository";
import bcrypt from "bcryptjs";

const BCRYPT_HASH = 12;

export const hashPassword = (password: string) => {
    return bcrypt.hash(password, BCRYPT_HASH);
};

export const verifyPassword = (password: string, passwordHash: string) => {
    return bcrypt.compare(password, passwordHash);
};

// Register user jika tidak ingin menggunakan Oauth
export const register = async (input: RegisterInput): Promise<User> => {
    const [byEmail, byUser] = await Promise.all([
        userRepository.findByEmail(input.email),
        userRepository.findByUsername(input.username),
    ]);

    if (byEmail) {
        throw new AppError(409, "Email sudah terdaftar");
    }

    if (byUser) {
        throw new AppError(409, "Username sudah terdaftar");
    }

    const password = await hashPassword(input.password);
    const user = await userRepository.createUser({
        email: input.email,
        username: input.username,
        passwordHash: password,
        name: input.name,
    });

    return user;
};

export const login = async ({ email, password }: LoginInput) => {
    const user = await userRepository.findByEmail(email);
    if (!user?.passwordHash) return null;

    if (!(await verifyPassword(password, user.passwordHash))) return null;

    return { id: user.id, name: user.name, email: user.email };
};

export const loginOAuth = async (provider: string, providerAccountId: string, email: string, name?: string | null) => {
    if (await userRepository.findByAccount(provider, providerAccountId)) return true;

    // email sudah dipakai akaun lain, tolak dan jangan dibolehkan gabung
    if (await userRepository.findByEmail(email)) return false;

    const username = `${email.split("@")[0]}_${crypto.randomUUID().slice(0, 6)}`;
    await userRepository.createOAuthUser({ email, username, name: name ?? username }, provider, providerAccountId);
    return true;
};
