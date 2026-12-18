"use client";

// Visite interactive Évidence (18/12/2026) : page publique ouverte par lien ou QR code.
// Bien vide : curseur avant / après sur chaque pièce. Bien habité : visuels valorisés.
// Aucune donnée personnelle n'est affichée (ni nom du client, ni adresse du bien).
import { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";

const API_URL = "https://poetic-youthfulness-production-fecb.up.railway.app";

type Piece = {
  type: "avant_apres" | "photo";
  titre: string;
  avant?: string;
  apres?: string;
  image?: string;
  mention: string | null;
};
type Marque = { type: "pro" | "evidence"; nom: string; logo: string | null; telephone: string | null; site: string | null };
type Visite = {
  habite: boolean;
  titre: string | null;
  marque: Marque;
  pieces: Piece[];
  video: { verticale: string | null; horizontale: string | null } | null;
  matterport?: string | null;
  disponibleJusquau: string | null;
};

const lienSite = (site: string) =>
  site.includes("@") ? `mailto:${site}` : /^https?:\/\//i.test(site) ? site : `https://${site}`;

function Comparateur({ piece }: { piece: Piece }) {
  const [position, setPosition] = useState(50);
  const boite = useRef<HTMLDivElement>(null);
  const glisse = useRef(false);

  const placer = useCallback((clientX: number) => {
    const r = boite.current?.getBoundingClientRect();
    if (!r || r.width === 0) return;
    setPosition(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  }, []);

  return (
    <div>
      <div
        ref={boite}
        className="relative w-full touch-pan-y select-none overflow-hidden rounded-3xl bg-[#ece6dc]"
        onPointerDown={(e) => {
          glisse.current = true;
          (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
          placer(e.clientX);
        }}
        onPointerMove={(e) => glisse.current && placer(e.clientX)}
        onPointerUp={() => (glisse.current = false)}
        onPointerCancel={() => (glisse.current = false)}
      >
        <img src={piece.avant} alt={`${piece.titre}, avant`} className="block h-auto w-full" draggable={false} />
        <img
          src={piece.apres}
          alt={`${piece.titre}, après`}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ clipPath: `inset(0 0 0 ${position}%)` }}
          draggable={false}
        />
        <div className="pointer-events-none absolute inset-y-0" style={{ left: `${position}%` }}>
          <div className="h-full w-0.5 -translate-x-1/2 bg-white shadow" />
          <div className="absolute top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-sm text-[#8c6b34] shadow-md">
            ⇆
          </div>
        </div>
        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/55 px-3 py-1 text-xs text-white">Avant</span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-black/55 px-3 py-1 text-xs text-white">Après</span>
        {piece.mention && (
          <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-black/55 px-3 py-1 text-[11px] text-white">
            {piece.mention}
          </span>
        )}
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(position)}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label="Comparer avant et après"
        className="mt-4 w-full accent-[#b88a44]"
      />
      <p className="text-center text-xs text-gray-400">Faites glisser pour comparer avant et après</p>
    </div>
  );
}

// Visite 3D Matterport de l'agence : rien n'est chargé depuis Matterport avant le
// clic du visiteur (pas de cookie tiers sans action de sa part)
function Visite3D({ url }: { url: string }) {
  const [lancee, setLancee] = useState(false);
  return (
    <section className="mt-8 rounded-[32px] bg-white p-4 shadow-sm md:p-6">
      <p className="mb-4 text-center text-lg font-medium">Visite 3D</p>
      <div className="relative w-full overflow-hidden rounded-2xl bg-[#ece6dc]" style={{ aspectRatio: "16 / 9" }}>
        {lancee ? (
          <iframe
            src={`${url}&play=1`}
            title="Visite 3D Matterport"
            allow="xr-spatial-tracking; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setLancee(true)}
            className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center"
          >
            <span className="rounded-full bg-[#b88a44] px-6 py-3 text-sm font-medium text-white shadow-md">Lancer la visite 3D</span>
            <span className="text-xs text-gray-500">Contenu fourni par Matterport</span>
          </button>
        )}
      </div>
      <p className="mt-3 text-center text-xs">
        <a href={url} target="_blank" rel="noopener noreferrer" className="text-[#8c6b34] underline">
          Ouvrir la visite 3D dans un nouvel onglet
        </a>
      </p>
    </section>
  );
}

function Photo({ piece }: { piece: Piece }) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-[#ece6dc]">
      <img src={piece.image} alt={piece.titre} className="block h-auto w-full" />
      {piece.mention && (
        <span className="absolute bottom-3 right-3 rounded-full bg-black/55 px-3 py-1 text-[11px] text-white">{piece.mention}</span>
      )}
    </div>
  );
}

