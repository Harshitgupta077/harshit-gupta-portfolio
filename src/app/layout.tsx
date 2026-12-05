import type { Metadata } from "next";
import { Poppins, Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/lib/theme-provider";
import "./globals.css";

const display = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = "https://harshit-gupta-portfolio-hg.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Harshit Gupta Portfolio",
  description:
    "Portfolio of Harshit Gupta, a data scientist specializing in machine learning, Python, SQL, and Power BI — building models, dashboards, and analysis that turn raw data into decisions.",
  keywords: [
    "Harshit Gupta",
    "Data Scientist",
    "Machine Learning",
    "Data Analyst",
    "Data Analytics",
    "Business Intelligence",
    "Power BI Developer",
    "Python",
    "SQL",
    "scikit-learn",
  ],
  authors: [{ name: "Harshit Gupta" }],
  alternates: { canonical: siteUrl },
  openGraph: {
    title: "Harshit Gupta Portfolio",
    description:
      "Portfolio of Harshit Gupta — machine learning, SQL, Python, and Power BI projects that turn raw data into decisions.",
    url: siteUrl,
    siteName: "Harshit Gupta Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Harshit Gupta Portfolio",
    description:
      "Portfolio of Harshit Gupta — machine learning, SQL, Python, and Power BI projects that turn raw data into decisions.",
  },
  robots: { index: true, follow: true },
  verification: { google: "X3xthBEmEv3B690sTJpWWtxQ_B7s0_EZEsb5eEXmaIk" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${display.variable} ${body.variable} ${mono.variable} font-body`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
