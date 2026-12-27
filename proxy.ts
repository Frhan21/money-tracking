import { withAuth } from "next-auth/middleware";

// Harus bernama `proxy` atau default export langsung agar dikenali analisis build Next 16.
// `pages` harus sama dengan authOptions.pages.
export const proxy = withAuth({ pages: { signIn: "/login" } });

export const config = {
    // semua halaman dilindungi, KECUALI yang disebut di sini
    matcher: ["/((?!api|login|register|_next/static|_next/image|.*\\.(?:ico|png|jpg|svg)$).*)"],
};
