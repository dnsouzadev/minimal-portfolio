import type { Metadata } from "next"
import { Space_Mono, Syne } from "next/font/google"
import type React from "react"
import "./globals.css"

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
})

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-syne",
})

export const metadata: Metadata = {
  title: "dnsouzadev — Daniel de Deus Souza",
  description:
    "Daniel de Deus Souza — Desenvolvedor Full Stack Jr. em Macaé/RJ. Java, Spring Boot, PHP, Laravel, Python e JavaScript. Disponível para remoto.",
  keywords: [
    "desenvolvedor",
    "full stack",
    "Java",
    "Spring Boot",
    "PHP",
    "Laravel",
    "Python",
    "JavaScript",
    "portfolio",
    "Macaé",
  ],
  authors: [{ name: "Daniel de Deus Souza" }],
  openGraph: {
    title: "dnsouzadev — Daniel de Deus Souza",
    description: "Desenvolvedor Full Stack Jr. · Java, PHP, Python e JavaScript",
    type: "website",
    locale: "pt_BR",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className="dark" suppressHydrationWarning>
      <body
        className={`${spaceMono.variable} ${syne.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
