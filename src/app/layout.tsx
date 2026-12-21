import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { SkipLink } from "@/components/ui";
import { site } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.tagline,
  applicationName: site.name,
  openGraph: { title: site.name, description: site.tagline, type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

/** Root shell only. Each route group ((marketing), (app)) brings its own chrome and <main>. */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${jakarta.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Restore the saved sidebar/dashboard layout before first paint (no flash). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{for(const n of["sidebar","dashboard"]){const v=localStorage.getItem("jobsearch."+n);if(v==="collapsed")document.documentElement.setAttribute("data-"+n,v)}}catch(e){}`,
          }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        <SkipLink />
        {children}
      </body>
    </html>
  );
}
