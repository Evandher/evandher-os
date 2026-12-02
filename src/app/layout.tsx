import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { WorkspaceShell } from "@/components/layout/workspace-shell";
import {
  getSiteUrl,
  profile,
  getContactLinks,
  navigation,
  navigationGroups,
  workspace,
} from "@/config/site";
import { getCommands } from "@/lib/commands";
import { projects } from "@/data/projects";
import { experiments } from "@/data/lab";
import "@/styles/globals.css";
import "@/styles/workspace.css";

const GeistSans = localFont({
  src: "../../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});
const GeistMono = localFont({
  src: "../../node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  fallback: [
    "ui-monospace",
    "SFMono-Regular",
    "Menlo",
    "Monaco",
    "Consolas",
    "monospace",
  ],
});
const siteUrl = getSiteUrl();
export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: "Evandher OS · Software Engineer",
    template: "%s · Evandher OS",
  },
  description: profile.description,
  applicationName: "Evandher OS",
  authors: [{ name: profile.name }],
  openGraph: {
    title: "Evandher OS · Software Engineer",
    description: profile.description,
    type: "website",
    locale: "en_US",
    siteName: "Evandher OS",
  },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0C0D10" },
    { media: "(prefers-color-scheme: light)", color: "#F7F8FA" },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');var r=t==='light'?'light':t==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):'dark';document.documentElement.dataset.theme=r;document.documentElement.style.colorScheme=r;document.documentElement.dataset.sidebar=localStorage.getItem('sidebar-state')==='collapsed'?'collapsed':'expanded'}catch(e){}})()`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    description: profile.summary,
    ...(siteUrl ? { url: siteUrl } : {}),
    homeLocation: { "@type": "Country", name: profile.location },
    sameAs: getContactLinks()
      .filter((item) => item.label !== "Email")
      .map((item) => item.href),
  };
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <WorkspaceShell
          groups={navigationGroups}
          commands={getCommands()}
          labels={Object.fromEntries([
            ...navigation.map((item) => [item.href, item.label]),
            ...projects.map((item) => [`/projects/${item.slug}`, item.name]),
            ...experiments.map((item) => [`/lab/${item.slug}`, item.name]),
          ])}
          version={workspace.version}
          location={profile.location}
          timezone={profile.timezone}
          github={
            getContactLinks().find((link) => link.label === "GitHub")?.href
          }
        >
          {children}
        </WorkspaceShell>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(person).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
