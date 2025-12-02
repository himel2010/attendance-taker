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
    insertDataOption: "INSERT_ROWS",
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

export async function readAllInfo(userId: string, sheetId: string) {
  console.log("here")
  const sheets = await getGoogleSheetsClient(userId)
  const date = new Date()
  console.log(date.getDate())
  const read = await sheets.spreadsheets.values.get({
    spreadsheetId: sheetId,
    range: `T27!E${5 + date.getDate()}:Z${5 + date.getDate()}`, // row 5 for example
  })
  console.log(read.data)
}

export async function markAttendance(
  userId: string,
  sheetId: string,
  st: string,
  student: string,
  id: string
) {
  const sheets = await getGoogleSheetsClient(userId)
  const date = new Date()
  const row = date.getDate() + 5

  const read = await sheets.spreadsheets.values.get({
    spreadsheetId: sheetId,
    range: `${st}!E${row}:Z${row}`,
  })

  const existingValues = read.data.values?.[0] || []

  // Check for duplicates (case-insensitive for names, exact for IDs)
  const studentLower = student.toLowerCase().trim()
  const idTrimmed = id.trim()
  let i = 0
  console.log(existingValues)
  outer: for (; i < existingValues.length; i += 1) {
    const existingStudent = existingValues[i]?.toString()

    if (existingValues[i]?.toString() === "") {
      break outer
    }

    if (existingStudent.includes(student) || existingStudent.includes(id)) {
      return {
        success: false,
        message: "Student already marked present",
        // duplicate: existingStudent === studentLower ? "name" : "id",
      }
    }
  }
  const nextColumnIndex = 4 + i // 4 = column E (0-indexed: A=0, B=1, C=2, D=3, E=4)
  const nextColumn = String.fromCharCode(65 + nextColumnIndex)
  const cell = `${st}!${nextColumn}${row}`
  console.log(
    `Inserting ${student}-${id} at columns ${nextColumn} because i = ${i}`
  )

  const write = sheets.spreadsheets.values.update({
    spreadsheetId: sheetId,
    range: cell, // <-- specific cell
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
