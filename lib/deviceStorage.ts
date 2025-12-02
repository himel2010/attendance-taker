export interface StudentInfo {
  name: string
  id: string
  deviceId: string
  registeredAt: number
  lastUsed: number
}
export function saveStudentInfo(name: string, id: string): StudentInfo {
  const studentInfo: StudentInfo = {
    name,
    id,
    deviceId: generateDeviceId(),
    registeredAt: Date.now(),
    lastUsed: Date.now(),
  }
  localStorage.setItem("studentInfo", JSON.stringify(studentInfo))
  return studentInfo
}
export function getStoredStudentInfo(): StudentInfo | null {
  if (typeof window === "undefined") return null

  const stored = localStorage.getItem("studentInfo")
  if (!stored) return null

  try {
    return JSON.parse(stored)
  } catch {
    return null
  }
}

export function generateDeviceId(): string {
  return crypto.randomUUID()
}
