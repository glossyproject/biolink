import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { cn } from "@/lib/utils";
import { GoogleAnalytics } from '@next/third-parties/google'
import Script from "next/script";

export const metadata: Metadata = {
  metadataBase: new URL("https://glossyautogroup.com"),
  applicationName: "Glossy Auto Pangkalan Bun",
  title: {
    default: "Glossy Auto Pangkalan Bun | Salon Mobil, Detailing, Variasi & Bengkel Mobil",
    template: "%s | Glossy Auto Pangkalan Bun",
  },
  description:
    "Glossy Auto Pangkalan Bun adalah bengkel mobil, variasi mobil, salon mobil, detailing mobil, cuci mobil, repaint mobil, cat mobil, coating mobil, dan modifikasi mobil terpercaya di Pangkalan Bun untuk kebutuhan perawatan, estetika, dan performa kendaraan Anda.",
  keywords: [
    "bengkel mobil Pangkalan Bun",
    "bengkel variasi mobil Pangkalan Bun",
    "variasi mobil Pangkalan Bun",
    "modifikasi mobil Pangkalan Bun",
    "repaint mobil Pangkalan Bun",
    "cat mobil Pangkalan Bun",
    "cat body mobil Pangkalan Bun",
    "coating mobil Pangkalan Bun",
    "ceramic coating mobil Pangkalan Bun",
    "nano coating mobil Pangkalan Bun",
    "salon mobil Pangkalan Bun",
    "detailing mobil Pangkalan Bun",
    "auto detailing Pangkalan Bun",
    "car detailing Pangkalan Bun",
    "cuci mobil Pangkalan Bun",
    "wash car Pangkalan Bun",
    "servis mobil Pangkalan Bun",
    "repair mobil Pangkalan Bun",
    "kaca film mobil Pangkalan Bun",
    "pasang kaca film mobil Pangkalan Bun",
    "audio mobil Pangkalan Bun",
    "head unit android Pangkalan Bun",
    "lampu mobil Pangkalan Bun",
    "stiker mobil Pangkalan Bun",
    "wrapping mobil Pangkalan Bun",
    "karpet mobil premium Pangkalan Bun",
    "anti karat mobil Pangkalan Bun",
    "interior mobil Pangkalan Bun",
    "eksterior mobil Pangkalan Bun",
    "body kit mobil Pangkalan Bun",
    "velg mobil Pangkalan Bun",
    "aksesori mobil Pangkalan Bun",
    "Glossy Auto Pangkalan Bun",
    "Glossy Auto Group Pangkalan Bun",
    "pangkalan bun salon mobil",
    "pangkalan bun detailing mobil",
    "bengkel cat mobil pangkalan bun",
    "cuci mobil pangkalan bun",
    "variasi mobil pangkalan bun"
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Glossy Auto Pangkalan Bun",
    description:
      "Bengkel mobil, variasi mobil, repaint mobil, cat mobil, coating mobil, detailing mobil, cuci mobil, dan salon mobil di Pangkalan Bun.",
    url: "/",
    siteName: "Glossy Auto",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Glossy Auto Pangkalan Bun",
    description:
      "Bengkel mobil, variasi mobil, repaint mobil, cat mobil, coating mobil, detailing mobil, cuci mobil, dan salon mobil di Pangkalan Bun.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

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
      lang="id"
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
        <Script
          id="tiktok-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function (w, d, t) {
                w.TiktokAnalyticsObject = t;
                var ttq = w[t] = w[t] || [];
                ttq.methods = ["page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie", "holdConsent", "revokeConsent", "grantConsent"];
                ttq.setAndDefer = function (t, e) {
                  t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))); };
                };
                for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
                ttq.instance = function (t) {
                  for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n]);
                  return e;
                };
                ttq.load = function (e, n) {
                  var r = "https://analytics.tiktok.com/i18n/pixel/events.js";
                  ttq._i = ttq._i || {};
                  ttq._i[e] = [];
                  ttq._i[e]._u = r;
                  ttq._t = ttq._t || {};
                  ttq._t[e] = +new Date;
                  ttq._o = ttq._o || {};
                  ttq._o[e] = n || {};
                  n = document.createElement("script");
                  n.type = "text/javascript";
                  n.async = true;
                  n.src = r + "?sdkid=" + e + "&lib=" + t;
                  e = document.getElementsByTagName("script")[0];
                  e.parentNode.insertBefore(n, e);
                };
                ttq.load("DA79JD3C77U44RJM80T0");
                ttq.page();
              }(window, document, "ttq");
            `,
          }}
        />
      </body>
    </html>
  );
}