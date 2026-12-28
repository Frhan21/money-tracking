// Error yang pesannya aman ditampilkan ke user. Dilempar dari service atau route,
// lalu diubah menjadi response oleh api.error().
export class AppError extends Error {
    constructor(
        readonly status: number,
        message: string,
        readonly fields?: Record<string, string[] | undefined>,
    ) {
        super(message);
    }
}
