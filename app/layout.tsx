import "@fontsource-variable/dm-sans";
import "@fontsource-variable/noto-sans-myanmar";
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Pizza Company • Myanmar",
  description: "Browse the menu in English or Myanmar.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
