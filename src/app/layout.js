import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/mutual-components/navbar";
import Footer from "@/mutual-components/Footer";
import { getSiteUrl } from "@/lib/siteUrl";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});


export const metadata = {
  metadataBase: getSiteUrl(),
  title: "Leafio | AI Plant Identifier & Care Guide",
  description:
    "Identify plants, spot possible health issues, and get practical plant care guidance with Leafio.",
  applicationName: "Leafio",
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#4E6B01",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-US" className={`${poppins.variable} h-full antialiased`}>
      <body className={`${poppins.className} flex min-h-full flex-col`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
