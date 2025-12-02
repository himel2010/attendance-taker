export function getSheetID(link: string): string | null {
  // Handle empty or invalid input
  if (!link || typeof link !== "string") {
    return null
  }

  // Try to match the standard Google Sheets URL pattern
  // Pattern: https://docs.google.com/spreadsheets/d/{SHEET_ID}/edit...
  const match = link.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/)

  if (match && match[1]) {
    return match[1]
  }

  // If no match, check if the input is already just an ID
  // Google Sheet IDs are typically 44 characters of alphanumeric and hyphens/underscores
  if (/^[a-zA-Z0-9-_]{25,}$/.test(link.trim())) {
    return link.trim()
  }

  return null
}
