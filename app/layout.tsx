import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Everyone Is Watching | Surveillance, from Snowden to Morocco",
  description:
    "A visual essay in six parts: the Snowden leak, the tools of surveillance, big data, and three case studies from China, Palestine and Morocco.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
