"use client";

import { useMutation } from "@tanstack/react-query";
import axios, { isAxiosError } from "axios";
import { AtSign, IdCard, LockKeyhole, ShieldCheck, UserRound } from "lucide-react";
import { signIn } from "next-auth/react";
import { useLayoutEffect, useState } from "react";
import { z } from "zod";
import { getCallbackUrl } from "@/components/auth/callback-url";
import { Field } from "@/components/auth/field";
import { FormError } from "@/components/auth/form-error";
import { OAuthButtons } from "@/components/auth/oauth-buttons";
import { SubmitButton } from "@/components/auth/submit-button";
import { registerSchema, type RegisterInput } from "@/lib/validation/auth";

type FieldErrors = Partial<Record<keyof RegisterInput, string[]>>;

export function RegisterForm() {
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const register = useMutation({
    mutationFn: async (input: RegisterInput) => {
      await axios.post("/api/v1/auth/register", input);
      const { email, password } = input;
      // Akun sudah dibuat, jadi kegagalan di sini tidak boleh tampil sebagai gagal mendaftar.
      return signIn("credentials", { email, password, callbackUrl: getCallbackUrl(), redirect: false }).catch(() => undefined);
    },
    // Akun sudah dibuat; kalau login otomatis gagal, arahkan ke halaman masuk.
    onSuccess: (result) => window.location.assign(result?.ok && result.url ? result.url : "/login"),
    onError: (error) => {
      if (isAxiosError(error)) setFieldErrors(error.response?.data?.error?.fields ?? {});
    },
  });

  // State bertahan saat halaman disembunyikan Next; isian boleh tersisa, error lama jangan.
  const { reset } = register;
  useLayoutEffect(
    () => () => {
      setFieldErrors({});
      reset();
    },
    [reset]
  );

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    reset();
    const parsed = registerSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget)));
    const errors: FieldErrors = parsed.success ? {} : z.flattenError(parsed.error).fieldErrors;
    setFieldErrors(errors);
    // Pindahkan fokus agar pembaca layar membacakan error lewat aria-describedby.
    [...event.currentTarget.querySelectorAll("input")].find((input) => input.name in errors)?.focus();
    if (parsed.success) register.mutate(parsed.data);
  }

  const busy = register.isPending || register.isSuccess;
  const formError =
    register.error &&
    ((isAxiosError(register.error) && register.error.response?.data?.error?.message) || "Gagal mendaftar. Coba lagi.");

  return (
    <>
      <h1 className="text-2xl font-bold">Buat akun baru</h1>
      <FormError message={formError || undefined} />
      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Field required name="name" label="Nama" icon={UserRound} autoComplete="name" error={fieldErrors.name?.[0]} />
        <Field required name="username" label="Username" icon={IdCard} autoComplete="username" autoCapitalize="none" error={fieldErrors.username?.[0]} />
        <Field required name="email" label="Email" icon={AtSign} type="email" autoComplete="email" error={fieldErrors.email?.[0]} />
        <Field
          required
          name="password"
          label="Password"
          icon={LockKeyhole}
          type="password"
          autoComplete="new-password"
          hint="Minimal 6 karakter, berisi huruf dan angka."
          error={fieldErrors.password?.[0]}
        />
        <Field required name="confirmPassword" label="Konfirmasi password" icon={ShieldCheck} type="password" autoComplete="new-password" error={fieldErrors.confirmPassword?.[0]} />
        <SubmitButton busy={busy}>Daftar</SubmitButton>
      </form>
      <OAuthButtons />
    </>
  );
}
