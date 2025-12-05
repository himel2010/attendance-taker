import { EnvVarWarning } from "@/components/env-var-warning"
import { AuthButton } from "@/components/auth-button"
import { ThemeSwitcher } from "@/components/theme-switcher"
import { hasEnvVars } from "@/lib/utils"

import { Suspense } from "react"
import { LogoutButton } from "@/components/logout-button"
import { Toaster } from "sonner"

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center gap-10"
      suppressHydrationWarning
    >
      <Toaster />
      <div className="max-w-5xl">{children}</div>
      <footer className="min-h-full text-end flex-col flex gap-5">
        <LogoutButton />
        <ThemeSwitcher />
      </footer>
    </main>
  )
}
