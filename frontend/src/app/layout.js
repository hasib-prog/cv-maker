import "./globals.css";
import Navbar from "@/components/Navbar";
import { AuthProvider } from "@/context/AuthContext";

export const metadata = {
  title: "CareerCV",
  description: "AI-powered CV Builder for Students"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-mist font-body text-slate-800">
        <AuthProvider>
          <Navbar />
          <main className="mx-auto min-h-[calc(100vh-80px)] max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}
