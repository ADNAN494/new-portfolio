import { Syne, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({ subsets: ["latin"], variable: "--font-syne", weight: ["600", "700", "800"] });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", weight: ["400", "500"] });

export const metadata = {
  title: "Arsalan Ahmed — MERN Stack Developer",
  description:
    "Full-stack developer with 3+ years of experience building products with MongoDB, Express, React and Node.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${syne.variable} ${manrope.variable} ${jetbrains.variable} font-body bg-ink text-fog antialiased`}>
        {children}
      </body>
    </html>
  );
}
