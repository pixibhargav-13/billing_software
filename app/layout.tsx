import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ComingSoon from "@/components/ComingSoon";

// Coming Soon mode: every route shows the Coming Soon screen while this is on.
// The real site code is untouched — set COMING_SOON=false (env var) to go live.
const COMING_SOON = process.env.COMING_SOON !== "false";

export const metadata: Metadata = {
  title: "Acuentra — Medical Billing & Virtual Healthcare Staffing",
  description:
    "Acuentra delivers end-to-end medical billing, revenue cycle management, and virtual healthcare staffing for modern practices.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">
        {COMING_SOON ? (
          <ComingSoon />
        ) : (
          <>
            <Navbar />
            <main className="min-h-screen">{children}</main>
            <Footer />
          </>
        )}
      </body>
    </html>
  );
}
