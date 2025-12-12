import "./globals.css";
import "react-toastify/dist/ReactToastify.css";
import { cn } from "@/lib/utils";
import { Poppins } from "next/font/google";
import { ToastContainer } from "react-toastify";
import ReduxProviders from "./XyzProviders/ReduxProviders";
import { ThemeProviders } from "./XyzProviders/ThemeProviders";

import Header from "@/components/layout/header/Header";
import Navbar from "@/components/layout/navbar/Navbar";
import TopFooter from "@/components/layout/footer/topFooter/TopFooter";
import Footer from "@/components/layout/footer/Footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Tech_store",
  description: "Tech store E-commerce app",
  icons: {icon: "/logo.svg" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn(`${poppins.className} antialiased flex flex-col min-h-screen`)}>
        <ReduxProviders>
          <ThemeProviders>
            <Header />
            <Navbar />
            <main className="flex-grow">
              {children}
            </main>
            <TopFooter />
            <Footer />
            <ToastContainer />
          </ThemeProviders>
        </ReduxProviders>
      </body>
    </html>
  );
}
