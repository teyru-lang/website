import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { ThemeProvider } from "next-themes";
import { MESSAGES } from "../i18n";
import "./globals.css";

export const metadata: Metadata = {
  title: "Teyru — Native programming language",
  description: MESSAGES.en.description,
  alternates: { canonical: "https://teyru.dev/" },
  openGraph: {
    title: "Teyru",
    type: "website",
    url: "https://teyru.dev/",
    locale: "en_US",
    description: MESSAGES.en.description,
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body>
        <ThemeProvider
          attribute="data-theme"
          storageKey="teyru:theme"
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
