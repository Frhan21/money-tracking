"use client";

import { CircleAlert, Eye, EyeOff, type LucideIcon } from "lucide-react";
import { useId, useLayoutEffect, useState } from "react";
import { cn } from "cn";
import { Input } from "@/components/ui/input";

type FieldProps = React.ComponentProps<"input"> & {
  name: string;
  label: string;
  icon: LucideIcon;
  hint?: string;
  error?: string;
};

export function Field({ label, icon: Icon, hint, error, type, ...props }: FieldProps) {
  const [revealed, setRevealed] = useState(false);
  // State bertahan saat halaman disembunyikan Next; password jangan tetap terbuka saat kembali.
  useLayoutEffect(() => () => setRevealed(false), []);

  const isPassword = type === "password";
  // Next menyimpan halaman sebelumnya tersembunyi di DOM, jadi id dari `name` bisa dobel.
  const id = useId();
  const noteId = `${id}-note`;
  const note = error ?? hint;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-bold">
        {label}
      </label>
      <div data-password={isPassword || undefined} className="group/field relative">
        <Input
          id={id}
          type={isPassword && revealed ? "text" : type}
          aria-invalid={!!error}
          aria-describedby={note ? noteId : undefined}
          className={cn("pl-14 transition-shadow duration-200", isPassword && "pr-12")}
          {...props}
        />
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-y-0 left-0 grid w-11 place-items-center rounded-l-lg border-2 border-input transition-colors duration-200",
            error
              ? "bg-expense text-[#111111]"
              : "bg-muted text-foreground group-focus-within/field:bg-primary group-focus-within/field:text-primary-foreground"
          )}
        >
          <Icon className="size-5" />
        </span>
        {isPassword && (
          <button
            type="button"
            aria-label={revealed ? `Sembunyikan ${label.toLowerCase()}` : `Tampilkan ${label.toLowerCase()}`}
            // Fokus tetap di input agar keyboard ponsel tidak menutup.
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => setRevealed(!revealed)}
            className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-lg outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
          >
            {revealed ? <EyeOff aria-hidden className="size-5" /> : <Eye aria-hidden className="size-5" />}
          </button>
        )}
      </div>
      {note && (
        // Warna --destructive terlalu pucat untuk teks, jadi error ditandai ikon dan huruf tebal.
        <p
          key={note}
          id={noteId}
          className={
            error
              ? "flex animate-in items-center gap-1 text-sm font-bold duration-200 fade-in slide-in-from-top-1"
              : "text-sm text-muted-foreground"
          }
        >
          {error && <CircleAlert aria-hidden className="size-4 shrink-0" />}
          {note}
        </p>
      )}
    </div>
  );
}
