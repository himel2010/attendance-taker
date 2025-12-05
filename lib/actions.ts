"use server"

import { getSheetID } from "@/app/protected/actions"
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

export const storeSTInfo = async (
  initial: string,
  sheet: string,
  incoming?: boolean
) => {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.getUser()
  if (!data || error) return

  const response = await supabase.from("ta_sheet_mappings").upsert([
    {
      user_id: data?.user?.id,
      st_initial: initial,
      sheet_id: getSheetID(sheet),
      connected: incoming, //make this always true later after verification
    },
  ])

  if (!response.error) {
    return {
      success: true,
      message: `${initial}'s own link is stored`,
    }
  } else {
    console.log(response.error)
    return {
      success: false,
      message: "Error storing info",
    }
  }
}
