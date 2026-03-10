import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  metadataBase: new URL("https://shunxee.xyz"),
  title: {
    default: "Xee Blog",
    template: "%s | Xee Blog",
  },
  description: "A blog by ShunXee.",
  keywords: ["Next.js", "React", "TypeScript", "Blog", "Markdown"],
  authors: [{ name: "ShunXee" }],
  creator: "ShunXee",
  openGraph: {
    title: "Xee Blog",
    description: "A blog by ShunXee.",
    url: "https://shunxee.xyz",
    siteName: "Xee Blog",
    locale: "zh_CN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        <SiteHeader />
        <SiteShell>{children}</SiteShell>
        <SiteFooter />
      </body>
    </html>
  );
}
