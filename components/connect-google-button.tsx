"use client"

import { useState } from "react"
import { Spinner } from "./ui/spinner"
import { Button } from "./ui/button"

export function ConnectGoogleButton({ isConnected }: { isConnected: boolean }) {
  const [loading, setLoading] = useState(false)

  const handleConnect = () => {
    setLoading(true)

    // Define scopes we need
    const scopes = [
      "https://www.googleapis.com/auth/spreadsheets",
      "https://www.googleapis.com/auth/drive.file",
    ]

    const baseUrl = process.env.NEXT_PUBLIC_PRODUCTION_LINK
      ? process.env.NEXT_PUBLIC_PRODUCTION_LINK
      : "http://localhost:3000/"

    // Build OAuth URL
    const params = new URLSearchParams({
      client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!,
      redirect_uri: `${baseUrl}api/auth/google/connect`,
      response_type: "code",
      scope: scopes.join(" "),
      access_type: "offline",
      prompt: "consent", // Force consent to get refresh token
    })

    const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`

    // Redirect to Google OAuth
    window.location.href = authUrl
  }

  if (isConnected) {
    return (
      <div className="flex items-center gap-2 text-green-600">
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
            clipRule="evenodd"
          />
        </svg>
        Google Sheets Connected
      </div>
    )
  }

  return (
    <Button onClick={handleConnect} disabled={loading}>
      {loading ? <Spinner /> : "Connect Google Sheets"}
    </Button>
  )
}
