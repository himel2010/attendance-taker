"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import {
  Field,
  FieldContent,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

import { Spinner } from "@/components/ui/spinner"
import {
  getStoredStudentInfo,
  saveStudentInfo,
  StudentInfo,
} from "@/lib/deviceStorage"

import { useSearchParams } from "next/navigation"

import { FormEvent, Suspense, useEffect, useRef, useState } from "react"

const AttendContent = () => {
  const searchParams = useSearchParams()
  const st = searchParams.get("st")
  const sheet = searchParams.get("sheet")
  const [loading, setLoading] = useState(false)
  const [student, setStudent] = useState<StudentInfo | null>(() =>
    getStoredStudentInfo()
  )
  const [mounted, setMounted] = useState(false)
  const hasAttemptedMark = useRef(false)

  useEffect(() => {
    if (student && st && sheet && !hasAttemptedMark.current) {
      hasAttemptedMark.current = true //mark that the attendance has been attempted so we dont recall
      markStudent(student.name, student.id)
    }
    setMounted(true)
  }, [st, sheet, student])

  const markStudent = async (name: string, id: string) => {
    setLoading(true)

    try {
      const response = await fetch("/api/mark-attendance", {
        method: "POST",
        body: JSON.stringify({
          st: st,
          sheetId: sheet,
          student: name,
          id: id,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to mark attendance")
      }
      const data = await response.json()

      if (data.success) {
        console.log(data.message)
        const info = saveStudentInfo(name, id)
        setStudent(info)
      } else {
        console.log(data.message)
      }
    } catch (error) {
      console.log(error)
      hasAttemptedMark.current = false //allowing retries if failed

      throw error
    } finally {
      setLoading(false)
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const student_name = formData.get("name") as string
    const student_id = formData.get("id") as string
    await markStudent(student_name, student_id)
  }
  if (!mounted) {
    return (
      <div className="w-full flex justify-center items-center p-5 min-h-screen">
        <Spinner />
      </div>
    )
  }

  return (
    <div className="w-full h-screen flex justify-center items-center p-8">
      {student === null ? (
        <div className="w-full max-w-3xl">
          <form onSubmit={handleSubmit}>
            <FieldSet>
              <FieldLegend>Mark your attendance for {st}</FieldLegend>

              <FieldSeparator />
              <FieldGroup>
                <Field orientation="responsive">
                  <FieldContent>
                    <FieldLabel htmlFor="name">Name</FieldLabel>
                  </FieldContent>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Enter Name"
                    required
                  />
                </Field>
                <FieldSeparator />
                <Field orientation="responsive">
                  <FieldContent>
                    <FieldLabel htmlFor="id">StudentID</FieldLabel>
                  </FieldContent>
                  <Input
                    id="id"
                    name="id"
                    placeholder="Enter Student ID"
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
      ) : (
        <div className="w-screen h-screen flex justify-center items-center text-center">
          <Card className="w-full max-w-3xl h-full max-h-40 flex flex-col items-center justify-center">
            <CardContent className="text-3xl">
              Attendance Marked for {student.name}
            </CardContent>
            <CardFooter>Thank you and Good Luck!</CardFooter>
          </Card>
        </div>
      )}
    </div>
  )
}
const Attend = () => {
  return (
    <Suspense
      fallback={
        <div className="w-full flex justify-center items-center p-5 min-h-screen">
          <Spinner />
        </div>
      }
    >
      <AttendContent />
    </Suspense>
  )
}

export default Attend
