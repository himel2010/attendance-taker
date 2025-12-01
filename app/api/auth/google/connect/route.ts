import { createClient } from "@/lib/supabase/server"
import { google } from "googleapis"
import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const code = searchParams.get("code")
  const error = searchParams.get("error")

  if (error) {
    return NextResponse.redirect(
      new URL("/protected?error=access_denied", request.url)
    )
  }

  if (!code) {
    return NextResponse.redirect(
      new URL("/protected?error=no_code", request.url)
    )
  }

  try {
    const supabase = await createClient()

    // Get current user
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser()

    if (userError || !user) {
      return NextResponse.redirect(new URL("/auth/login", request.url))
    }

    // Exchange code for tokens
    const oauth2Client = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET,
      `${request.nextUrl.origin}/api/auth/google/connect`
    )

    const { tokens } = await oauth2Client.getToken(code)

    if (!tokens.access_token || !tokens.refresh_token) {
      throw new Error("Failed to get tokens")
    }

    // Store tokens in database
    const { error: insertError } = await supabase
      .from("user_google_tokens")
      .upsert({
        user_id: user.id,
        access_token: tokens.access_token,
        refresh_token: tokens.refresh_token,
        expires_at: new Date(tokens.expiry_date!).toISOString(),
        updated_at: new Date().toISOString(),
      })

    if (insertError) {
      console.error("Error storing tokens:", insertError)
      throw insertError
    }

    // Redirect back to protected page with success
    return NextResponse.redirect(
      new URL("/protected?google_connected=true", request.url)
    )
  } catch (err) {
    console.error("Error in Google OAuth callback:", err)
    return NextResponse.redirect(
      new URL("/protected?error=token_exchange_failed", request.url)
    )
  }
}
