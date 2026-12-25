import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://portofolio-radita.vercel.app"),
  title: {
    default: "Radita Oktavia Eka Putri | Portofolio",
    template: "%s | Radita Oktavia Eka Putri",
  },
  description: "Portofolio Radita Oktavia Eka Putri, siswa SMK calon Junior Web Developer di Kelas Industri UBIG.",
  openGraph: {
    title: "Radita Oktavia Eka Putri | Portofolio",
    description: "Portofolio Radita Oktavia Eka Putri, siswa SMK calon Junior Web Developer di Kelas Industri UBIG.",
    url: "/",
    siteName: "Portofolio Radita Oktavia Eka Putri",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Navbar />
        {children}
        <Footer />
        <Toaster position="top-center" />
      </body>
    </html>
  );
}