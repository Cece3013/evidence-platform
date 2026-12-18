// Visites interactives (18/12/2026) : pages publiques partagées par lien,
// jamais référencées par les moteurs de recherche.
export const metadata = {
  title: "Visite en images",
  robots: { index: false, follow: false },
};

export default function VisiteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
