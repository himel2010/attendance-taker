import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Suspense } from "react"
import { ConnectGoogleButton } from "@/components/connect-google-button"

import { ThemeSwitcher } from "@/components/theme-switcher"
import { Spinner } from "@/components/ui/spinner"

import { Toaster } from "sonner"
import Link from "next/link"
import { Button } from "@/components/ui/button"

import { LogoutButton } from "@/components/logout-button"
import QRBox from "@/components/qr-box"
import SaveStudent from "@/components/SaveStudent"

async function UserDetails() {
  //searching params for checking if they came from the login page

  //getting the user information from the database
  const supabase = await createClient()
  const { data, error } = await supabase.auth.getUser()

  //if no user they will be redirected to the login page
  if (error || !data?.user) {
    redirect("/auth/login")
  }

  //check if they came from the login page right now
  const user = data?.user?.user_metadata

  // Check if user has connected Google
  const [tokenResult, st] = await Promise.all([
    supabase
      .from("user_google_tokens")
      .select("user_id")
      .eq("user_id", data.user.id)
      .single(),
    supabase.from("ta_sheet_mappings").select("*").eq("user_id", data.user.id),
  ])
  console.log(st)
  console.log("token: ", tokenResult)

  const isGoogleConnected = !!tokenResult.data
  const stData = st?.data?.[0]
  const hasSheetMapping = (st.data?.length ?? 0) > 0
  const stconnected = stData?.connected
  const baseUrl = process.env.PRODUCTION_LINK
    ? process.env.PRODUCTION_LINK
    : "http://localhost:3000/"
  const attendanceUrl = hasSheetMapping
    ? `${baseUrl}attend?sheet=${stData?.sheet_id}&st=${stData?.st_initial}`
    : null

  return (
    <div className="w-screen h-screen flex flex-col justify justify-center items-center gap-4 p-5">
      <Toaster position="bottom-right" />

      {!hasSheetMapping && (
        <Button>
          <Link href="/protected/st-info">Generate QR Code</Link>
        </Button>
      )}

      {hasSheetMapping && !stconnected && (
        <p className="text-center">
          Please check back later for when you are confirmed
          <br />
          You will be notified through a mail as well as the messenger group
        </p>
      )}

      {hasSheetMapping && stconnected && !isGoogleConnected && (
        <div className="text-center p-5 gap-4 flex flex-col">
          <p>Connect google sheets to generate your QR code.</p>
          <ConnectGoogleButton isConnected={isGoogleConnected} />
        </div>
      )}

      {hasSheetMapping && stconnected && isGoogleConnected && attendanceUrl && (
        <div className="flex flex-col justify-center items-center">
          <div className="relative bg-[var(--background)] p-4 rounded-lg">
            <QRBox url={attendanceUrl} label={st.data?.[0]?.st_initial} />
          </div>
          <div className="flex flex-col justify-center items-center gap-5">
            <div className="border-2 p-2 rounded-md border-[var(--secondary)]">
              <p className="text-sm">
                <strong>Attendance URL:</strong> {attendanceUrl}
              </p>
            </div>
            <div className="flex gap-5">
              <Button>
                <Link href="/protected/st-info">Generate new QR Code</Link>
              </Button>
              <SaveStudent sheetId={stData?.sheet_id} st={stData?.st_initial} />
            </div>
          </div>
        </div>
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
