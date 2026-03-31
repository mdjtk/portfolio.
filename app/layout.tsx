import type { Metadata } from "next";
import { Geist, Geist_Mono, Syne, DM_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { CommandPalette } from "@/components/ui/command-palette";
import { AIChat } from "@/components/ui/ai-chat";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "MIDLAJ",
    template: "%s | MIDLAJ",
  },
  description: "Senior Full Stack Developer specializing in Next.js, TypeScript, and AI-integrated web applications.",
  keywords: [
    "midlaj", 
    "midlajthonikkadavan", 
    "thonik", 
    "thonikkadavan", 
    "thoni", 
    "mid", 
    "best portfolio", 
    "ai creator", 
    "ai developer",
    "Next.js", 
    "React", 
    "TypeScript", 
    "Tailwind CSS", 
    "Full Stack Developer", 
    "Software Engineer"
  ],
  authors: [{ name: "MIDLAJ THONIKKADAVAN" }],
  creator: "MIDLAJ THONIKKADAVAN",
  metadataBase: new URL("https://midlaj-portfolio.vercel.app"), // Replace with actual domain when ready
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://midlaj-portfolio.vercel.app",
    title: "MIDLAJ",
    description: "Senior Full Stack Developer specializing in Next.js, TypeScript, and AI-integrated web applications.",
    siteName: "MIDLAJ",
    images: [
      {
        url: "/og-image.png", // Ensure you have this image in public/
        width: 1200,
        height: 630,
        alt: "MIDLAJ THONIKKADAVAN Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MIDLAJ",
    description: "Senior Full Stack Developer specializing in Next.js, TypeScript, and AI-integrated web applications.",
    images: ["/og-image.png"],
    creator: "@yourtwitterhandle", // Update with real handle
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${syne.variable} ${dmMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col antialiased bg-[var(--p-bg)] text-[var(--p-text)] selection:bg-[var(--p-accent)] selection:text-black">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <CommandPalette />
          {children}
          <AIChat />
        </ThemeProvider>
      </body>
    </html>
  );
}
