import { JetBrains_Mono, Manrope } from "next/font/google";

// The studio design uses two fonts, one job each: Manrope for all text, JetBrains Mono for small labels
// and numbering. Loaded here, not in the root layout, so only the home page downloads them.
export const studioSans = Manrope({ subsets: ["latin"], variable: "--font-studio", display: "swap" });
export const studioMono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-studio-mono", display: "swap" });
