"use client";

// Visite interactive Évidence (18/12/2026) : lien à partager, bouton « Copier »
// et QR code téléchargeable (PNG), pour la page projet PRO et la page de suivi.
import { useEffect, useRef, useState } from "react";
import qrcode from "qrcode-generator";

type Visite = { url: string; disponibleJusquau: string | null; expiree: boolean };

const dateFr = (d: string | null) =>
  d ? new Date(`${d}T12:00:00Z`).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }) : "";

export default function LienVisite({ visite, arrondi = "rounded-[32px]" }: { visite: Visite; arrondi?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [png, setPng] = useState("");
  const [copie, setCopie] = useState(false);

  useEffect(() => {
    if (visite.expiree || !canvasRef.current) return;
    const qr = qrcode(0, "M");
    qr.addData(visite.url);
    qr.make();
    const n = qr.getModuleCount();
    const marge = 4;
    const taille = 12; // pixels par module : environ 500 px, net à l'impression
    const cote = (n + marge * 2) * taille;
    const canvas = canvasRef.current;
    canvas.width = cote;
    canvas.height = cote;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, cote, cote);
    ctx.fillStyle = "#1f1f1f";
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (qr.isDark(r, c)) ctx.fillRect((c + marge) * taille, (r + marge) * taille, taille, taille);
      }
    }
    setPng(canvas.toDataURL("image/png"));
  }, [visite.url, visite.expiree]);

  const copier = async () => {
    try {
      await navigator.clipboard.writeText(visite.url);
      setCopie(true);
      setTimeout(() => setCopie(false), 2000);
    } catch {
      window.prompt("Copiez le lien de la visite :", visite.url);
    }
  };

  if (visite.expiree) {
    return (
      <section className={`${arrondi} bg-white p-8 text-center shadow-sm`}>
        <p className="text-lg font-medium">Visite expirée</p>
        <p className="mt-2 text-sm text-gray-500">Les visites restent en ligne 6 mois.</p>
      </section>
    );
  }

  return (
    <section className={`${arrondi} bg-white p-8 shadow-sm`}>
      <div className="flex flex-col items-center gap-8 md:flex-row md:items-center">
        <div className="flex-1 text-center md:text-left">
          <p className="text-lg font-medium">Votre visite en images</p>
          <p className="mt-2 text-sm text-gray-600">
            Partagez ce lien avec les acquéreurs : ils parcourent le bien pièce par pièce, sur téléphone comme sur ordinateur.
          </p>
          <p className="mt-4 break-all rounded-2xl bg-[#faf6ef] px-4 py-3 text-xs text-gray-700">{visite.url}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-3 md:justify-start">
            <a
              href={visite.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl bg-[#b88a44] px-5 py-2 text-sm font-medium text-white"
            >
              Voir la visite
            </a>
            <button
              type="button"
              onClick={copier}
              className="rounded-2xl border border-[#d8c5a2] px-5 py-2 text-sm transition hover:bg-[#f7f4ef]"
            >
              {copie ? "Lien copié ✓" : "Copier le lien"}
            </button>
          </div>
          {visite.disponibleJusquau && (
            <p className="mt-4 text-xs text-gray-400">En ligne jusqu&apos;au {dateFr(visite.disponibleJusquau)}.</p>
          )}
        </div>
        <div className="text-center">
          <canvas ref={canvasRef} className="mx-auto h-40 w-40 rounded-xl border border-[#efe6d8]" aria-label="QR code de la visite" />
          {png && (
            <a
              href={png}
              download="qr-code-visite.png"
              className="mt-3 inline-block rounded-xl border border-[#d8c5a2] px-4 py-2 text-xs transition hover:bg-[#f7f4ef]"
            >
              Télécharger le QR code
            </a>
          )}
          <p className="mt-2 text-[11px] text-gray-400">Pour une vitrine, une affiche ou un flyer</p>
        </div>
      </div>
    </section>
  );
}
