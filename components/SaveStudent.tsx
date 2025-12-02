"use client"
import React, { useState } from "react"
import { Input } from "./ui/input"
import { Field, FieldContent, FieldLabel } from "./ui/field"
import { Button } from "./ui/button"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { getSheetID } from "@/app/protected/actions"
import { Spinner } from "./ui/spinner"

const SaveStudent = ({ sheetId }: { sheetId: string }) => {
  const [loading, setLoading] = useState(false)
  const [st, setSt] = useState("")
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
      alert(data.message)
    } catch (error) {
      console.log(error)
      throw error
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className="grid w-full max-w-sm gap-6">
      <InputGroup>
        <InputGroupInput
          value={st}
          placeholder="Enter your ST intial"
          onChange={(e) => setSt(e.target.value)}
        />
      </InputGroup>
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
  )
}

export default SaveStudent
