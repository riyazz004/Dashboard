import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AppSidebar from "@/components/AppSidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "NexBoard – Admin Dashboard",
  description: "Modern admin dashboard built with Next.js and shadcn/ui",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen bg-zinc-50 dark:bg-zinc-950 font-sans">
        <div className="flex min-h-screen">
          <AppSidebar />
          <div className="flex flex-col flex-1 min-w-0">{children}</div>
        </div>
      </body>
    </html>
  );
}
