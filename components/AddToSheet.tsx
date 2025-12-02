"use client"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldTitle,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import React, { useState } from "react"

import ReadSheet from "./ReadSheet"
import { getSheetID } from "@/app/protected/actions"
import SaveStudent from "./SaveStudent"

const AddToSheet = () => {
  const [value, setValue] = useState<string>("")

  const handleSubmit = async () => {
    await fetch("api/test-sheet-write", {
      method: "POST",

      body: JSON.stringify({
        sheetId: getSheetID(value),
      }),
    })
  }

  return (
    <Field className="w-[50%] flex justify-center items-center">
      <FieldTitle className="text-2xl font-bold">Save Student Info</FieldTitle>
      <FieldContent>
        <Input
          value={value}
          placeholder="Enter Google Sheet Link"
          onChange={(e) => setValue(e.target.value)}
        />
      </FieldContent>

      <FieldContent>
        <SaveStudent sheetId={value} />
      </FieldContent>
    </Field>
  )
}

export default AddToSheet
