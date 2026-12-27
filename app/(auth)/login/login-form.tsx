"use client";

import { useMutation } from "@tanstack/react-query";
import { AtSign, LockKeyhole } from "lucide-react";
import { signIn } from "next-auth/react";
import { useLayoutEffect, useState } from "react";
import { z } from "zod";
import { getCallbackUrl } from "@/components/auth/callback-url";
import { Field } from "@/components/auth/field";
import { FormError } from "@/components/auth/form-error";
import { OAuthButtons } from "@/components/auth/oauth-buttons";
import { SubmitButton } from "@/components/auth/submit-button";
import { loginSchema, type LoginInput } from "@/lib/validation/auth";

type FieldErrors = Partial<Record<keyof LoginInput, string[]>>;

export function LoginForm({ redirectError }: { redirectError: React.ReactNode }) {
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [attempted, setAttempted] = useState(false);

  const login = useMutation({
    mutationFn: async (input: LoginInput) => {
      const result = await signIn("credentials", { ...input, callbackUrl: getCallbackUrl(), redirect: false }).catch(() => undefined);
      if (!result?.ok || !result.url) {
        // Hanya CredentialsSignin yang berarti kredensial salah; selain itu server atau jaringan.
        throw new Error(result?.error === "CredentialsSignin" ? "Email atau password salah" : "Gagal masuk. Coba lagi.");
      }
      return result.url;
    },
    // url sudah disaring NextAuth (hanya origin sendiri), jadi aman dari open redirect.
    onSuccess: (url) => window.location.assign(url),
  });

  // State bertahan saat halaman disembunyikan Next; isian boleh tersisa, error lama jangan.
  const { reset } = login;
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
    setAttempted(true);
    const parsed = loginSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget)));
    const errors: FieldErrors = parsed.success ? {} : z.flattenError(parsed.error).fieldErrors;
    setFieldErrors(errors);
    // Pindahkan fokus agar pembaca layar membacakan error lewat aria-describedby.
    [...event.currentTarget.querySelectorAll("input")].find((input) => input.name in errors)?.focus();
    if (parsed.success) login.mutate(parsed.data);
  }

  const busy = login.isPending || login.isSuccess;

  return (
    <>
      <h1 className="text-2xl font-bold">Masuk ke akunmu</h1>
      {!attempted && redirectError}
      <FormError message={login.error?.message} />
      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Field required name="email" label="Email" icon={AtSign} type="email" autoComplete="email" error={fieldErrors.email?.[0]} />
        <Field required name="password" label="Password" icon={LockKeyhole} type="password" autoComplete="current-password" error={fieldErrors.password?.[0]} />
        <SubmitButton busy={busy}>Masuk</SubmitButton>
      </form>
      <OAuthButtons />
    </>
  );
}
