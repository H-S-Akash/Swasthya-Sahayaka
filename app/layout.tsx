import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Swasthya Sahayak (स्वास्थ्य सहायक) - Ayushman Bharat PM-JAY Eligibility Kiosk",
  description: "An AI-powered eligibility assistant for village service centres in India to verify Ayushman Bharat PM-JAY healthcare benefits and documents.",
  keywords: ["Ayushman Bharat", "PM-JAY", "Swasthya Sahayak", "CSC Kiosk", "Healthcare Eligibility", "e-KYC"],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#059669",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col antialiased selection:bg-emerald-100 selection:text-emerald-900">
        {children}
      </body>
    </html>
  );
}
