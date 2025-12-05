import { LoginForm } from "@/components/login-form"
import { Button } from "@/components/ui/button"
import { Field } from "@/components/ui/field"
import { signInWithGoogle } from "./actions"

export default function Page() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        {/* <LoginForm /> */}
        <Field>
          
          <Button variant="outline" onClick={signInWithGoogle}>
            Login With Google
          </Button>
        </Field>
      </div>
    </div>
  )
}
