import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PetPal - Seu Companheiro de Cuidados Pet",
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
        {children}
      </body>
    </html>
  );
}
