import type React from "react"
import "./globals.css"
import { DM_Mono } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"

const dmMono = DM_Mono({
  weight: "400",
  subsets: ['latin'],
  variable: '--font-dm-mono'
})

export const metadata = {
  title: "robbcocco",
  description: "Roberto Cocco - Software Engineer & Digital Creative",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${dmMono.variable} font-mono antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
