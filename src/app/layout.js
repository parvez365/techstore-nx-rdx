import "./globals.css";
import "react-toastify/dist/ReactToastify.css";
import { cn } from "@/lib/utils";
import { Poppins } from "next/font/google";
import { ToastContainer } from "react-toastify";
import ReduxProviders from "./providers/ReduxProviders";
import { ThemeProviders } from "./providers/ThemeProviders";

import Navbar from "./layout/navbar/Navbar";
import Footer from "./layout/footer/Footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "tech-store",
  description: "Tech store E-commerce app",
  icons: {icon: "/logo.svg" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn(`${poppins.className} antialiased flex flex-col min-h-dvh`)}>
        <ReduxProviders>
          <ThemeProviders>
            <Navbar />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
            <div id="portal-root"></div>
            <ToastContainer />
          </ThemeProviders>
        </ReduxProviders>
      </body>
    </html>
  );
}
