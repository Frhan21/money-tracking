import { AuthTabs } from "@/components/auth/auth-tabs";
import { Hero } from "@/components/auth/hero";
import { Providers } from "./providers";
import "./auth.css";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="auth-scene flex flex-1 flex-col overflow-clip bg-primary lg:grid lg:grid-cols-2">
      <Hero />
      <main className="auth-sheet relative z-10 flex flex-1 flex-col items-center rounded-t-lg border-t-2 bg-card px-6 pt-5 pb-5 text-card-foreground lg:rounded-none lg:border-t-0 lg:border-l-2 lg:pt-[7vh]">
        <div className="flex w-full max-w-sm flex-col gap-5">
          <AuthTabs />
          <Providers>{children}</Providers>
        </div>
      </main>
    </div>
  );
}
