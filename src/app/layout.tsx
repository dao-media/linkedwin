import type { Metadata } from "next";
import { Source_Sans_3 } from "next/font/google";
import { TimeZoneProvider } from "@/components/TimeZoneProvider";
import { getTimeZone } from "@/lib/profile";
import { SANDBOX } from "@/lib/sandbox";
import "./globals.css";

// Every page reads live data; without this, Calendar, Content Library etc. freeze at build time.
export const dynamic = "force-dynamic";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
});

export const metadata: Metadata = {
  title: "LinkedWin — Content HQ",
  description: "Personal LinkedIn content headquarters",
  ...(SANDBOX && { robots: { index: false, follow: false } }),
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Login and error pages still have to load if the database is unreachable
  const timeZone = await getTimeZone().catch(() => undefined);
  return (
    <html lang="en" className={`${sourceSans.variable} h-full antialiased`}>
      <body className={`${sourceSans.className} min-h-full`}>
        <TimeZoneProvider timeZone={timeZone}>{children}</TimeZoneProvider>
      </body>
    </html>
  );
}
