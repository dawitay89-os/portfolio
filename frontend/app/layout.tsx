import type { Metadata } from "next";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Portfolio — Full Stack Developer",
  description: "Full-stack developer specializing in React, Next.js, Node.js and 3D web experiences.",
  keywords: ["developer", "portfolio", "react", "nextjs", "nodejs", "fullstack"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
