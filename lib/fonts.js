import { Bricolage_Grotesque, Inter } from "next/font/google";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

// Class names for <html>. globals.css uses the two variables.
export const fontVariables = `${inter.variable} ${bricolage.variable}`;
