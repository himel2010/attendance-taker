import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Suspense } from "react"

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
    <Suspense fallback={<div>Loading user...</div>}>
      <UserDetails />
    </Suspense>
  )
}
