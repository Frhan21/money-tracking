// Dibaca saat tombol ditekan, jadi form tidak perlu menunggu searchParams. Asal URL disaring NextAuth.
export const getCallbackUrl = () => new URLSearchParams(window.location.search).get("callbackUrl") ?? "/";
