import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Insurance Advisor",
  description: "Small business insurance guidance for solopreneurs",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background">
        <div className="mx-auto max-w-5xl px-4 py-8">{children}</div>
      </body>
    </html>
  );
}
