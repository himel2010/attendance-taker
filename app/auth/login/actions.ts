"use server"

import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

export const signInWithGoogle = async () => {
  const provider = "google"
  const supabase = await createClient()
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: "https://st-attendance.vercel.app/auth/callback",
    },
  })

  if (data.url) {
    redirect(data.url) // use the redirect API for your server framework
  }
  if (error) {
    console.log(error)
  }
}
