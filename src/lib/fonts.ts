import localFont from "next/font/local";

// Use bundled variable fonts in every build, including previews.
// Each family has its own SIL Open Font License alongside the files.
export const manrope = localFont({
  src: "./Manrope-Variable.woff",
  weight: "200 800",
  style: "normal",
  variable: "--font-manrope",
  display: "swap",
});

export const outfit = localFont({
  src: "./Outfit-Variable.woff",
  weight: "100 900",
  style: "normal",
  variable: "--font-outfit",
  display: "swap",
});

// Maintenance page only.
export const plusJakarta = localFont({
  src: "./PlusJakartaSans-Variable.woff",
  weight: "200 800",
  style: "normal",
  variable: "--font-jakarta",
  display: "swap",
});

export const playfair = localFont({
  src: [
    { path: "./PlayfairDisplay-Variable.woff", weight: "400 900", style: "normal" },
    { path: "./PlayfairDisplay-Italic-Variable.woff", weight: "400 900", style: "italic" },
  ],
  variable: "--font-playfair",
  display: "swap",
});
