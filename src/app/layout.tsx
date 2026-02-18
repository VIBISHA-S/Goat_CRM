import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const font = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Goat Mastermind | Exclusive Media Cohort",
  description: "Apply for the exclusive media growth cohort.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={font.className}>
        {children}
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
