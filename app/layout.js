import { Bricolage_Grotesque, Inter } from "next/font/google";
import { Toaster } from "@/components/toaster";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

export const metadata = {
  title: { default: "BinGo", template: "%s | BinGo" },
  description: "Smart waste collection and recycling platform",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${bricolage.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Before the pages, so it is ready when a page shows a toast while opening */}
        <Toaster />
        {children}
      </body>
    </html>
  );
}
