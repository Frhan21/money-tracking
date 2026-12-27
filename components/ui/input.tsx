import { cn } from "cn";

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-lg border-2 border-input bg-card px-3 text-base text-card-foreground outline-hidden focus-visible:ring-3 focus-visible:ring-ring aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  );
}
