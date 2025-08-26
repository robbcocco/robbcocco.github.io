import type React from "react"
import "@/app/globals.css"
import { DM_Mono } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"

const inter = DM_Mono({
  weight: "400",
  subsets: ['latin']
})

export const metadata = {
  title: "robbcocco",
  description: "",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}



import './globals.css'