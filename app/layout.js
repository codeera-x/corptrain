import { Inter } from 'next/font/google';
import "./globals.css";
import { Header } from "./components/Header";
import Footer from "./components/Footer";

const inter = Inter({
  subsets: ["latin"], 
  weight: ["400","500","600","700","800","900"]
 });

export const metadata = {
  title: "St. Marcina Hospital",
  description: "An Hospital Management System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={inter.className}
      >
        <Header />
          {children}
        <Footer />
      </body>
    </html>
  );
}
