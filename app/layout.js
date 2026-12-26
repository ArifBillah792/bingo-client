import { Toaster } from "@/components/toaster";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata = {
  title: { default: "BinGo", template: "%s | BinGo" },
  description: "Smart waste collection and recycling platform",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${fontVariables} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Before the pages, so it is ready when a page shows a toast while opening */}
        <Toaster />
        {children}
      </body>
    </html>
  );
}
