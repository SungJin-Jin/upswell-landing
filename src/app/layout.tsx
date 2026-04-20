import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Upswell — Get Paid To Dine Out",
  description:
    "Discover local restaurants, complete quizzes, dine out, and earn real cash rewards. Join thousands of food lovers earning with Upswell.",
  openGraph: {
    title: "Upswell — Get Paid To Dine Out",
    description: "Earn cash rewards just for dining at local restaurants.",
    siteName: "Upswell",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
