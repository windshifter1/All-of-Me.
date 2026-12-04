import type { Metadata, Viewport } from "next";
import {
  Caveat,
  DM_Sans,
  Instrument_Serif,
  JetBrains_Mono,
  Syne,
} from "next/font/google";
import { BoardProvider } from "@/context/BoardContext";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import "./globals.css";

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const instrument = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const caveat = Caveat({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "Me. — All of Me.",
  description:
    "Personal Everything-About-Me OS: memories, pulse, projects, dock, and spotlight — local-first.",
  applicationName: "All of Me.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Me.",
  },
  formatDetection: {
    telephone: false,
  },
  manifest: `${basePath}/manifest.webmanifest`,
  icons: {
    icon: [
      { url: `${basePath}/icons/icon-192.png`, sizes: "192x192", type: "image/png" },
      { url: `${basePath}/icons/icon-512.png`, sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: `${basePath}/icons/apple-touch-icon.png`, sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0C",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="mobile-web-app-capable" content="yes" />
        <link rel="apple-touch-icon" href={`${basePath}/icons/apple-touch-icon.png`} />
      </head>
      <body
        className={`${syne.variable} ${dmSans.variable} ${instrument.variable} ${jetbrains.variable} ${caveat.variable} antialiased`}
      >
        <BoardProvider>
          {children}
          <ServiceWorkerRegister />
        </BoardProvider>
      </body>
    </html>
  );
}
