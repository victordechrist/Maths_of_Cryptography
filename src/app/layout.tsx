import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import "katex/dist/katex.min.css"
import { ThemeProvider } from "@/components/layout/theme-provider"
import { Navbar } from "@/components/layout/navbar"
import { ActivityTracker } from "@/components/activity/ActivityTracker"
import { SyncManager } from "@/components/sync/SyncManager"
import { Footer } from "@/components/layout/footer"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://maths-of-cryptography-ashen.vercel.app"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mathematics of Cryptography",
    template: "%s | Mathematics of Cryptography",
  },
  description: "A modern course platform on foundational number theory, abstract algebra, and modern cryptography.",
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Mathematics of Cryptography",
    title: "Mathematics of Cryptography",
    description: "Interactive course on number theory, abstract algebra, and modern cryptography — from classical ciphers to lattices and zero-knowledge proofs.",
  },
  twitter: {
    card: "summary",
    title: "Mathematics of Cryptography",
    description: "Interactive course on number theory, abstract algebra, and modern cryptography.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans min-h-screen flex flex-col bg-background text-foreground antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-background focus:text-foreground focus:ring-2 focus:ring-primary focus:outline-none"
        >
          Skip to main content
        </a>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <ActivityTracker />
          <SyncManager />
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
