import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { cn } from "@/lib/utils";
import { GoogleAnalytics } from '@next/third-parties/google'



const monsterTruck = localFont({
  src: "./fonts/monstertruck.ttf",
  variable: "--font-monster-truck",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
});

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        geist.variable,
        monsterTruck.variable
      )}
    >
      
      <body>
        <ThemeProvider>{children}</ThemeProvider>
        <GoogleAnalytics gaId="G-RB09SYKME3" />
      </body>
    </html>
  );
}