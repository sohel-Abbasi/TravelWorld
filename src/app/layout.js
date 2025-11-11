import "./globals.css";
import Footer from "@/components/common/Footer";
import NavbarWrapper from "@/components/common/NavbarWrapper";

export const metadata = {
  title: "TravelWorld - Meet. Match. Travel.",
  description: "Connect with travelers worldwide and plan your perfect trip",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        <NavbarWrapper />
        {children}
        <Footer />
      </body>
    </html>
  );
}
