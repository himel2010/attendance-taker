import { createClient } from "@/lib/supabase/server"
import { markAttendance } from "@/lib/googleSheets"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const supabase = await createClient()

    const { sheetId, st, student, id } = await request.json()

    if (!sheetId) {
      return NextResponse.json({ error: "Sheet ID required" }, { status: 400 })
    }
    if (!st) {
      return NextResponse.json(
        { error: "ST initial required" },
        { status: 400 }
      )
    }
    if (!student) {
      return NextResponse.json(
        { error: "Student Name required" },
        { status: 400 }
      )
    }
    if (!id) {
      return NextResponse.json(
        { error: "Student ID required" },
        { status: 400 }
      )
    }

    const { data: mappingData, error: mappingError } = await supabase
      .from("ta_sheet_mappings")
      .select("user_id")
      .eq("st_initial", st)
      .eq("sheet_id", sheetId)
      .single() // Use .single() instead of accessing array

    if (mappingError || !mappingData) {
      console.error("Mapping lookup error:", mappingError)
      return NextResponse.json(
        {
          success: false,
          error: "TA mapping not found. Please check the QR code.",
        },
        { status: 404 }
      )
    }

    console.log("Found TA user_id:", mappingData.user_id)

    // Mark attendance using TA's credentials
    const result = await markAttendance(
      mappingData.user_id,
      sheetId,
      st,
      student,
      id
    )

    return NextResponse.json({
      success: true,
      message: "Row added successfully",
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
