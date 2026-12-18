import { Schibsted_Grotesk } from "next/font/google";
import ColumnPage from "@/components/variants/column/ColumnPage";

const font = Schibsted_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--col-font", display: "swap" });

export default function Home() {
  return <ColumnPage fontClass={font.variable} />;
}
