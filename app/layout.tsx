import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";



const navigation = [
  { name: "About", href: "/#about" },
  { name: "Engagements", href: "/#work" },
  { name: "Blog", href: "/#blog" },
  { name: "Contact", href: "/#contact" },
];

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Personal Portfolio",
  description: "Personal portfolio website.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${bricolage.className} antialiased`}>
     <Header navigation={navigation} />
{children}
<Footer/>
      </body>
    </html>
  );
}