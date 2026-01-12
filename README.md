# TA Attendance Management System

A streamlined web application for tracking teaching assistant / student tutor attendance with automated Google Sheets integration.

## 🚀 Tech Stack
- **Frontend**: Next.js 16, React 19, TypeScript
- **Backend**: Next.js API Routes, Supabase
- **Database**: PostgreSQL (via Supabase)
- **Integrations**: Google Sheets API, OAuth 2.0, Inngest
- **Styling**: Tailwind CSS, shadcn/ui
- **UI Components**: Radix UI, Lucide Icons

## ✨ Features
- Real-time attendance tracking interface
- Automated export to Google Sheets via Google APIs
- OAuth 2.0 authentication for secure Google account integration
- QR code generation for quick attendance marking
- Scheduled automated tasks using Inngest
- Dark mode support with next-themes
- Responsive design for mobile and desktop use

## 🛠️ Technical Highlights
- **Google API Integration**: Implements OAuth 2.0 flow and Google Sheets API (googleapis) to automatically sync attendance data to Google Sheets, eliminating manual data entry
- **Event-Driven Architecture**: Uses Inngest for reliable background job processing and scheduled tasks
- **Modern React**: Built with React 19 and Next.js 16 server components for optimal performance
- **Type Safety**: Full TypeScript implementation for better code reliability
- **Authentication**: Supabase Auth with cookie-based sessions across the entire Next.js stack
- **Component Library**: Professional UI using shadcn/ui and Radix UI primitives

## 📦 Installation
```bash
# Install dependencies
npm install

# Set up environment variables
# Create .env.local and add:
# NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
# NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_key
# GOOGLE_CLIENT_ID=your_google_client_id
# GOOGLE_CLIENT_SECRET=your_google_client_secret

# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 🎯 Motivation
Built to solve the manual overhead of tracking TA attendance and maintaining records in spreadsheets (since that is what the university uses). This system automates the entire workflow - from marking attendance to generating reports in Google Sheets.

## 🔑 Key Implementation Details
- OAuth 2.0 flow for secure Google account authorization
- Google Sheets API integration for seamless data export
- Inngest for handling asynchronous tasks and scheduled operations
- Supabase for real-time data synchronization
- QR code system for contactless attendance marking

##  Status
Personal project - Active development

---
