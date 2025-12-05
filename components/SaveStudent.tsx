"use client"
import { useState } from "react"

import { Button } from "./ui/button"

import { InputGroup, InputGroupInput } from "@/components/ui/input-group"
import { getSheetID } from "@/app/protected/actions"
import { Spinner } from "./ui/spinner"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { toast } from "sonner"

const SaveStudent = ({ sheetId, st }: { sheetId: string; st: string }) => {
  const [loading, setLoading] = useState(false)

  const [student, setStudent] = useState("")
  const [id, setId] = useState("")
  const handleSubmit = async () => {
    console.log(st)
    console.log(student)
    console.log(id)
    if (st.length === 0 || student.length === 0 || id.length === 0) {
      alert("Please enter all information")
      return
    }
    setLoading(true)
    try {
      const reponse = await fetch("/api/write-to-sheet", {
        method: "POST",
        body: JSON.stringify({
          sheetId: getSheetID(sheetId),
          st: st,
          student: student,
          id: id,
        }),
      })
      const data = await reponse.json()
      toast(data.message)
    } catch (error) {
      console.log(error)
      throw error
    } finally {
      setLoading(false)
    }
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button>Manually Enter Student</Button>
      </PopoverTrigger>
      <PopoverContent>
        <div className="grid w-full max-w-sm gap-6">
          <InputGroup>
            <InputGroupInput
              value={student}
              placeholder="Enter Student Name"
              onChange={(e) => setStudent(e.target.value)}
            />
          </InputGroup>
          <InputGroup>
            <InputGroupInput
              value={id}
              placeholder="Enter Student ID"
              onChange={(e) => setId(e.target.value)}
            />
          </InputGroup>
          <Button type="button" onClick={handleSubmit} disabled={loading}>
            {loading ? <Spinner /> : "Save Student Info"}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export default SaveStudent
