import type { Metadata } from "next";
import { Quicksand, Caveat } from "next/font/google";
import "./globals.css";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-quicksand",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PawsAndGo — Neighborhood Dog Walking",
  description:
    "Small-group dog walks, hand-crafted treats, and neighborhood-rooted care for the local pack.",
  metadataBase: new URL("https://pawsandgo.example"),
  openGraph: {
    title: "PawsAndGo — Neighborhood Dog Walking",
    description:
      "Small-group dog walks, hand-crafted treats, and neighborhood-rooted care.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`light ${quicksand.variable} ${caveat.variable}`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
      </head>
      <body className="bg-background text-on-background antialiased selection:bg-sunny selection:text-bark overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
