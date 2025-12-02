import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Suspense } from "react"
import { ConnectGoogleButton } from "@/components/connect-google-button"
import AddToSheet from "@/components/AddToSheet"
import { ThemeSwitcher } from "@/components/theme-switcher"

async function UserDetails() {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.getUser()

  if (error || !data?.user) {
    redirect("/auth/login")
  }

  // Check if user has connected Google
  const { data: tokenData } = await supabase
    .from("user_google_tokens")
    .select("user_id")
    .eq("user_id", data.user.id)
    .single()

  const user = data?.user?.user_metadata

  const isGoogleConnected = !!tokenData

  return (
    <div className="flex flex-col justify justify-center items-center gap-4 p-5">
      <h1 className="text-2xl font-bold">Welcome, {user.name}!</h1>

      <h2 className="text-lg font-semibold mb-2">Google Sheets Access</h2>
      <ConnectGoogleButton isConnected={isGoogleConnected} />
      {isGoogleConnected && <AddToSheet />}
      <ThemeSwitcher />
    </div>
  )
}

export default function ProtectedPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <UserDetails />
    </Suspense>
  )
}
