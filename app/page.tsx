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
    <div className="min-h-screen w-full flex flex-col items-center justify-center px-4 py-6 overflow-x-hidden">
      <Toaster position="bottom-right" />

      {/* Main content wrapper */}
      <div
        className="
  w-full 
  max-w-sm           /* mobile width */
  sm:max-w-md        /* tablet width */
  md:max-w-lg        /* desktop width */
  lg:max-w-xl        
  xl:max-w-2xl       /* wide desktop */
  flex flex-col 
  items-center 
  gap-6 
  mx-auto
"
      >
        {!hasSheetMapping && (
          <Button className="w-full">
            <Link href="/protected/st-info" className="w-full text-center">
              Generate QR Code
            </Link>
          </Button>
        )}

        {hasSheetMapping && !stconnected && (
          <p className="text-center text-sm leading-5">
            Please check back later for when you are confirmed.
            <br />
            You will be notified by email and in the messenger group.
          </p>
        )}

        {hasSheetMapping && stconnected && !isGoogleConnected && (
          <div className="w-full flex flex-col items-center text-center gap-4">
            <p className="text-sm">
              Connect Google Sheets to generate your QR code.
            </p>
            <ConnectGoogleButton isConnected={isGoogleConnected} />
          </div>
        )}

        {hasSheetMapping &&
          stconnected &&
          isGoogleConnected &&
          attendanceUrl && (
            <div className="w-full flex flex-col items-center gap-6">
              {/* QR Code Box */}
              <div className="bg-[var(--background)] p-4 rounded-lg w-full max-w-[90vw] flex justify-center">
                <QRBox url={attendanceUrl} label={stData?.st_initial} />
              </div>

              {/* URL display */}
              <div className="w-full border p-3 rounded-md border-[var(--secondary)]">
                <p className="text-sm break-all">
                  <strong>Attendance URL:</strong> {attendanceUrl}
                </p>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="w-full">
                  <Link
                    href="/protected/st-info?new=true"
                    className="text-center"
                  >
                    Generate new QR Code
                  </Link>
                </Button>
                <SaveStudent sheetId={stData.sheet_id} st={stData.st_initial} />
              </div>
            </div>
          )}
      </div>

      {/* Bottom controls */}
      <div className="mt-10 flex flex-col items-center justify-center gap-4">
        <LogoutButton />
        <ThemeSwitcher />
      </div>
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
