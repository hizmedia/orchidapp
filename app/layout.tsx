import type { Metadata } from "next";
import { Inter, Host_Grotesk, Instrument_Serif } from "next/font/google";
import ScrollProgress from "@/components/ScrollProgress";
import FloatingCTA from "@/components/FloatingCTA";
import { SITE_URL, SITE_NAME } from "@/lib/meta";
import "./globals.css";

// Orchid's own pairing: Host Grotesk for headlines, Inter for reading. Instrument Serif
// is the one added accent (italic, once per section at most) for a more editorial, legal feel.
// Variable names are kept from the brand guide template so every component picks these up.
const inter = Inter({
  variable: "--font-nunito",
  subsets: ["latin"],
  display: "swap",
});

const hostGrotesk = Host_Grotesk({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-dancing-script",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Orchid AI",
  description: "Criminal case management, CRM, compliance and audit for UK criminal law firms.",
  applicationName: SITE_NAME,
  robots: { index: false, follow: false },
  icons: { icon: "/icon.svg", apple: "/app-icon.png" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      className={`${inter.variable} ${hostGrotesk.variable} ${instrumentSerif.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){document.documentElement.classList.add('reveal-ready');try{var t=localStorage.getItem("theme");if(t==="dark"){document.documentElement.classList.add("dark");}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <ScrollProgress />
        {children}
        <FloatingCTA />
      </body>
    </html>
  );
}
