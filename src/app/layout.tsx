import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { DesktopShell } from "@/components/desktop/desktop-shell";
import { LanguageProvider, Localized } from "@/components/interactive/language";
import { DesktopWelcome } from "@/components/desktop/welcome";
import { desktopApps } from "@/config/desktop";
import { technologyGroups } from "@/data/profile";
import {
  getSiteUrl,
  profile,
  getContactLinks,
  navigation,
  workspace,
} from "@/config/site";
import { getCommands } from "@/lib/commands";
import { projects } from "@/data/projects";
import { experiments } from "@/data/lab";
import "@/styles/globals.css";
import "@/styles/workspace.css";
import "@/styles/desktop.css";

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
    default: `Evandher OS · ${profile.role}`,
    template: "%s · Evandher OS",
  },
  description: profile.description,
  applicationName: "Evandher OS",
  authors: [{ name: profile.name }],
  openGraph: {
    title: `Evandher OS · ${profile.role}`,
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

const themeScript = `(function(){try{var t=localStorage.getItem('theme');var r=t==='light'?'light':t==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):'dark';document.documentElement.dataset.theme=r;document.documentElement.style.colorScheme=r;var l=localStorage.getItem('evandher-language');document.documentElement.lang=l==='es'||l!=='en'&&navigator.language.startsWith('es')?'es':'en'}catch(e){}})()`;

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
        <LanguageProvider>
          <Localized>
            <a className="skip-link" href="#main-content">
              Skip to content
            </a>
            <DesktopShell
              apps={desktopApps}
              welcome={<DesktopWelcome />}
              profile={{
                name: profile.name,
                role: profile.role,
                location: profile.location,
                summary: profile.summary,
                experience: profile.experienceSummary,
                skills: technologyGroups
                  .filter((group) => group.name !== "Currently exploring")
                  .flatMap((group) => [...group.items]),
                contact: getContactLinks(),
              }}
              commands={getCommands()}
              labels={Object.fromEntries([
                ["/", "Welcome"],
                ...navigation.map((item) => [item.href, item.label]),
                ...projects.map((item) => [
                  `/projects/${item.slug}`,
                  item.name,
                ]),
                ...experiments.map((item) => [`/lab/${item.slug}`, item.name]),
              ])}
              version={workspace.version}
              timezone={profile.timezone}
            >
              {children}
            </DesktopShell>
          </Localized>
        </LanguageProvider>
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
