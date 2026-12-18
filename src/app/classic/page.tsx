import type { Metadata } from "next";
import { Albert_Sans } from "next/font/google";
import HomeV2Shell from "@/components/home-v2/HomeV2Shell";
import ScrollStage from "@/components/home-v2/directions/stage/ScrollStage";

const albert = Albert_Sans({ subsets: ["latin"], variable: "--hv-font", display: "swap" });

// Retired home page (the Minesweeper site), kept reachable but out of search results.
export const metadata: Metadata = {
  title: "Cody Jung | Classic",
  robots: { index: false, follow: false },
};

export default function ClassicHome() {
  return (
    <div className={albert.variable} style={{ display: "contents" }}>
      <HomeV2Shell>
        <ScrollStage />
      </HomeV2Shell>
    </div>
  );
}
