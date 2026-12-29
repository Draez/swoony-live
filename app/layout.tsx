import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const bowlby = localFont({
  src: "./fonts/bowlby-one.woff2",
  weight: "400",
  variable: "--font-bowlby",
});

const schibsted = localFont({
  src: "./fonts/schibsted-grotesk.woff2",
  weight: "400 900",
  variable: "--font-schibsted",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: "Viba: kuka täällä sopii sinulle?",
  description:
    "Skannaa koodi baarin ovella. Näet, ketkä paikalla ovat sinkkuja, miksi sopisitte yhteen ja miten jutun saa alkuun.",
  openGraph: {
    title: "Kuka täällä sopii sinulle?",
    description: "Skannaa koodi baarin ovella, niin näet, ketkä paikalla ovat sinkkuja.",
    type: "website",
    locale: "fi_FI",
    ...(siteUrl ? { url: siteUrl } : {}),
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFB9D2",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // Alla oleva skripti lisää luokan js ennen hydraatiota, siksi suppressHydrationWarning.
    <html
      lang="fi"
      className={`${bowlby.variable} ${schibsted.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
