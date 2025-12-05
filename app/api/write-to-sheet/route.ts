import { createClient } from "@/lib/supabase/server"
import { markAttendance, readAllInfo } from "@/lib/googleSheets"
import { NextResponse } from "next/server"
import { inngest } from "@/lib/inngest/client"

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

    await inngest.send({
      name: "attendance/mark",
      data: {
        userId: user.id,
        sheetId,
        st,
        student,
        id,
      },
    })

    // const result = await markAttendance(user.id, sheetId, st, student, id)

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
