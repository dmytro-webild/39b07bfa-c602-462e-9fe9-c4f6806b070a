import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import { Roboto } from "next/font/google";
import "./globals.css";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";

const halant = Halant({
  variable: "--font-halant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
});

export const metadata: Metadata = {
  title: "Syrian Store | Luxury Jewelry - Rings & Necklaces",
  description: "Discover exquisite handcrafted jewelry at Syrian Store. Premium rings and necklaces designed with elegance and luxury. Over 20 years of expertise in fine jewelry.",
  keywords: "luxury jewelry, engagement rings, necklaces, gold jewelry, handcrafted jewelry, premium accessories",
  metadataBase: new URL("https://syrianstore.com"),
  alternates: {
    canonical: "https://syrianstore.com",
  },
  openGraph: {
    title: "Syrian Store | Luxury Jewelry Collection",
    description: "Exquisite handcrafted rings and necklaces in gold and precious stones. Experience true luxury with Syrian Store.",
    url: "https://syrianstore.com",
    siteName: "Syrian Store",
    type: "website",
    images: [
      {
        url: "http://img.b2bpic.net/free-photo/elegant-wedding-rings_1157-18930.jpg",
        alt: "Syrian Store Luxury Jewelry Collection",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Syrian Store | Luxury Jewelry",
    description: "Discover our exquisite collection of luxury jewelry pieces.",
    images: ["http://img.b2bpic.net/free-photo/elegant-wedding-rings_1157-18930.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body
          className={`${halant.variable} ${inter.variable} ${roboto.variable} antialiased`}
        >
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
          }}
        />
        </body>
      </ServiceWrapper>
    </html>
  );
}