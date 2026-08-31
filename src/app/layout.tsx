import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Confetti Playground",
  description: "A tiny interactive canvas for making a little noise.",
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
