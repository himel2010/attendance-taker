import { serve } from "inngest/next"
import { inngest } from "@/lib/inngest/client"
import { markAttendanceJob } from "@/lib/inngest/functions"

// Serve the Inngest API endpoint
export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [
    markAttendanceJob,
    // Add more functions here as your app grows
  ],
})
