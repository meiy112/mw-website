import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maggie Weng",
  description: "Personal website - Maggie Weng",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
