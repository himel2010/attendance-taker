import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Suspense } from "react"
import { ConnectGoogleButton } from "@/components/connect-google-button"

import { ThemeSwitcher } from "@/components/theme-switcher"
import { Spinner } from "@/components/ui/spinner"

import { Toaster } from "sonner"
import Link from "next/link"
import { Button } from "@/components/ui/button"

import { QRCodeSVG } from "qrcode.react"
import { LogoutButton } from "@/components/logout-button"
import QRBox from "@/components/qr-box"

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
            <div className="flex flex-col justify-center items-center">
              <div className="relative bg-[var(--background)] p-4 rounded-lg">
                <QRBox url={attendanceUrl} label={st.data?.[0].st_initial} />
              </div>
              <div className="flex flex-col justify-center items-center gap-5">
                <div className="border-2 p-2 rounded-md border-[var(--secondary)]">
                  <p>
                    <strong>Attendance URL:</strong> {attendanceUrl}
                  </p>
                </div>

                <Button>
                  <Link href="/protected/st-info">Generate new QR Code</Link>
                </Button>
              </div>
            </div>
          )}
        </>
      )}
      <LogoutButton />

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
