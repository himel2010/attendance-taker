import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold hover:text-primary">
            ST Attendance System
          </Link>
          <Link
            href="/"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Back to Home
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto max-w-4xl px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold">Privacy Policy</CardTitle>
            <p className="text-sm text-muted-foreground">
              Last Updated: December 6, 2024
            </p>
          </CardHeader>
          <CardContent className="prose prose-slate dark:prose-invert max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Introduction</h2>
              <p className="text-muted-foreground leading-relaxed">
                ST Attendance System operates a web-based attendance tracking
                application for teaching assistants/student tutors. This Privacy
                Policy explains how I collect, use, disclose, and safeguard your
                information when you use our service.
              </p>
            </section>

            <Separator className="my-6" />

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">
                Information We Collect
              </h2>

              <h3 className="text-xl font-semibold mb-3 mt-6">
                For Teaching Assistants (TAs)
              </h3>
              <div className="space-y-3">
                <div>
                  <h4 className="font-medium mb-2">Account Information:</h4>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                    <li>Email address (via Google OAuth)</li>
                    <li>
                      Google account profile information (name, profile picture)
                    </li>
                    <li>TA identification (ST initial/code)</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Google Sheets Access:</h4>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                    <li>
                      We request access to your Google Sheets to write
                      attendance records
                    </li>
                    <li>
                      Access is limited to the specific spreadsheet you
                      designate
                    </li>
                    <li>
                      We store OAuth tokens securely to maintain this connection
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Usage Data:</h4>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                    <li>
                      Sheet IDs for your designated attendance spreadsheets
                    </li>
                    <li>QR code generation requests</li>
                    <li>Timestamps of system usage</li>
                  </ul>
                </div>
              </div>

              <h3 className="text-xl font-semibold mb-3 mt-6">For Students</h3>
              <div className="space-y-3">
                <div>
                  <h4 className="font-medium mb-2">
                    Device-Based Information:
                  </h4>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                    <li>Student name (self-provided)</li>
                    <li>Student ID (self-provided)</li>
                    <li>
                      Device identifier (randomly generated UUID stored locally)
                    </li>
                    <li>Attendance timestamps</li>
                  </ul>
                </div>

                <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mt-4">
                  <p className="font-medium text-sm">
                    <strong>Important:</strong> We do NOT create student
                    accounts. All student information is stored locally on their
                    device using browser localStorage.
                  </p>
                </div>
              </div>
            </section>

            <Separator className="my-6" />

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">
                How We Use Your Information
              </h2>

              <h3 className="text-xl font-semibold mb-3 mt-4">
                TA Information
              </h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Authenticate your identity via Google OAuth</li>
                <li>Generate unique QR codes for attendance tracking</li>
                <li>
                  Write attendance records to your designated Google Sheets
                </li>
                <li>
                  Maintain the connection between your account and your
                  spreadsheets
                </li>
              </ul>

              <h3 className="text-xl font-semibold mb-3 mt-6">
                Student Information
              </h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Record attendance in TA-designated spreadsheets</li>
                <li>Recognize returning students on the same device</li>
                <li>
                  Provide seamless attendance marking after initial registration
                </li>
              </ul>
            </section>

            <Separator className="my-6" />

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">
                Data Storage and Security
              </h2>

              <h3 className="text-xl font-semibold mb-3 mt-4">TA Data</h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Stored securely in our Supabase database</li>
                <li>Google OAuth tokens are encrypted</li>
                <li>
                  Access tokens are automatically refreshed and never exposed to
                  clients
                </li>
              </ul>

              <h3 className="text-xl font-semibold mb-3 mt-6">Student Data</h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>
                  Stored locally on the student's device using browser
                  localStorage
                </li>
                <li>Not stored on our servers</li>
                <li>Cannot be accessed from different devices or browsers</li>
                <li>Cleared if the student clears their browser data</li>
              </ul>

              <h3 className="text-xl font-semibold mb-3 mt-6">
                Google Sheets Data
              </h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>
                  Attendance records are written directly to your Google Sheets
                </li>

                <li>You maintain full control over your spreadsheet data</li>
              </ul>
            </section>

            <Separator className="my-6" />

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">
                Data Sharing and Disclosure
              </h2>
              <p className="text-muted-foreground mb-4">
                We do NOT sell, trade, or rent your personal information to
                third parties.
              </p>

              <p className="font-medium mb-3">
                We may share information only in these circumstances:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>
                  <strong>With Your Consent:</strong> When you explicitly
                  authorize us to share specific information
                </li>
                <li>
                  <strong>For Legal Compliance:</strong> If required by law,
                  court order, or governmental regulation
                </li>
                <li>
                  <strong>To Protect Rights:</strong> To protect our rights,
                  privacy, safety, or property, or that of our users
                </li>
              </ul>
            </section>

            <Separator className="my-6" />

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">
                Third-Party Services
              </h2>

              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Google Services</h4>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                    <li>We use Google OAuth for authentication</li>
                    <li>We use Google Sheets API to write attendance data</li>
                    <li>
                      Google's Privacy Policy:{" "}
                      <a
                        href="https://policies.google.com/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        https://policies.google.com/privacy
                      </a>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Supabase</h4>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                    <li>
                      We use Supabase for database and authentication services
                    </li>
                    <li>
                      Supabase Privacy Policy:{" "}
                      <a
                        href="https://supabase.com/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        https://supabase.com/privacy
                      </a>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Inngest</h4>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                    <li>
                      We use Inngest for background job processing (attendance
                      marking)
                    </li>
                    <li>
                      Inngest Privacy Policy:{" "}
                      <a
                        href="https://www.inngest.com/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        https://www.inngest.com/privacy
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <Separator className="my-6" />

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">
                Google API Services User Data Policy
              </h2>
              <p className="text-muted-foreground mb-4">
                Our use of information received from Google APIs adheres to the{" "}
                <a
                  href="https://developers.google.com/terms/api-services-user-data-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  Google API Services User Data Policy
                </a>
                , including the Limited Use requirements.
              </p>

              <h4 className="font-medium mb-3">Limited Use Disclosure:</h4>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>
                  We only access Google Sheets data with your explicit
                  permission
                </li>
                <li>We use this access solely to write attendance records</li>
                <li>We do not read, modify, or delete existing data</li>
                <li>We do not share Google user data with third parties</li>
                <li>We do not use Google data for advertising purposes</li>
              </ul>
            </section>

            <Separator className="my-6" />

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Contact Me</h2>
              <p className="text-muted-foreground mb-3">
                If you have questions, concerns, or requests regarding this
                Privacy Policy or our data practices:
              </p>
              <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                <p>
                  <strong>Email:</strong> himel.khan6@gmail.com
                </p>
              </div>
            </section>

            <Separator className="my-6" />

            <section className="mb-8 bg-primary/5 border border-primary/20 rounded-lg p-6">
              <h2 className="text-2xl font-semibold mb-4">
                Summary for Quick Reference
              </h2>

              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">What we collect:</h4>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                    <li>TAs: Email, Google Sheets access</li>
                    <li>Students: Name, ID (stored locally on device only)</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium mb-2">What we do:</h4>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                    <li>Write attendance to your Google Sheets</li>
                    <li>Enable QR-based attendance tracking</li>
                    <li>Store minimal data needed for functionality</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium mb-2">What we DON'T do:</h4>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                    <li>Sell your data</li>
                    <li>Store student data on servers</li>
                    <li>Access more Google data than necessary</li>
                    <li>Create unnecessary accounts</li>
                  </ul>
                </div>
              </div>
            </section>

            <div className="text-center py-6">
              <p className="text-sm text-muted-foreground">
                By using ST Attendance System, you consent to this Privacy
                Policy and agree to its terms.
              </p>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Footer */}
      <footer className="border-t py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <div className="mt-2 space-x-4">
            <Link href="/privacy" className="hover:text-foreground">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
