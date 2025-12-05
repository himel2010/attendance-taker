import { createClient } from "@/lib/supabase/server"
import { markAttendance } from "@/lib/googleSheets"
import { NextResponse } from "next/server"
import { inngest } from "@/lib/inngest/client"

//type for cache
interface CachedMapping {
  user_id: string
  timestamp: number
}
//global cache to avoid refetching of st information
//key = T27:SheetID
//value = ST Information
const cache = new Map<string, CachedMapping>()

//time cache expires
const CACHE_TTL = 5 * 60 * 1000

//clean up cache entires that have expired every 10 mins
setInterval(() => {
  const now = Date.now()
  for (const [key, value] of cache.entries()) {
    if (now - value.timestamp > CACHE_TTL) {
      cache.delete(key)
      console.log(`Deleted ${key}`)
    }
  }
}, 10 * 60 * 1000) //10 mins

export async function POST(request: Request) {
  try {
    //get info that was passed
    const { sheetId, st, student, id } = await request.json()

    //validate we have everything before passing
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
    console.log("validation complete")

    //check first if the st info is in cache to avoid database call

    const key = `${st}:${sheetId}`
    const cached_item = cache.get(key)
    const now = Date.now()

    let userId: string

    if (cached_item && now - cached_item.timestamp < CACHE_TTL) {
      //cached item found
      userId = cached_item.user_id
    } else {
      //cached item not found or has expired so we have to refetch from database
      const supabase = await createClient()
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
      userId = mappingData.user_id

      //update cache now that we have fetched the user
      cache.set(key, {
        user_id: userId,
        timestamp: now,
      })
    }

    // Mark attendance using TA's credentials

    console.log("Marking attendance for user", userId)

    await inngest.send({
      name: "attendance/mark",
      data: {
        userId,
        sheetId,
        st,
        student,
        id,
      },
    })

    // const result = await markAttendance(userId, sheetId, st, student, id)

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
