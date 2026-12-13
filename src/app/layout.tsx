import type { Metadata } from "next";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./globals.css";
export const metadata: Metadata = {
  title: "Glauber Queiroz Advocacia | Curitiba, PR",
  description:
    "Atendimento jurídico para pessoas e empresas em Curitiba. Conheça as áreas de atuação e agende uma consulta.",
  icons: { icon: "/Captura de tela 2025-07-23 010727.png" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
