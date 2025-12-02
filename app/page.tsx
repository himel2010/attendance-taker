import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Suspense } from "react"
import { ConnectGoogleButton } from "@/components/connect-google-button"
import AddToSheet from "@/components/AddToSheet"
import { ThemeSwitcher } from "@/components/theme-switcher"
import { Spinner } from "@/components/ui/spinner"

import { Toaster } from "sonner"
import Link from "next/link"
import { Button } from "@/components/ui/button"

import ReactDOM from "react-dom"
import { QRCodeSVG } from "qrcode.react"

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

  const st = await supabase
    .from("ta_sheet_mappings")
    .select("*")
    .eq("user_id", data.user.id)
  console.log(st)
  const baseUrl = process.env.PRODUCTION_LINK
    ? process.env.PRODUCTION_LINK
    : "http:localhost:3000/"
  const attendanceUrl = `${baseUrl}attend?sheet=${st.data?.[0].sheet_id}&st=${st.data?.[0].st_initial}`

  return (
    <div className="flex flex-col justify justify-center items-center gap-4 p-5">
      <Toaster position="bottom-right" />
      <h1 className="text-2xl font-bold">Welcome, {user.name}!</h1>
      {st.data?.length === 0 ? (
        <Button>
          <Link href="/protected/st-info">Generate QR Code</Link>
        </Button>
      ) : (
        <>
          <ConnectGoogleButton isConnected={isGoogleConnected} />
          {isGoogleConnected && (
            <div className="relative bg-white p-4 rounded-lg">
              <QRCodeSVG
                id="qr-code-svg"
                value={attendanceUrl}
                size={256}
                level="H" // High error correction to allow for logo overlay
                includeMargin={true}
              />
              {/* ST Initial Overlay */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white px-3 py-2 font-black text-2xl">
                {st.data?.[0].st_initial}
              </div>
            </div>
          )}
        </>
      )}

      <ThemeSwitcher />
    </div>
  )
}

export default function ProtectedPage() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center items-center w-full h-screen">
          <Spinner className="size-8" />
        </div>
      }
    >
      <UserDetails />
    </Suspense>
  )
}
