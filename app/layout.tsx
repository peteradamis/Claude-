import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TrialAd AI - Clinical Trial Ad Generator",
  description: "Transform clinical trial protocols into IRB-compliant Facebook ads in seconds. AI-powered patient recruitment made simple.",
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
