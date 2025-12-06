import "@/styles/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = { title: "Rabin Khandakar — Portfolio" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="vibrant">
      <body className="min-h-screen flex flex-col bg-base-200">
        <Navbar />
        <main className="flex-grow pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
