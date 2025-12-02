import { google } from "googleapis"
import { createServiceClient } from "@/lib/supabase/service"

function getBDDate() {
  const now = new Date()
  // Convert to Dhaka timezone (Asia/Dhaka)
  const dhakaTime = new Date(
    now.toLocaleString("en-US", {
      timeZone: "Asia/Dhaka",
    })
  )
  return dhakaTime.getDate()
}
/**
 * Gets OAuth2 client configured with user's tokens
 */
export async function getGoogleSheetsClient(userId: string) {
  // Use service role client to bypass RLS
  const supabase = createServiceClient()

  console.log("Looking up tokens for user:", userId)

  // Fetch user's Google tokens from database
  const { data: tokenData, error } = await supabase
    .from("user_google_tokens")
    .select("*")
    .eq("user_id", userId)
    .single()

  console.log("Token lookup result:", { tokenData, error })

  if (error || !tokenData) {
    console.error("Token lookup failed:", error)
    throw new Error(
      "No Google tokens found. Please reconnect your Google account."
    )
  }

  // Check if token is expired
  const now = new Date()
  const expiresAt = new Date(tokenData.expires_at)

  console.log("Token expiry check:", {
    now,
    expiresAt,
    expired: now >= expiresAt,
  })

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
    console.log("Refreshing expired token...")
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
    console.log("Token refreshed successfully")
  }

  // Return sheets API client
  const sheets = google.sheets({ version: "v4", auth: oauth2Client })
  return sheets
}

// Rest of your functions remain the same...
export async function appendToSheet(
  userId: string,
  sheetId: string,
  values: any[]
) {
  const sheets = await getGoogleSheetsClient(userId)

  const response = await sheets.spreadsheets.values.append({
    spreadsheetId: sheetId,
    range: "Sheet1!A:Z",
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [values],
    },
    insertDataOption: "INSERT_ROWS",
  })

  return response.data
}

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

export async function readAllInfo(userId: string, sheetId: string) {
  console.log("Reading all info")
  const sheets = await getGoogleSheetsClient(userId)
  const date = new Date()
  console.log("Date:", date.getDate())
  const read = await sheets.spreadsheets.values.get({
    spreadsheetId: sheetId,
    range: `T27!E${5 + date.getDate()}:Z${5 + date.getDate()}`,
  })
  console.log("Read data:", read.data)
}

export async function markAttendance(
  userId: string,
  sheetId: string,
  st: string,
  student: string,
  id: string
) {
  const sheets = await getGoogleSheetsClient(userId)

  const row = getBDDate() + 5

  const read = await sheets.spreadsheets.values.get({
    spreadsheetId: sheetId,
    range: `${st}!E${row}:Z${row}`,
  })

  const existingValues = read.data.values?.[0] || []

  console.log("Existing values:", existingValues)

  let i = 0
  outer: for (; i < existingValues.length; i += 1) {
    const existingStudent = existingValues[i]?.toString()

    if (existingValues[i]?.toString() === "") {
      break outer
    }

    if (existingStudent.includes(student) || existingStudent.includes(id)) {
      return {
        success: false,
        message: "Student already marked present",
      }
    }
  }

  const nextColumnIndex = 4 + i
  const nextColumn = String.fromCharCode(65 + nextColumnIndex)
  const cell = `${st}!${nextColumn}${row}`

  console.log(`Inserting ${student}-${id} at column ${nextColumn} (i=${i})`)

  await sheets.spreadsheets.values.update({
    spreadsheetId: sheetId,
    range: cell,
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [[`${student}-${id}`]],
    },
  })

  return {
    success: true,
    message: "Attendance marked successfully",
  }
}
