import { Plus_Jakarta_Sans, Public_Sans } from "next/font/google";

export const fontDisplay = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const fontBody = Public_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500"],
});
