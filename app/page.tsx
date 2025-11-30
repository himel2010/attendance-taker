import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Suspense } from "react"
import { LogoutButton } from "@/components/logout-button"

async function UserDetails() {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.getUser()

  if (error || !data?.user) {
    redirect("/auth/login")
  }

  const user = data.user.user_metadata
  return <div>{user.name}</div>
}

export default function ProtectedPage() {
  return (
    <div className="w-full h-full flex flex-col justify-end p-3">
      <div className="flex justify-end items-center">
        <LogoutButton />
      </div>

      <div className="flex justify-center items-center">
        <Suspense fallback={<div>Loading user...</div>}>
          <UserDetails />
        </Suspense>
      </div>
    </div>
  )
}
