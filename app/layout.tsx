// app/layout.tsx
import "./globals.css";
import NavBar from "./components/NavBar";
// import FooterBase from "./components/Footer";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#f3cedd] over-flow-x-hidden">
        <NavBar />
        <main>{children}</main>
        {/* <FooterBase/> */}
      </body>
    </html>
  );
}
