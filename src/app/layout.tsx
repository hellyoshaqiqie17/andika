import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Agent Portfolio | Building Autonomous AI Experiences",
  description: "Modern AI Agent portfolio featuring neo-brutalist design with playful, experimental, and premium aesthetics. Showcasing autonomous AI experiences for the future.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
