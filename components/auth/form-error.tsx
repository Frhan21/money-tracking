import { TriangleAlert } from "lucide-react";

export function FormError({ message }: { message?: string }) {
  if (!message) return null;

  return (
    <p
      role="alert"
      className="flex animate-in items-center gap-2 rounded-lg border-2 bg-expense p-3 text-sm font-bold text-[#111111] duration-200 fade-in slide-in-from-top-2"
    >
      <TriangleAlert aria-hidden className="size-5 shrink-0" />
      {message}
    </p>
  );
}
