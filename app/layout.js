import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./globals.css";
import "../styles/layout.css";

export const metadata = {
  title: "PDF Slice | Plain Text to Plain English",
  description: "Instantly summarize dense PDFs and text.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <div className="container">
          <Navbar />
          <main className="layout-main">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
