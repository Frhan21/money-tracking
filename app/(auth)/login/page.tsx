import type { Metadata } from "next";
import { Suspense } from "react";
import { FormError } from "@/components/auth/form-error";
import { FormTransition } from "@/components/auth/form-transition";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Masuk | MoneyPlan" };

const errorMessages: Record<string, string> = {
  AccountExists: "Email ini sudah terdaftar dengan cara login lain. Masuk memakai cara yang dulu dipakai.",
  AccessDenied: "Login ditolak. Pastikan email akunmu sudah diverifikasi.",
};

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <FormTransition>
      <LoginForm
        // Hanya pesan ini yang menunggu searchParams; form langsung tampil.
        redirectError={
          <Suspense>
            <RedirectError searchParams={searchParams} />
          </Suspense>
        }
      />
    </FormTransition>
  );
}

async function RedirectError({ searchParams }: Pick<PageProps<"/login">, "searchParams">) {
  const { error } = await searchParams;
  if (typeof error !== "string") return null;

  return <FormError message={errorMessages[error] ?? "Login gagal. Coba lagi."} />;
}
