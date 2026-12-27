import { ViewTransition } from "react";

const types = { "auth-forward": "auth-forward", "auth-back": "auth-back", default: "none" };

// Harus dipasang di page, bukan layout: layout tidak dipasang ulang saat pindah halaman.
export function FormTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter={types} exit={types} default="none">
      <div className="auth-form flex flex-col gap-4">{children}</div>
    </ViewTransition>
  );
}
