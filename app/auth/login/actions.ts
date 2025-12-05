"use server"

import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

export const signInWithGoogle = async () => {
  const provider = "google"
  const baseUrl = process.env.GOOGLE_REDIRECT_URI
    ? process.env.GOOGLE_REDIRECT_URI
    : "http://localhost:3000/"
  const supabase = await createClient()
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: `${baseUrl}/auth/callback`,
    },
  })

  if (data.url) {
    redirect(data.url) // use the redirect API for your server framework
  }
  if (error) {
    console.log(error)
  }
}
