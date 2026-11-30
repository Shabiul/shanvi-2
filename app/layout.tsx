import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Providers, Cursor, ScrollProgress } from "@/components/motion";
import { PhotoViewer } from "@/components/photo-viewer";
import { EnquiryPopup } from "@/components/enquiry-popup";
import { Nav, Footer, Fabs } from "@/components/chrome";
import { JsonLd } from "@/components/ui";
import { site } from "@/lib/content";
import { organizationSchema, websiteSchema } from "@/lib/schema-data";

const instrument = Instrument_Serif({ weight: "400", style: ["italic", "normal"], subsets: ["latin"], variable: "--font-instrument", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Mini Bus & Tempo Traveller Rental in Bangalore | Shanvi Tours & Travels",
    template: "%s",
  },
  description:
    `Shanvi Tours & Travels Bangalore: 12+1 to 49+1 seater tempo traveller, mini bus & luxury coach rental with verified driver. ${site.rating}★ Google rated, AIS-140 GPS, 100% Yellow Board, 24/7 dispatch.`,
  authors: [{ name: "Shanvi Tours & Travels Bangalore" }],
  // Google favicons must be a multiple of 48px: app/favicon.ico (48x48) plus a 192px PNG.
  icons: { icon: [{ url: "/images/icon-192.png", sizes: "192x192", type: "image/png" }, { url: "/images/fav.png", sizes: "32x32", type: "image/png" }], apple: "/images/apple-touch-icon.png" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    images: [{ url: "/images/coach/coach-sunset-side.jpg", width: 1600, height: 1200, alt: "Shanvi Tours & Travels Bangalore Bus Rental Fleet" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  other: { "geo.region": "IN-KA", "geo.placename": "Bangalore, Karnataka, India", "geo.position": "12.9401;77.4822", ICBM: "12.9401, 77.4822" },
};

export const viewport: Viewport = { themeColor: "#fbfaf7", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${instrument.variable} ${manrope.variable}`}>
      <body className="">
        <noscript>
          <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-544VDS5V" height="0" width="0" style={{ display: "none", visibility: "hidden" }} title="Google Tag Manager" />
        </noscript>
        <JsonLd data={websiteSchema} />
        <JsonLd data={organizationSchema} />
        <Providers>
          <ScrollProgress />
          <Cursor />
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink">
            Skip to content
          </a>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
          <Fabs />
          <PhotoViewer />
          <EnquiryPopup />
        </Providers>
        {/* Google Tag Manager (container GTM-544VDS5V): official loader plus the gtag() helper. Disclosed in the Privacy Policy. */}
        <Script id="gtm" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-544VDS5V');`}
        </Script>
        {/* Microsoft Clarity (project zlmpvtklj7, linked to Bing Webmaster Tools). Disclosed in the Privacy Policy. */}
        <Script id="ms-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","zlmpvtklj7");`}
        </Script>
      </body>
    </html>
  );
}
