import {
  Amiri,
  Figtree,
  Libre_Caslon_Display,
  Libre_Caslon_Text,
} from "next/font/google";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
});

const caslonDisplay = Libre_Caslon_Display({
  variable: "--font-caslon-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const caslonText = Libre_Caslon_Text({
  variable: "--font-caslon-text",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  preload: false,
});

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic"],
  weight: "700",
  display: "swap",
  preload: false,
});

export const malamFonts = [figtree, caslonDisplay, caslonText, amiri]
  .map((font) => font.variable)
  .join(" ");
