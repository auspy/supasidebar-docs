import { Layout, Navbar } from "nextra-theme-docs";
import { Head, Search } from "nextra/components";
import { getPageMap } from "nextra/page-map";
import { AiCraftedBadge } from "@/components/AiCraftedBadge";
import "nextra-theme-docs/style.css";
import "./globals.css";

const SITE_URL = "https://supasidebar.com";
const DOCS_URL = "https://docs.supasidebar.com";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "SupaSidebar",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
      sameAs: [
        "https://x.com/supasidebar",
        "https://instagram.com/supasidebar",
        "https://github.com/auspy",
        "https://linkedin.com/company/supasidebar",
        "https://discord.gg/47eSkJQfSz",
        "https://alternativeto.net/software/supasidebar/",
        "https://www.youtube.com/@supasidebarapp",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${DOCS_URL}/#website`,
      name: "SupaSidebar Documentation",
      url: DOCS_URL,
      description:
        "Official documentation for SupaSidebar, the macOS sidebar app that works with every browser.",
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#organization` },
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#software` },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${DOCS_URL}/?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export const metadata = {
  metadataBase: new URL("https://docs.supasidebar.com"),
  title: "SupaSidebar Documentation",
  description: "Official docs for SupaSidebar, the macOS sidebar app for every browser - manage tabs, bookmarks, files, and apps across Safari, Chrome, and more.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "SupaSidebar Documentation",
    description: "Official docs for SupaSidebar, the macOS sidebar app for every browser - manage tabs, bookmarks, files, and apps across Safari, Chrome, and more.",
    siteName: "SupaSidebar Docs",
    type: "website",
    url: "https://docs.supasidebar.com",
    images: ["/opengraph-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "SupaSidebar Documentation",
    description: "Official docs for SupaSidebar, the macOS sidebar app for every browser - manage tabs, bookmarks, files, and apps across Safari, Chrome, and more.",
    images: ["/opengraph-image.png"],
  },
};

const navbar = (
  <Navbar
    logo={
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <img src="/logo.png" alt="SupaSidebar" width={32} height={32} />
        <span style={{ fontWeight: "bold" }}>SupaSidebar / Docs</span>
      </div>
    }
    projectLink="https://github.com/auspy/supasidebar-docs"
  >
    {/* Additional navbar items */}
    <a
      href="https://discord.gg/47eSkJQfSz"
      target="_blank"
      rel="noopener noreferrer"
      title="Join our Discord"
      style={{
        display: "flex",
        alignItems: "center",
        color: "#4B5563",
      }}
    >
      <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor">
        <path d="M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612" />
      </svg>
    </a>
    <a
      href="https://supasidebar.com"
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "flex",
        alignItems: "center",
        gap: "4px",
        padding: "4px 8px",
        borderRadius: "6px",
        fontSize: "14px",
        fontWeight: 500,
        color: "white",
        backgroundColor: "#4338CA",
        textDecoration: "none",
      }}
    >
      Download
    </a>
  </Navbar>
);

export default async function RootLayout({ children }) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
    >
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>
      <body>
        <Layout
          pageMap={await getPageMap()}
          navbar={navbar}
          darkMode={false}
          search={
            <div className="ai-crafted-search">
              <AiCraftedBadge />
              <Search />
            </div>
          }
        >
          {children}
        </Layout>
      </body>
    </html>
  );
}
