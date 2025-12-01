import { google } from "googleapis"
import { createClient } from "@/lib/supabase/server"

/**
 * Gets OAuth2 client configured with user's tokens
 */
export async function getGoogleSheetsClient(userId: string) {
  const supabase = await createClient()

  // Fetch user's Google tokens from database
  const { data: tokenData, error } = await supabase
    .from("user_google_tokens")
    .select("*")
    .eq("user_id", userId)
    .single()

  if (error || !tokenData) {
    throw new Error(
      "No Google tokens found. Please reconnect your Google account."
    )
  }

  // Check if token is expired
  const now = new Date()
  const expiresAt = new Date(tokenData.expires_at)

  // Create OAuth2 client
  const oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI
  )

  // Set credentials
  oauth2Client.setCredentials({
    access_token: tokenData.access_token,
    refresh_token: tokenData.refresh_token,
  })

  // If token is expired, refresh it
  if (now >= expiresAt) {
    const { credentials } = await oauth2Client.refreshAccessToken()

    // Update tokens in database
    await supabase
      .from("user_google_tokens")
      .update({
        access_token: credentials.access_token!,
        expires_at: new Date(credentials.expiry_date!).toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq("user_id", userId)

    oauth2Client.setCredentials(credentials)
  }

  // Return sheets API client
  const sheets = google.sheets({ version: "v4", auth: oauth2Client })
  return sheets
}

/**
 * Append a row to a Google Sheet
 */
export async function appendToSheet(
  userId: string,
  sheetId: string,
  values: any[]
) {
  const sheets = await getGoogleSheetsClient(userId)

  const response = await sheets.spreadsheets.values.append({
    spreadsheetId: sheetId,
    range: "Sheet1!A:Z", // Adjust as needed
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [values],
    },
  })

  return response.data
}

/**
 * Get sheet metadata (title, etc.)
 */
export async function getSheetMetadata(userId: string, sheetId: string) {
  const sheets = await getGoogleSheetsClient(userId)

  const response = await sheets.spreadsheets.get({
    spreadsheetId: sheetId,
  })

  return {
    title: response.data.properties?.title,
    sheetId: response.data.spreadsheetId,
  }
}
