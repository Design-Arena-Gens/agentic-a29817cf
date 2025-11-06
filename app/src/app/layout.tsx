import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "How to Use AI | Practical Guide",
  description:
    "Step-by-step playbook, tools, and best practices for using artificial intelligence effectively in daily work.",
  openGraph: {
    title: "How to Use AI | Practical Guide",
    description:
      "Step-by-step playbook, tools, and best practices for using artificial intelligence effectively in daily work.",
    url: "https://agentic-a29817cf.vercel.app",
    siteName: "How to Use AI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Use AI | Practical Guide",
    description:
      "A practical framework, prompts, and workflows to make AI part of your daily toolkit.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-slate-950 antialiased text-slate-100`}
      >
        {children}
      </body>
    </html>
  );
}
