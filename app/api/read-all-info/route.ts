import { createClient } from "@/lib/supabase/server"
import { appendToSheet, readAllInfo } from "@/lib/googleSheets"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser()

    if (error || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    const { sheetId } = await request.json()

    if (!sheetId) {
      return NextResponse.json({ error: "Sheet ID required" }, { status: 400 })
    }

    const result = await readAllInfo(user.id, sheetId)
    

    return NextResponse.json({
      success: true,
      message: "Row added successfully",
      result,
    })
  } catch (err: any) {
    console.error("Sheet write error:", err)
    return NextResponse.json(
      {
        error: err.message || "Failed to write to sheet",
      },
      { status: 500 }
    )
  }
}
