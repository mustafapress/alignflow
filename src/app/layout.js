import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import AuthProvider from "./context/AuthProvider";
import { Toaster } from 'react-hot-toast'; // Import the Toaster component
import Footer from "@/components/Footer";
import Background from "@/components/Background";
import { SpeedInsights } from "@vercel/speed-insights/next";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "AlignFlow",
  description: "A collaborative project management tool.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          {/* This component is what makes the toasts appear on screen */}
          <Toaster 
            position="bottom-center"
            toastOptions={{
              duration: 4000,
            }}
          />
          <Background />
          <Navbar />
          <main >{children}
          <SpeedInsights />
          </main>
        </AuthProvider>
        <Footer />
      </body>
    </html>
  );
}