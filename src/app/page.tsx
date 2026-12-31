import type { Metadata } from "next";
import MainContent from "@templates/MainContent";
import { SITE_URL } from "./lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: SITE_URL,
  },
};

export default function Home() {
  return <MainContent />;
}
