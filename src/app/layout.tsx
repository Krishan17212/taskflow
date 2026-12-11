import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import Providers from "@/components/Providers";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Taskflow · Plan it, drag it, get it done",
  description:
    "A kanban board for your own tasks. Drag cards from yet to start to completed.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e4e8ee" },
    { media: "(prefers-color-scheme: dark)", color: "#25282f" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <ClerkProvider>
      <html lang="en" className={jakarta.variable} suppressHydrationWarning>
        <body className="min-h-dvh">
          <Providers>
            {children}
            <Toaster position="bottom-center" />
          </Providers>
        </body>
      </html>
    </ClerkProvider>
  );
}
