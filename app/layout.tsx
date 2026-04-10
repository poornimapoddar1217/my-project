import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aaditya Engineering Associates | Engineering, Design & CAD Services",
  description:
    "Professional Engineering, Design, Detailing & Auto CAD Services for Mechanical, Civil, Structural & Electrical projects. Located in Bhilai, Chhattisgarh.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
