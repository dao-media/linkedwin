import type { Metadata } from "next";
import { Source_Sans_3 } from "next/font/google";
import { headers } from "next/headers";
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

const title = "LinkedWin — Content HQ";

export async function generateMetadata(): Promise<Metadata> {
  if (!SANDBOX) return { title, description: "Personal LinkedIn content headquarters" };

  // The demo's link is shared publicly, so it gets a preview image. Crawlers need a full URL,
  // and the host differs per deploy.
  const host = (await headers()).get("host") ?? "localhost:3000";
  const description =
    "Try LinkedWin in a read-only demo: plan LinkedIn posts, browse the archive and see what's working.";
  const image = {
    url: `https://${host}${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/social.jpg`,
    width: 1200,
    height: 630,
    alt: "LinkedWin as a sign on a blue wall, its W covered in LinkedIn posts that stream in from the left",
  };
  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: { type: "website", siteName: "LinkedWin", title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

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
