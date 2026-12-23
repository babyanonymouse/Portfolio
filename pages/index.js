import Head from "next/head";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import { profile } from "@/data/portfolio";
import { siteDescription, siteTitle, siteUrl } from "@/lib/site";

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: profile.name,
    jobTitle: profile.role,
    url: siteUrl,
    description: siteDescription,
    sameAs: profile.socialLinks.map((link) => link.href),
    knowsAbout: ["Web development", "IT support"],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: profile.name,
    url: siteUrl,
    inLanguage: "en-KE",
    publisher: { "@id": `${siteUrl}/#person` },
  },
];

export default function Home() {
  return (
    <>
      <Head>
        <title>{siteTitle}</title>
        <meta name="description" content={siteDescription} />
        <meta name="author" content={profile.name} />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <meta name="theme-color" content="#f6f4ef" />
        <link rel="canonical" href={`${siteUrl}/`} />
        <meta property="og:locale" content="en_KE" />
        <meta property="og:site_name" content={profile.name} />
        <meta property="og:title" content={siteTitle} />
        <meta property="og:description" content={siteDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}/`} />
        <meta
          property="og:image"
          content={`${siteUrl}/images/profile.jpg`}
        />
        <meta property="og:image:width" content="1069" />
        <meta property="og:image:height" content="1083" />
        <meta property="og:image:alt" content="Portrait of Samuel Lwanga" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={siteTitle} />
        <meta name="twitter:description" content={siteDescription} />
        <meta
          name="twitter:image"
          content={`${siteUrl}/images/profile.jpg`}
        />
        <meta
          name="twitter:image:alt"
          content="Portrait of Samuel Lwanga"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </Head>
      <main id="main-content">
        <Hero />
        <Projects />
        <Services />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
