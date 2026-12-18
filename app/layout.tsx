import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        {children}
        {/* Bas de page commun : liens légaux et fonction de rétractation (accessible en permanence) */}
        <footer className="bg-[#f7f4ef] px-6 pb-8 pt-4 text-center text-xs text-gray-500">
          <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <a href="/mentions-legales" className="hover:text-[#8c6b34] hover:underline">Mentions légales</a>
            <a href="/cgv" className="hover:text-[#8c6b34] hover:underline">CGV</a>
            <a href="/confidentialite" className="hover:text-[#8c6b34] hover:underline">Confidentialité</a>
            <a href="/retractation" className="font-medium text-[#8c6b34] underline">Se rétracter du contrat</a>
          </nav>
        </footer>
      </body>
    </html>
  );
}
