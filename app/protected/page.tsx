import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Suspense } from "react"
import { ConnectGoogleButton } from "@/components/connect-google-button"
import AddToSheet from "./AddToSheet"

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

  const isGoogleConnected = !!tokenData

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">
        Welcome, {data.user.user_metadata.name}!
      </h1>

      <div className="border rounded-lg p-4">
        <h2 className="text-lg font-semibold mb-2">Google Sheets Access</h2>
        <ConnectGoogleButton isConnected={isGoogleConnected} />
        // Add this after the ConnectGoogleButton
        {isGoogleConnected && (
          <div className="border rounded-lg p-4 mt-4">
            <h2 className="text-lg font-semibold mb-2">Test Sheet Write</h2>
            <AddToSheet />
          </div>
        )}
      </div>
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
