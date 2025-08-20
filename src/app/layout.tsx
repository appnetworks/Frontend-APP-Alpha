"use client";

import { Geist, Geist_Mono } from "next/font/google";
import { usePathname } from "next/navigation";
import { ThemeProvider } from "@/components/themes/ThemeContext";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import "@/styles/globals.css";
import Header from "@/components/pages/layouts/headers/header";
import Footer from "@/components/pages/layouts/footers/footer";
import { geistMono, geistSans } from "./fonts/font-family";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isDashboard = pathname.startsWith("/dashboard");
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <NextThemesProvider attribute="class" defaultTheme="system" enableSystem>
          <ThemeProvider>
            {!isDashboard && <Header />}

            {children}

            {!isDashboard && <Footer />}
          </ThemeProvider>
        </NextThemesProvider>
      </body>
    </html>
  );
}
