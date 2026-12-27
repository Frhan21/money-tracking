import { ArrowRight, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SubmitButton({ busy, children }: { busy: boolean; children: string }) {
  return (
    <Button type="submit" size="lg" disabled={busy}>
      {busy ? "Memproses..." : children}
      {busy ? (
        <LoaderCircle aria-hidden className="animate-spin" />
      ) : (
        <ArrowRight aria-hidden className="transition-transform duration-200 group-hover/button:translate-x-1" />
      )}
    </Button>
  );
}
