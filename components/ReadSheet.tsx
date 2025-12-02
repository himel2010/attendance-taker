"use client"
import { getSheetID } from "@/app/protected/actions"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const ReadSheet = ({ sheetId }: { sheetId: string }) => {
  const handleReadAll = async () => {
    await fetch("/api/read-all-info", {
      method: "POST",
      body: JSON.stringify({
        sheetId: getSheetID(sheetId),
      }),
    })
  }

  return (
    <Card>
      <CardTitle>Read Info From Sheet</CardTitle>
      <CardHeader>Read</CardHeader>
      <CardContent>
        <Button type="button" onClick={handleReadAll}>
          Read All Info
        </Button>
      </CardContent>
    </Card>
  )
}

export default ReadSheet
