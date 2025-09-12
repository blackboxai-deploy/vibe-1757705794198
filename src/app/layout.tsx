import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ThemeProvider } from 'next-themes'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'AI Video Generator - Create Realistic Videos from Text',
  description: 'Generate high-quality, realistic videos from text prompts using advanced AI technology. Create professional videos in minutes.',
  keywords: 'AI video generator, text to video, video creation, artificial intelligence, content creation',
  authors: [{ name: 'AI Video Generator' }],
  openGraph: {
    title: 'AI Video Generator - Create Realistic Videos from Text',
    description: 'Generate high-quality, realistic videos from text prompts using advanced AI technology.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Video Generator',
    description: 'Create realistic videos from text using AI',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="min-h-screen bg-background text-foreground">
            <main>{children}</main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}