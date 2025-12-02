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

    const { data } = await supabase
      .from("ta_sheet_mappings")
      .select("user_id")
      .eq("st_initial", st)
      .eq("sheet_id", sheetId)

    const result = await markAttendance(
      data?.[0].user_id,
      sheetId,
      st,
      student,
      id
    )

    if (result.success === false) {
      return NextResponse.json({
        success: false,
        message: "Student Already Exists",
        result,
      })
    }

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
