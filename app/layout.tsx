import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'API Key Rotation Monitor — Automated Key Expiry Alerts',
  description: 'Track API key expiration dates, automate rotation workflows, and get alerted before keys expire across all your services.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5d9eab68-51e1-43be-9dfc-2b2cf97bb2bf"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
