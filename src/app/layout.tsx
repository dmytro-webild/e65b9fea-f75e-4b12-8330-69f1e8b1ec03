import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Nunito_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Sanitary & Plumbing Stores Kolkata - Luxury Bathroom Solutions',
  description: 'Discover premium sanitary ware, designer faucets, and comprehensive plumbing solutions in Kolkata. We offer high-end bathroom accessories comparable to Jaquar, Kohler, and Cera for discerning homeowners, architects, and contractors.',
  keywords: ["sanitary ware, plumbing solutions, bathroom accessories, luxury bathrooms, designer faucets, Kolkata, Jaquar, Kohler, Cera, premium products, high-end, home renovation, contractors, architects"],
  openGraph: {
    "title": "Sanitary & Plumbing Stores Kolkata - Luxury Bathroom Solutions",
    "description": "Discover premium sanitary ware, designer faucets, and comprehensive plumbing solutions in Kolkata for discerning homeowners, architects, and contractors.",
    "url": "https://www.sanitaryplumbingkolkata.com",
    "siteName": "Sanitary & Plumbing Stores",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/luxury-bathroom-design-with-modern-fixtures-marble-generated-by-ai_188544-21598.jpg",
        "alt": "Luxury modern bathroom interior design"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Sanitary & Plumbing Stores Kolkata - Luxury Bathroom Solutions",
    "description": "Discover premium sanitary ware, designer faucets, and comprehensive plumbing solutions in Kolkata for discerning homeowners, architects, and contractors.",
    "images": [
      "http://img.b2bpic.net/free-photo/luxury-bathroom-design-with-modern-fixtures-marble-generated-by-ai_188544-21598.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${nunitoSans.variable} antialiased`}>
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
