"use client"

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
import { Spinner } from "@/components/ui/spinner"
import { storeSTInfo } from "@/lib/actions"
import { redirect, useSearchParams } from "next/navigation"

import React, { Suspense, useState } from "react"

import { toast } from "sonner"

const GenerateQRCode = () => {
  const params = useSearchParams()
  const incoming = params.get("new") === "true"
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const initial = formData.get("initial") as string
    const sheet = formData.get("sheet") as string
    console.log({ initial, sheet })
    try {
      setLoading(true)
      if (initial.length != 3) {
        toast.error("Initial must be 3 characters. Ex: T01")
        return
      }
      const response = await storeSTInfo(initial, sheet, incoming)
      if (response?.success) {
        toast.success(response.message)
        redirect("/")
      } else {
        toast.error(response?.message)
      }
    } catch (error) {
      console.log(error)

      throw error
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-3xl p-8">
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

export default function GenerateQRCodeWrapper() {
  return (
    <Suspense>
      <GenerateQRCode />
    </Suspense>
  )
}
