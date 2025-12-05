import { inngest } from "./client"
import { markAttendance } from "@/lib/googleSheets"

export const markAttendanceJob = inngest.createFunction(
  {
    id: "mark-attendance",
    retries: 3, // Will retry 3 times if it fails
  },
  { event: "attendance/mark" },
  async ({ event, step }) => {
    const { userId, sheetId, st, student, id } = event.data

    console.log(`Processing attendance for ${student} (${id})`)

    // The step.run wrapper gives you automatic retries and logging
    const result = await step.run("write-to-sheets", async () => {
      return await markAttendance(userId, sheetId, st, student, id)
    })

    console.log(`Attendance marked successfully for ${student}`)

    return result
  }
)
