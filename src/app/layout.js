import "./globals.css";
import { Poppins } from "next/font/google";
import Header from "@/components/header/Header";
import Navbar from "@/components/navbar/Navbar";
import TopFooter from "@/components/footer/Top_footer/TopFooter";
import Footer from "@/components/footer/Footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Tech_Store",
  description: "Tech Store E-commerce App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${poppins.className}  antialiased`}>
        <Header />
        <Navbar />
        {children}
        <TopFooter />
        <Footer />
      </body>
    </html>
  );
}
