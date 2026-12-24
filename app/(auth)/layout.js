import { Logo, LogoMark } from "@/components/logo";

// Shared frame for /login and /register. The (auth) folder is not in the URL.
export default function AuthLayout({ children }) {
  return (
    <div className="grid flex-1 lg:grid-cols-2">
      <aside className="relative hidden overflow-hidden bg-primary p-12 text-primary-foreground lg:flex lg:flex-col lg:justify-center">
        <div className="absolute -right-24 -bottom-24 grid size-96 place-items-center rounded-full bg-accent">
          <LogoMark className="size-40 -translate-x-6 -translate-y-6 text-primary" />
        </div>
        <div className="relative max-w-md -translate-y-16">
          <h2 className="text-5xl leading-tight font-bold">Book a pickup. We take it from there.</h2>
          <p className="mt-4 text-lg">
            Tell us what you want to recycle, choose a time, and follow it until it is processed.
          </p>
        </div>
      </aside>

      <main className="flex flex-col items-center justify-center px-4 py-10 sm:px-6">
        <div className="w-full max-w-md">
          <Logo className="mb-8" />
          {children}
        </div>
      </main>
    </div>
  );
}
