import { Suspense } from "react";
import { GripVertical, ShieldCheck, Smartphone } from "lucide-react";
import Logo from "@/components/layout/Logo";
import ThemeToggle from "@/components/layout/ThemeToggle";
import Hero from "./Hero";
import Showcase from "./Showcase";

const points = [
  { name: "Drag and drop", icon: GripVertical },
  { name: "Works on phone", icon: Smartphone },
  { name: "Private to you", icon: ShieldCheck },
];

const FormSkeleton = () => {
  return (
    <div className="flex w-full max-w-[400px] flex-col gap-4 rounded-3xl p-8 neu-lg">
      <div className="mx-auto h-6 w-48 animate-pulse rounded-lg bg-foreground/8" />
      <div className="mx-auto mb-3 h-4 w-60 animate-pulse rounded-lg bg-foreground/8" />
      <div className="h-10 animate-pulse rounded-xl neu-sm" />
      <div className="h-10 animate-pulse rounded-xl neu-inset" />
      <div className="h-10 animate-pulse rounded-xl bg-primary/40" />
    </div>
  );
};

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="auth_main relative grid min-h-dvh overflow-hidden lg:grid-cols-[1.1fr_1fr]">
      {/* Brand, inside one big raised panel */}
      <section className="auth_brand relative m-3 flex flex-col gap-8 rounded-[30px] px-5 py-6 neu-lg sm:m-5 sm:px-9 sm:py-8 lg:m-6 lg:justify-between lg:gap-10 lg:rounded-[40px] lg:px-12 lg:py-10">
        <div className="flex items-center justify-between">
          <Logo />
          <div className="lg:hidden">
            <ThemeToggle />
          </div>
        </div>

        <Hero />

        <div className="hidden pr-6 lg:block">
          <Showcase />
        </div>

        <ul className="hidden flex-wrap gap-3 lg:flex">
          {points.map((item) => (
            <li
              key={item.name}
              className="flex items-center gap-2 rounded-full px-3.5 py-2 text-[12.5px] font-semibold text-muted-foreground neu-sm"
            >
              <item.icon className="size-3.5 text-primary" aria-hidden />
              {item.name}
            </li>
          ))}
        </ul>
      </section>

      {/* Clerk form */}
      <section className="auth_form relative isolate flex flex-col items-center px-4 pt-4 pb-14 lg:justify-center lg:py-10">
        <div className="absolute top-8 right-10 hidden lg:block">
          <ThemeToggle />
        </div>
        {/* Soft pressed circle behind the form */}
        <span
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-1/2 -z-10 hidden size-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full neu-inset lg:block xl:size-[620px]"
        />
        {/* Clerk reads the url, so the form streams in */}
        <Suspense fallback={<FormSkeleton />}>{children}</Suspense>
      </section>
    </main>
  );
};

export default AuthLayout;
