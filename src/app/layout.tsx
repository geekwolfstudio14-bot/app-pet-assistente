import type { Metadata } from "next";
import "./globals.css";
import AuthProvider from "@/components/custom/auth-provider";

export const metadata: Metadata = {
  title: "PetCare+ - Cuidado Inteligente para seu Pet",
  description: "Aplicativo completo de assistência e acompanhamento para animais de estimação",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
