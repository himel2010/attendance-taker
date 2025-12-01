"use client"
import { Button } from "@/components/ui/button"
import { Field, FieldContent, FieldDescription } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import React, { useState } from "react"

const AddToSheet = () => {
  const [value, setValue] = useState<string>("")

  const handleSubmit = async () => {
    await fetch("api/test-sheet-write", {
      method: "POST",

      body: JSON.stringify({
        sheetId: value,
      }),
    })
  }

  return (
    <div>
      <Field>
        <FieldContent>
          <Input value={value} onChange={(e) => setValue(e.target.value)} />
          <Button type="button" onClick={handleSubmit}>
            Submit
          </Button>
        </FieldContent>
        <FieldDescription>
          <p className="text-sm text-gray-600 mt-2">
            Get Sheet ID from URL: docs.google.com/spreadsheets/d/
            <strong>SHEET_ID</strong>/edit
          </p>
        </FieldDescription>
      </Field>
    </div>
  )
}

export default AddToSheet
