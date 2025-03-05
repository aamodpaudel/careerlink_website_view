import { Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/screens/footer";
import { Toaster } from "sonner";

const manRope = Manrope({
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={
          manRope.className +
          " w-screen h-screen max-w-[1680px] mx-auto px-4 md:px-8 lg:px-16 overflow-x-hidden"
        }
      >
        <Navbar />
        {children}
        <Toaster />
        <Footer />
      </body>
    </html>
  );
}
