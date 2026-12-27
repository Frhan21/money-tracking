import { loginSchema } from "@/lib/validation/auth";
import { userRepository } from "@/server/repository/user.repository";
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GithubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import { login, loginOAuth } from "./auth.service";

export type SessionMode = "verify" | "rotate";

export const authOptions: NextAuthOptions = {
    session: { strategy: "jwt", maxAge: 7 * 24 * 60 * 60 },
    pages: { signIn: "/login", error: "/login" },
    providers: [
        GoogleProvider({
            clientId: process.env.OAUTH_GOOGLE_ID!,
            clientSecret: process.env.OAUTH_GOOGLE_SECRET!,
        }),
        GithubProvider({
            clientId: process.env.OAUTH_GITHUB_ID!,
            clientSecret: process.env.OAUTH_GITHUB_SECRET!,
        }),
        CredentialsProvider({
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                const parsed = loginSchema.safeParse(credentials);
                return parsed.success ? login(parsed.data) : null;
            },
        }),
    ],

    callbacks: {
        async signIn({ user, account, profile }) {
            if (!account || account.provider === "credentials") return true;

            if (!user.email) return false;
            // Google: tolak email yang belum diverifikasi
            if (account.provider === "google" && !(profile as { email_verified?: boolean }).email_verified)
                return false;

            const allowed = await loginOAuth(account.provider, account.providerAccountId, user.email, user.name);
            return allowed || "/login?error=AccountExists";
        },
        async jwt({ token, user, account }) {
            if (account) {
                token.userId =
                    account.provider === "credentials"
                        ? user.id
                        : (await userRepository.findByAccount(account.provider, account.providerAccountId))!.userId;
            }

            return token;
        },
        session({ session, token }) {
            session.user.id = token.userId;
            return session;
        },
    },
};
