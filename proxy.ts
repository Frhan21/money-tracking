export { default } from "next-auth/middleware";

export const config = {
    // semua halaman dilindungi, KECUALI yang disebut di sini
    matcher: ["/((?!api|login|register|_next/static|_next/image|.*\\.(?:ico|png|jpg|svg)$).*)"],
};
