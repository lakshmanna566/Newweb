import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ALFOX.AI - Certificate Verification',
  description: 'Verify your ALFOX.AI certificates with our modern, premium verification portal',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-black">
        {children}
      </body>
    </html>
  )
}
