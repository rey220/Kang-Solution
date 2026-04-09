import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Kang Solution – Konstruksi Terpercaya",
  description: "Kang Solution adalah perusahaan konstruksi profesional yang melayani berbagai proyek bangunan, renovasi, dan manajemen konstruksi di Indonesia.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}