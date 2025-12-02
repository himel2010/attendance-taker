"use client"
import { getSheetID } from "@/app/protected/actions"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

import { createClient } from "@/lib/supabase/client"

import React, { useState } from "react"
import { Spinner } from "./ui/spinner"
import { toast } from "sonner"

const GenerateQRCode = () => {
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const initial = formData.get("initial") as string
    const sheet = formData.get("sheet") as string
    console.log({ initial, sheet })
    try {
      setLoading(false)
      const supabase = await createClient()
      const { data, error } = await supabase.auth.getUser()
      if (!data || error) return

      const response = await supabase.from("ta_sheet_mappings").upsert([
        {
          user_id: data?.user?.id,
          st_initial: initial,
          sheet_id: getSheetID(sheet),
        },
      ])

      if (!response.error) {
        console.log("Success creating user")
        toast.success("Success creating user")
      } else {
        console.log(response.error)
        throw error
      }
    } catch (error) {
      console.log(error)
      throw error
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-3xl">
      <form onSubmit={handleSubmit}>
        <FieldSet>
          <FieldLegend>Generate your QR Code</FieldLegend>

          <FieldSeparator />
          <FieldGroup>
            <Field orientation="responsive">
              <FieldContent>
                <FieldLabel htmlFor="initial">Initial</FieldLabel>
                <FieldDescription>Provide your Initial</FieldDescription>
              </FieldContent>
              <Input
                id="initial"
                name="initial"
                placeholder="T01..."
                required
              />
            </Field>
            <FieldSeparator />
            <Field orientation="responsive">
              <FieldContent>
                <FieldLabel htmlFor="sheet">Punch Card Link</FieldLabel>
                <FieldDescription>
                  Provide the punch card link for your assigned course
                </FieldDescription>
              </FieldContent>
              <Input
                id="sheet"
                name="sheet"
                placeholder="https://docs.google.com/spreadsheets/....."
                required
              />
            </Field>

            <FieldSeparator />
            <Field orientation="responsive">
              <Button type="submit" disabled={loading}>
                {loading ? <Spinner /> : "Submit"}
              </Button>
            </Field>
          </FieldGroup>
        </FieldSet>
      </form>
    </div>
  )
}

export default GenerateQRCode