export default function VisitePage() {
  const params = useParams();
  const code = String(params?.code || "");
  const [etat, setEtat] = useState<"chargement" | "ok" | "introuvable" | "expiree" | "erreur">("chargement");
  const [visite, setVisite] = useState<Visite | null>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!code) return;
    fetch(`${API_URL}/api/visite/${encodeURIComponent(code)}`)
      .then(async (res) => {
        if (res.status === 404) return setEtat("introuvable");
        if (res.status === 410) return setEtat("expiree");
        if (!res.ok) return setEtat("erreur");
        setVisite(await res.json());
        setEtat("ok");
      })
      .catch(() => setEtat("erreur"));
  }, [code]);

  const pieces = visite?.pieces || [];
  const aller = useCallback(
    (i: number) => setIndex(() => (pieces.length === 0 ? 0 : (i + pieces.length) % pieces.length)),
    [pieces.length]
  );

  useEffect(() => {
    const touche = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") aller(index + 1);
      if (e.key === "ArrowLeft") aller(index - 1);
    };
    window.addEventListener("keydown", touche);
    return () => window.removeEventListener("keydown", touche);
  }, [aller, index]);

  if (etat !== "ok" || !visite) {
    const messages = {
      chargement: ["Chargement de la visite…", ""],
      introuvable: ["Visite introuvable", "Vérifiez le lien qui vous a été transmis."],
      expiree: ["Cette visite n'est plus disponible", "Les visites restent en ligne 6 mois."],
      erreur: ["Visite momentanément indisponible", "Réessayez dans quelques instants."],
    } as const;
    const [titre, detail] = messages[etat === "ok" ? "chargement" : etat];
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#f7f4ef] px-6 text-center text-[#1f1f1f]">
        <div>
          <p className="text-xl font-medium">{titre}</p>
          {detail && <p className="mt-2 text-sm text-gray-500">{detail}</p>}
        </div>
      </div>
    );
  }

  const m = visite.marque;
  const piece = pieces[index];
  const video = visite.video?.horizontale || visite.video?.verticale || null;
  // Projet « Photos telles quelles » : aucun visuel transformé, donc ni avant / après ni avertissement
  const avantApres = pieces.some((p) => p.type === "avant_apres");
  const transforme = pieces.some((p) => !!p.mention);

  return (
    <div className="min-h-screen bg-[#f7f4ef] text-[#1f1f1f]">
      <header className="border-b border-[#e8dfd2] bg-white px-6 py-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 text-center">
          {m.logo && <img src={m.logo} alt={m.nom} className="max-h-16 max-w-[220px] object-contain" />}
          <p className="font-serif text-2xl tracking-wide md:text-3xl">{m.nom}</p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 md:px-6">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-[#8c6b34]">
            {avantApres ? "Visite en images · Avant / Après" : "Visite en images"}
          </p>
          {visite.titre && <h1 className="mt-2 text-2xl font-semibold md:text-3xl">{visite.titre}</h1>}
          {transforme && (
            <p className="mt-2 text-xs text-gray-500">
              {visite.habite ? "Mise en valeur virtuelle" : "Projection virtuelle d'aménagement"} : les visuels transformés ne
              représentent pas l&apos;état réel du bien.
            </p>
          )}
        </div>

        {visite.matterport && <Visite3D url={visite.matterport} />}

        {pieces.length === 0 ? (
          <p className="mt-12 text-center text-gray-500">La visite est en préparation.</p>
        ) : (
          <>
            <nav className="mt-8 flex gap-2 overflow-x-auto pb-2" aria-label="Pièces du bien">
              {pieces.map((p, i) => (
                <button
                  key={`${p.titre}-${i}`}
                  type="button"
                  onClick={() => aller(i)}
                  className={
                    "shrink-0 rounded-full border px-4 py-2 text-sm transition " +
                    (i === index
                      ? "border-[#b88a44] bg-[#b88a44] text-white"
                      : "border-[#d8c5a2] bg-white text-gray-700 hover:bg-[#faf6ef]")
                  }
                >
                  {p.titre}
                </button>
              ))}
            </nav>

            <section className="mt-4 rounded-[32px] bg-white p-4 shadow-sm md:p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => aller(index - 1)}
                  className="rounded-full border border-[#d8c5a2] px-4 py-2 text-sm"
                  aria-label="Pièce précédente"
                >
                  ←
                </button>
                <p className="text-center text-lg font-medium">
                  {piece.titre}
                  <span className="ml-2 text-xs font-normal text-gray-400">
                    {index + 1} / {pieces.length}
                  </span>
                </p>
                <button
                  type="button"
                  onClick={() => aller(index + 1)}
                  className="rounded-full border border-[#d8c5a2] px-4 py-2 text-sm"
                  aria-label="Pièce suivante"
                >
                  →
                </button>
              </div>
              {piece.type === "avant_apres" ? <Comparateur key={index} piece={piece} /> : <Photo piece={piece} />}
            </section>
          </>
        )}

        {video && (
          <section className="mt-8 rounded-[32px] bg-white p-4 shadow-sm md:p-6">
            <p className="mb-4 text-center text-lg font-medium">La vidéo du bien</p>
            <video src={video} controls playsInline preload="metadata" className="mx-auto max-h-[560px] w-full rounded-2xl bg-black" />
          </section>
        )}

        <footer className="mt-10 text-center text-sm text-gray-600">
          {m.type === "pro" ? (
            <div className="space-y-1">
              <p className="font-serif text-lg text-[#1f1f1f]">{m.nom}</p>
              {m.telephone && (
                <p>
                  <a href={`tel:${m.telephone.replace(/\s/g, "")}`} className="text-[#8c6b34] underline">
                    {m.telephone}
                  </a>
                </p>
              )}
              {m.site && (
                <p>
                  <a href={lienSite(m.site)} target="_blank" rel="noopener noreferrer" className="text-[#8c6b34] underline">
                    {m.site}
                  </a>
                </p>
              )}
            </div>
          ) : (
            <p className="text-xs text-gray-500">Réalisé avec Évidence Home Staging</p>
          )}
        </footer>
      </main>
    </div>
  );
}
