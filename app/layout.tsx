import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vaxora — Never miss an order again.",
  description:
    "Vaxora answers your restaurant's phone 24/7, takes the order and sends it to the kitchen.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
