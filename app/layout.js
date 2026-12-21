import { Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

export const metadata = {
  title: { default: "Bechedaw.com — Community Buy & Sell Marketplace", template: "%s | Bechedaw.com" },
  description: "Buy and sell pre-owned goods in your community with verified sellers, moderated listings and secure payments.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="bechedaw" className={jakarta.variable}>
      <body>
        {children}
        <Toaster position="top-right" toastOptions={{ style: { borderRadius: "12px" } }} />
      </body>
    </html>
  );
}
