// The frame around every page: header at the top, footer at the bottom.
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

// The browser tab title. "%s" is replaced by each page's own title.
export const metadata: Metadata = {
  title: {
    default: "IAS 1 to IFRS 18: a guide for finance teams in Pakistan",
    template: "%s | IAS 1 to IFRS 18",
  },
  description:
    "A practice site that helps finance teams in Pakistan prepare for the move from IAS 1 to IFRS 18.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
