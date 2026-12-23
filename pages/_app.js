import { Fraunces, Inter } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Header from "@/components/Header";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import CustomCursor from "@/components/CustomCursor";
import "@/styles/globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export default function App({ Component, pageProps }) {
  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />
      <SmoothScrollProvider>
        <div
          className={`${fraunces.variable} ${inter.variable} min-h-screen font-body`}
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-bg focus:px-4 focus:py-3"
          >
            Skip to content
          </a>
          <Header />
          <Component {...pageProps} />
        </div>
      </SmoothScrollProvider>
      <Analytics />
      <SpeedInsights />
    </MotionConfig>
  );
}
