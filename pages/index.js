import Head from "next/head";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import { profile } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <Head>
        <title>
          {profile.name} | {profile.role}
        </title>
        <meta
          name="description"
          content={`${profile.role} for local businesses.`}
        />
        <meta property="og:title" content={profile.name} />
        <meta
          property="og:description"
          content={`${profile.role} for local businesses.`}
        />
        <meta property="og:type" content="website" />
      </Head>
      <main id="main-content">
        <Hero />
        <Projects />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
