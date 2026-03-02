import { Inter } from "next/font/google";
import "./globals.css";
import Provider from "@/components/Provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Umaira Fatima | Full Stack Web Developer | MERN & JavaScript Developer",
  description:
    "Umaira Fatima is a Full Stack Web Developer. She builds fast, clean, and responsive web apps using React, Node.js, Express, and MongoDB.",
  keywords: [
    "Umaira Fatima",
    "Full Stack Developer",
    "MERN Developer",
    "JavaScript Developer",
    "React Node Developer",
    
  ],
  authors: [{ name: "Umaira Fatima" }],
  creator: "Umaira Fatima",
  publisher: "Umaira Fatima",
  metadataBase: new URL("https://your-portfolio-link.com"),
  formatDetection: { email: true },
  openGraph: {
    title: "| Umaira Fatima | Full Stack Developer | React, Node, MongoDB",
    description:
      "Explore the portfolio of Umaira Fatima, a Full Stack Developer skilled in MERN stack – building modern web apps with React, Node.js, and MongoDB.",
    url: "https://your-portfolio-link.com",
    siteName: "Umaira Fatima",
    images: [{ url: "/contact/me.png", width: 600, height: 600 }],
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: [{ url: "/contact/me.png" , sizes: "32x32", type: "image/png"  }],
    shortcut: "/contact/me.png",
    apple: "/contact/me.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} bg-small bg-fixed bg-cover bg-center min-h-screen`}
      >
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}