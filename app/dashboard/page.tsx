"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardSidebar from "@/app/components/DashboardSidebar";
import ProtectedRoute from "@/app/components/ProtectedRoute";

const API_URL = "https://poetic-youthfulness-production-fecb.up.railway.app";

const OFFER_PHOTOS: Record<string, number> = {
  pro_starter: 10,
  pro_business: 30,
  pro_agency: 80,
};

// Types de pièces = modules des systèmes validés
const ROOM_TYPES_VIDE = [
  { id: "salon", label: "Salon" },
  { id: "salon_salle_a_manger", label: "Salon / Salle à manger" },
  { id: "cuisine", label: "Cuisine" },
  { id: "salle_bain", label: "Salle de bain" },
  { id: "chambre_parentale", label: "Chambre parentale" },
  { id: "chambre_enfant", label: "Chambre enfant" },
  { id: "chambre_ado", label: "Chambre ado" },
  { id: "entree", label: "Entrée" },
  { id: "balcon_terrasse", label: "Balcon / Terrasse" },
];

const ROOM_TYPES_HABITE = [
  { id: "salon", label: "Salon" },
  { id: "salon_salle_a_manger", label: "Salon / Salle à manger" },
  { id: "cuisine", label: "Cuisine" },
  { id: "salle_bain", label: "Salle de bain" },
  { id: "chambre_parentale", label: "Chambre parentale" },
  { id: "chambre_enfant", label: "Chambre enfant" },
  { id: "chambre_ado", label: "Chambre ado" },
  { id: "bureau", label: "Bureau" },
  { id: "entree", label: "Entrée" },
  { id: "balcon_terrasse", label: "Balcon / Terrasse" },
  { id: "jardin", label: "Jardin" },
];

// Bien habité : choix de l'agent pour le salon et le salon / salle à manger (24/10/2026).
// « Conserver » est présélectionné. La valeur est enregistrée comme le choix cuisine des biens vides.
// 24/10/2026 : étendu aux chambres (projection modernisée), à la cuisine et à la salle de bain
// (projection rénovée, avec mention « Projection de rénovation – travaux non inclus » sur l'image).
const PIECES_CHOIX_MOBILIER = [
  "salon",
  "salon_salle_a_manger",
  "chambre_parentale",
  "chambre_enfant",
  "chambre_ado",
  "cuisine",
  "salle_bain",
];
const OPTIONS_MOBILIER = [
  {
    id: "valorisation_douce",
    label: "Conserver le mobilier et la décoration",
    description: "Idéal pour les biens de caractère ou anciens : on valorise l'existant.",
  },
  {
    id: "projection_modernisee",
    label: "Projection modernisée",
    description: "Mobilier et décoration remplacés par un aménagement contemporain, pour aider les acheteurs à se projeter.",
  },
];
const OPTIONS_RENOVATION: Record<string, { titre: string; options: { id: string; label: string; description: string }[] }> = {
  cuisine: {
    titre: "Cuisine",
    options: [
      { id: "valorisation_douce", label: "Conserver la cuisine actuelle", description: "On valorise la cuisine existante : désencombrement, décoration et lumière." },
      {
        id: "projection_modernisee",
        label: "Projection rénovée",
        description: "Montrer à quoi pourrait ressembler la cuisine refaite, à implantation identique. La mention « Projection de rénovation – travaux non inclus » figure sur l'image.",
      },
    ],
  },
  salle_bain: {
    titre: "Salle de bain",
    options: [
      { id: "valorisation_douce", label: "Conserver la salle de bain actuelle", description: "On valorise la salle de bain existante : désencombrement, décoration et lumière." },
      {
        id: "projection_modernisee",
        label: "Projection rénovée",
        description: "Montrer à quoi pourrait ressembler la salle de bain refaite, à implantation identique. La mention « Projection de rénovation – travaux non inclus » figure sur l'image.",
      },
    ],
  },
};

type Etat = "envoi" | "verification" | "acceptee" | "choix" | "refusee" | "erreur" | "prete";

type Photo = {
  id: string;
  file: File;
  apercu: string;
  roomType: string;
  url?: string;
  etat: Etat;
  raison?: string;
  conseil?: string;
  verification?: any;
  jeton?: string;
  options?: { id: string; label: string; description: string }[];
  choixCuisine?: string;
};

// Vidéo (lot C) : photos complémentaires, montrées telles quelles dans la vidéo
type PhotoVideo = { id: string; preview: string; url?: string; etat: "envoi" | "prete" | "erreur"; piece?: string; raison?: string };
// Pièce de chaque photo complémentaire (nom affiché en haut de la photo dans la vidéo)
const PIECES_COMPLEMENT = [
  { id: "autre", label: "Autre (sans titre)" },
  { id: "facade", label: "Façade" },
  { id: "jardin", label: "Jardin" },
  { id: "balcon_terrasse", label: "Terrasse / Balcon" },
  { id: "vue", label: "Vue" },
  { id: "piscine", label: "Piscine" },
  { id: "entree", label: "Entrée" },
  { id: "salon", label: "Salon" },
  { id: "salle_a_manger", label: "Salle à manger" },
  { id: "cuisine", label: "Cuisine" },
  { id: "chambre", label: "Chambre" },
  { id: "salle_bain", label: "Salle de bain" },
  { id: "bureau", label: "Bureau" },
  { id: "garage", label: "Garage" },
];

const MAX_PHOTOS_VIDEO = 10; // photos du projet + photos complémentaires
// Projet « Vidéo ou visite seule » (18/12/2026) : photos telles quelles, non décomptées
const MAX_PHOTOS_SEULE = 20;
const COTE_MIN_PHOTO = 1000; // pixels sur le plus grand côté : en dessous, la photo est trop petite

// Dimensions d'une image avant envoi (null si le navigateur ne sait pas les lire)
async function dimensionsImage(file: File): Promise<{ w: number; h: number } | null> {
  try {
    const bmp = await createImageBitmap(file);
    const d = { w: bmp.width, h: bmp.height };
    bmp.close();
    return d;
  } catch {
    return null;
  }
}

export default function RealEstateStagingDashboard() {
  const router = useRouter();
  const [account, setAccount] = useState<any>(null);
  const [quota, setQuota] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [projectName, setProjectName] = useState("");
  const [typeBien, setTypeBien] = useState<"vide" | "habite" | "">("");
  // 1re étape : transformer les photos, ou vidéo / visite seule avec les photos telles quelles
  const [mode, setMode] = useState<"transformer" | "seule" | "">("");
  const [photos, setPhotos] = useState<Photo[]>([]);
  const photosRef = useRef<Photo[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  // Achat de photos supplémentaires
  const [quantiteAchat, setQuantiteAchat] = useState(5);
  const [achatEnCours, setAchatEnCours] = useState(false);
  const [messageAchat, setMessageAchat] = useState("");
  // Vidéo : case cochée par défaut, photos complémentaires facultatives
  const [creerVideo, setCreerVideo] = useState(true);
  // Visite interactive (18/12/2026) : compteur séparé des vidéos, titre facultatif
  const [creerVisite, setCreerVisite] = useState(true);
  const [titreVisite, setTitreVisite] = useState("");
  const [lienMatterport, setLienMatterport] = useState("");
  const [photosVideo, setPhotosVideo] = useState<PhotoVideo[]>([]);
  const compteurVideo = useRef(0);

  photosRef.current = photos;
  const isVide = typeBien === "vide";
  const seule = mode === "seule";
  const roomTypes = typeBien === "habite" ? ROOM_TYPES_HABITE : ROOM_TYPES_VIDE;

  useEffect(() => {
    fetchAccount();
    // Retour de Stripe après un achat : on confirme le paiement auprès du
    // serveur (qui crédite le solde), puis on relit le quota
    const sessionAchat = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("achat") : null;
    if (sessionAchat) {
      window.history.replaceState(null, "", "/dashboard");
      (async () => {
        try {
          const res = await fetch(API_URL + "/api/pro/projects/confirmer-achat", {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: "Bearer " + token() },
            body: JSON.stringify({ sessionId: sessionAchat }),
          });
          const data = await res.json();
          setMessageAchat(
            res.ok
              ? `Paiement reçu : ${data.quantite} photo(s) supplémentaire(s) ajoutée(s) à votre solde.`
              : data.error || "Paiement reçu, le crédit sera ajouté dans quelques instants."
          );
        } catch {
          setMessageAchat("Paiement reçu, le crédit sera ajouté dans quelques instants.");
        }
        fetchQuota();
      })();
    }
  }, []);

  const acheterPhotos = async () => {
    setMessageAchat("");
    setAchatEnCours(true);
    try {
      const res = await fetch(API_URL + "/api/pro/projects/acheter-photos", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + token() },
        body: JSON.stringify({ quantite: quantiteAchat }),
      });
      const data = await res.json();
      if (!res.ok || !data.checkoutUrl) {
        setMessageAchat(data.error || "Impossible de lancer l'achat.");
        setAchatEnCours(false);
        return;
      }
      window.location.href = data.checkoutUrl;
    } catch {
      setMessageAchat("Erreur réseau.");
      setAchatEnCours(false);
    }
  };

  const token = () => localStorage.getItem("evidence_pro_token");

  const fetchAccount = async () => {
    if (!token()) {
      router.push("/login");
      return;
    }
    try {
      const res = await fetch(API_URL + "/api/pro/auth/me", {
        headers: { Authorization: "Bearer " + token() },
      });
      if (!res.ok) {
        localStorage.removeItem("evidence_pro_token");
        router.push("/login");
        return;
      }
      setAccount(await res.json());
      fetchQuota();
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const fetchQuota = async () => {
    try {
      const res = await fetch(API_URL + "/api/pro/projects/quota", {
        headers: { Authorization: "Bearer " + token() },
      });
      if (res.ok) setQuota(await res.json());
    } catch {
      /* le quota reste simplement non affiché */
    }
  };

  const majPhoto = (id: string, changes: Partial<Photo>) => {
    setPhotos((prev) => prev.map((p) => (p.id === id ? { ...p, ...changes } : p)));
  };

  // ── Vérification d'une photo de bien vide (même contrôle que les particuliers)
  const verifierPhoto = async (id: string, url: string, roomType: string) => {
    majPhoto(id, { etat: "verification", raison: undefined, conseil: undefined, options: undefined, choixCuisine: undefined, verification: undefined, jeton: undefined });
    try {
      const res = await fetch(API_URL + "/api/payments/verifier-photo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, roomType }),
      });
      const data = await res.json();
      const actuelle = photosRef.current.find((p) => p.id === id);
      if (!actuelle || actuelle.roomType !== roomType) return;

      if (!res.ok) {
        majPhoto(id, { etat: "erreur", raison: data.error || "La vérification a échoué." });
      } else if (data.statut === "REFUSEE") {
        majPhoto(id, { etat: "refusee", raison: data.raison, conseil: data.conseil });
      } else if (data.statut === "CHOIX_CUISINE") {
        majPhoto(id, {
          etat: "choix",
          verification: data.verification,
          jeton: data.jeton,
          options: data.options,
          choixCuisine: data.recommandation,
        });
      } else {
        majPhoto(id, { etat: "acceptee", verification: data.verification, jeton: data.jeton });
      }
    } catch {
      majPhoto(id, { etat: "erreur", raison: "Erreur réseau pendant la vérification." });
    }
  };

  // ── Envoi sur Cloudinary puis vérification si bien vide
  const envoyerPhoto = async (photo: Photo, vide: boolean) => {
    try {
      const formData = new FormData();
      formData.append("photo", photo.file);
      const res = await fetch(API_URL + "/api/payments/upload-photo", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok || !data.url) {
        majPhoto(photo.id, { etat: "erreur", raison: data.error || "Envoi impossible." });
        return;
      }
      majPhoto(photo.id, { url: data.url });
      if (vide) {
        const actuelle = photosRef.current.find((p) => p.id === photo.id);
        await verifierPhoto(photo.id, data.url, actuelle?.roomType || photo.roomType);
      } else {
        majPhoto(photo.id, { etat: "prete" });
      }
    } catch {
      majPhoto(photo.id, { etat: "erreur", raison: "Erreur réseau pendant l'envoi." });
    }
  };

  const ajouterPhotos = (fichiers: File[]) => {
    const nouvelles: Photo[] = fichiers.map((file) => ({
      id: Math.random().toString(36).slice(2),
      file,
      apercu: URL.createObjectURL(file),
      roomType: roomTypes[0].id,
      etat: "envoi",
    }));
    setPhotos((prev) => [...prev, ...nouvelles]);
    nouvelles.forEach((p) => envoyerPhoto(p, isVide));
  };

  const changerPiece = (photo: Photo, roomType: string) => {
    majPhoto(photo.id, { roomType });
    if (isVide && photo.url) verifierPhoto(photo.id, photo.url, roomType);
  };

  const reessayer = (photo: Photo) => {
    if (photo.url && isVide) verifierPhoto(photo.id, photo.url, photo.roomType);
    else {
      majPhoto(photo.id, { etat: "envoi", raison: undefined });
      envoyerPhoto(photo, isVide);
    }
  };

  const retirer = (id: string) => setPhotos((prev) => prev.filter((p) => p.id !== id));

  const changerMode = (m: "transformer" | "seule") => {
    if (m === mode) return;
    if ((photos.length > 0 || photosVideo.length > 0) && !confirm("Changer de choix retire les photos déjà ajoutées. Continuer ?")) return;
    setPhotos([]);
    setPhotosVideo([]);
    setTypeBien("");
    setMode(m);
  };

  const changerTypeBien = (t: "vide" | "habite") => {
    if (photos.length > 0 && t !== typeBien) {
      if (!confirm("Changer le type de bien retire les photos déjà ajoutées. Continuer ?")) return;
      setPhotos([]);
    }
    setTypeBien(t);
  };

  const photoPrete = (p: Photo) =>
    isVide ? p.etat === "acceptee" || (p.etat === "choix" && !!p.choixCuisine) : p.etat === "prete";
  const toutesPretes = photos.length > 0 && photos.every(photoPrete);
  const enTraitement = photos.some((p) => p.etat === "envoi" || p.etat === "verification");
  const depasseQuota = quota ? photos.length > quota.restantes : false;

  // ── Vidéo : quota du mois et photos complémentaires (10 photos au plus en tout)
  const quotaVideoAtteint = quota ? (quota.videosRestantes ?? 1) <= 0 : false;
  const videoActive = creerVideo && !quotaVideoAtteint;
  const quotaVisiteAtteint = quota ? (quota.visitesRestantes ?? 1) <= 0 : false;
  const visiteActive = creerVisite && !quotaVisiteAtteint;
  const placesVideo = seule ? MAX_PHOTOS_SEULE : Math.max(0, MAX_PHOTOS_VIDEO - photos.length);
  const photosVideoEnvoyees = photosVideo.filter((p) => p.etat === "prete" && p.url).slice(0, placesVideo);
  const envoiVideoEnCours = (videoActive || seule) && photosVideo.some((p) => p.etat === "envoi");
  const pretSeule = seule && photosVideoEnvoyees.length > 0 && !envoiVideoEnCours && (videoActive || visiteActive);

  const ajouterPhotosVideo = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const restantes = placesVideo - photosVideo.length;
    const fichiers = Array.from(e.target.files || []).slice(0, Math.max(0, restantes));
    e.target.value = "";
    for (const file of fichiers) {
      compteurVideo.current += 1;
      const id = `video-${compteurVideo.current}`;
      setPhotosVideo((prev) => [...prev, { id, preview: URL.createObjectURL(file), etat: "envoi" }]);
      // Contrôle automatique : une photo trop petite serait floue dans la vidéo et la visite
      const dims = await dimensionsImage(file);
      if (dims && Math.max(dims.w, dims.h) < COTE_MIN_PHOTO) {
        setPhotosVideo((prev) => prev.map((p) => (p.id === id
          ? { ...p, etat: "erreur", raison: `Photo trop petite (moins de ${COTE_MIN_PHOTO} pixels) : utilisez l'original.` }
          : p)));
        continue;
      }
      try {
        const formData = new FormData();
        formData.append("photo", file);
        const res = await fetch(API_URL + "/api/payments/upload-photo", { method: "POST", body: formData });
        const data = await res.json();
        setPhotosVideo((prev) => prev.map((p) => (p.id === id
          ? (res.ok && data.url ? { ...p, url: data.url, etat: "prete" } : { ...p, etat: "erreur" })
          : p)));
      } catch {
        setPhotosVideo((prev) => prev.map((p) => (p.id === id ? { ...p, etat: "erreur" } : p)));
      }
    }
  };

  const retirerPhotoVideo = (id: string) => setPhotosVideo((prev) => prev.filter((p) => p.id !== id));

  // Projet « Vidéo ou visite seule » : photos telles quelles, aucune photo décomptée
  const envoyerSansRetouche = async () => {
    if (!videoActive && !visiteActive) return setMessage("Cochez « Créer la vidéo », « Créer la visite » ou les deux.");
    if (photosVideoEnvoyees.length === 0) return setMessage("Ajoutez au moins une photo.");
    if (envoiVideoEnCours) return setMessage("Patientez : les photos sont en cours d'envoi.");
    setSubmitting(true);
    try {
      const res = await fetch(API_URL + "/api/pro/projects/create", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + token() },
        body: JSON.stringify({
          mode: "sans_retouche",
          projectName: projectName.trim(),
          photosOriginales: photosVideoEnvoyees.map((p) => ({ url: p.url, piece: p.piece || "autre" })),
          video: videoActive,
          visite: visiteActive,
          titreVisite: visiteActive ? titreVisite.trim() : "",
          lienMatterport: visiteActive ? lienMatterport.trim() : "",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || "Erreur lors de la création du projet.");
      } else {
        setMessage(
          "Projet envoyé ! " +
            (videoActive && visiteActive ? "Votre vidéo et votre visite seront prêtes" : videoActive ? "Votre vidéo sera prête" : "Votre visite sera prête") +
            " dans quelques minutes : vous les retrouverez dans « Mes projets » et par e-mail."
        );
        setProjectName("");
        setMode("");
        setPhotosVideo([]);
        setCreerVideo(true);
        setCreerVisite(true);
        setTitreVisite("");
        setLienMatterport("");
        fetchQuota();
      }
    } catch {
      setMessage("Erreur réseau.");
    }
    setSubmitting(false);
  };

  const handleSubmitProject = async () => {
    setMessage("");
    if (!projectName.trim()) return setMessage("Veuillez entrer un nom de projet.");
    if (seule) return envoyerSansRetouche();
    if (!typeBien) return setMessage("Choisissez bien vide ou bien habité.");
    if (!toutesPretes) return setMessage("Toutes les photos doivent être acceptées avant l'envoi.");
    if (depasseQuota) return setMessage(`Il vous reste ${quota.restantes} photo(s).`);
    if (envoiVideoEnCours) return setMessage("Patientez : les photos de la vidéo sont en cours d'envoi.");

    setSubmitting(true);
    try {
      const res = await fetch(API_URL + "/api/pro/projects/create", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + token() },
        body: JSON.stringify({
          projectName: projectName.trim(),
          typeBien,
          photos: photos.map((p) => ({
            url: p.url,
            roomType: p.roomType,
            verification: p.verification,
            jeton: p.jeton,
            choixCuisine:
              p.etat === "choix"
                ? p.choixCuisine
                : !isVide && PIECES_CHOIX_MOBILIER.includes(p.roomType)
                ? p.choixCuisine || "valorisation_douce"
                : undefined,
          })),
          video: videoActive,
          photosVideo: videoActive ? photosVideoEnvoyees.map((p) => ({ url: p.url, piece: p.piece || "autre" })) : [],
          visite: visiteActive,
          titreVisite: visiteActive ? titreVisite.trim() : "",
          lienMatterport: visiteActive ? lienMatterport.trim() : "",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || "Erreur lors de la création du projet.");
      } else {
        setMessage(
          "Projet envoyé ! Vos visuels seront disponibles dans « Mes projets » après validation par notre équipe." +
            (videoActive ? " La vidéo sera créée dès la livraison des visuels." : "") +
            (visiteActive ? " La visite en images sera créée dès la livraison des visuels." : "")
        );
        setProjectName("");
        setTypeBien("");
        setPhotos([]);
        setPhotosVideo([]);
        setCreerVideo(true);
        setCreerVisite(true);
        setTitreVisite("");
        setLienMatterport("");
        fetchQuota();
      }
    } catch {
      setMessage("Erreur réseau.");
    }
    setSubmitting(false);
  };

  // Grille des photos telles quelles (photos complémentaires ou projet « Vidéo ou visite seule »)
  const grillePhotosVideo = photosVideo.length > 0 && (
    <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5">
      {photosVideo.map((p) => (
        <div key={p.id} className="relative">
          <img src={p.preview} alt="" className="h-20 w-full rounded-xl object-cover" />
          <button
            type="button"
            onClick={() => retirerPhotoVideo(p.id)}
            className="absolute right-1 top-1 rounded-full bg-white/90 px-2 text-xs"
            aria-label="Retirer la photo"
          >
            ✕
          </button>
          <select
            value={p.piece || "autre"}
            onChange={(e) => setPhotosVideo((prev) => prev.map((x) => (x.id === p.id ? { ...x, piece: e.target.value } : x)))}
            className="mt-1 w-full rounded-lg border border-[#e8dfd2] bg-white px-1 py-1 text-[11px]"
            aria-label="Pièce de la photo"
          >
            {PIECES_COMPLEMENT.map((o) => (
              <option key={o.id} value={o.id}>{o.label}</option>
            ))}
          </select>
          {p.etat === "envoi" && <p className="mt-1 text-[10px] text-gray-500">Envoi…</p>}
          {p.etat === "erreur" && <p className="mt-1 text-[10px] text-red-600">{p.raison || "Échec, retirez-la et réessayez"}</p>}
        </div>
      ))}
    </div>
);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f7f4ef]">
        <p className="text-gray-500">Chargement...</p>
      </div>
    );
  }

  const totalPhotos = account ? (OFFER_PHOTOS[account.offerId] || 0) : 0;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#f7f4ef] text-[#1f1f1f]">
        <header className="border-b border-[#e8dfd2] bg-white px-8 py-5 shadow-sm">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">
                Evidence Home-Staging
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Plateforme professionnelle de valorisation immobilière
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="rounded-2xl border border-[#d8c5a2] bg-[#faf6ef] px-5 py-3 text-right shadow-sm">
                <p className="text-xs uppercase tracking-wide text-[#8c6b34]">
                  {account?.offerName || "Abonnement"}
                </p>
                <p className="text-lg font-semibold">
                  {quota ? `${quota.restantes} photo(s) disponible(s)` : `${totalPhotos} photos incluses / mois`}
                </p>
                {quota && (
                  <p className="text-xs text-gray-500">
                    {quota.inclusRestantes} / {quota.inclus} incluses ce mois-ci
                    {quota.supplementaires > 0 ? ` + ${quota.supplementaires} supplémentaire(s)` : ""}
                  </p>
                )}
                {quota && quota.videosIncluses !== undefined && (
                  <p className="text-xs text-gray-500">
                    Vidéos : {quota.videosRestantes} / {quota.videosIncluses} restante(s) ce mois-ci
                  </p>
                )}
                {quota && quota.visitesIncluses !== undefined && (
                  <p className="text-xs text-gray-500">
                    Visites : {quota.visitesRestantes} / {quota.visitesIncluses} restante(s) ce mois-ci
                  </p>
                )}
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-8 py-8">
          <DashboardSidebar />

          <main className="col-span-10 space-y-8">
            <section className="rounded-[36px] bg-white p-8 shadow-sm">
              <p className="text-sm uppercase tracking-wide text-[#8c6b34]">
                Bienvenue
              </p>
              <h2 className="mt-2 text-3xl font-semibold">
                {account?.companyName || "Votre espace PRO"}
              </h2>
              <p className="mt-3 text-gray-500">
                {account?.email}
              </p>
            </section>

            <section className="rounded-3xl border-2 border-dashed border-[#d8c5a2] bg-white p-10">
              <h2 className="text-2xl font-semibold">Nouveau projet</h2>
              <p className="mt-2 text-gray-600">
                Un projet = un bien. Une photo par pièce, prise de l'angle le plus large possible, en journée.
              </p>

              <div className="mt-6 max-w-2xl space-y-5">
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="Nom du projet (ex : Appartement Lyon 6e)"
                  className="w-full rounded-2xl border border-[#e8dfd2] px-4 py-3 text-sm"
                />

                <div>
                  <p className="mb-2 text-sm font-medium">1. Que voulez-vous faire ?</p>
                  <div className="grid grid-cols-2 gap-3">
                    {([
                      ["transformer", "Transformer mes photos", "Retravaillées par Évidence (bien vide ou habité). Décomptées de vos photos."],
                      ["seule", "Vidéo ou visite seule", "Vos photos telles quelles, sans retouche. Aucune photo décomptée."],
                    ] as const).map(([m, titre, detail]) => (
                      <button
                        key={m}
                        onClick={() => changerMode(m)}
                        className={
                          "rounded-2xl border px-4 py-3 text-left text-sm " +
                          (mode === m ? "border-[#b88a44] bg-[#fbf7f0]" : "border-[#e8dfd2] bg-white")
                        }
                      >
                        <span className="font-medium">{titre}</span>
                        <span className="mt-1 block text-gray-500">{detail}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {mode === "transformer" && (
                <div>
                  <p className="mb-2 text-sm font-medium">2. Photos à transformer : type de bien</p>
                  <div className="grid grid-cols-2 gap-3">
                    {(["vide", "habite"] as const).map((t) => (
                      <button
                        key={t}
                        onClick={() => changerTypeBien(t)}
                        className={
                          "rounded-2xl border px-4 py-3 text-left text-sm " +
                          (typeBien === t ? "border-[#b88a44] bg-[#fbf7f0]" : "border-[#e8dfd2] bg-white")
                        }
                      >
                        <span className="font-medium">{t === "vide" ? "Bien vide" : "Bien habité"}</span>
                        <span className="mt-1 block text-gray-500">
                          {t === "vide" ? "Pièces vides à meubler et décorer" : "Pièces meublées à dépersonnaliser et valoriser"}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
                )}

                {typeBien && (
                  <div className="rounded-2xl bg-[#faf6ef] p-6">
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={(e) => {
                        ajouterPhotos(Array.from(e.target.files || []));
                        e.target.value = "";
                      }}
                      className="block w-full text-sm"
                    />
                    {isVide && (
                      <p className="mt-2 text-xs text-gray-500">
                        Chaque photo est vérifiée à l'envoi : si elle ne permet pas un aménagement fiable, nous vous indiquons comment la reprendre.
                      </p>
                    )}
                  </div>
                )}

                {photos.map((p) => (
                  <div key={p.id} className="rounded-2xl border border-[#efe6d8] bg-white p-4">
                    <div className="flex items-center gap-4">
                      <img src={p.apercu} alt="" className="h-20 w-20 rounded-xl object-cover" />
                      <div className="flex-1">
                        <select
                          value={p.roomType}
                          onChange={(e) => changerPiece(p, e.target.value)}
                          className="w-full rounded-xl border border-[#e8dfd2] px-3 py-2 text-sm"
                        >
                          {roomTypes.map((r) => (
                            <option key={r.id} value={r.id}>{r.label}</option>
                          ))}
                        </select>
                        <p className="mt-2 text-xs text-gray-500">
                          {p.etat === "envoi" && "Envoi..."}
                          {p.etat === "verification" && "Vérification de la photo..."}
                          {(p.etat === "acceptee" || p.etat === "prete") && <span className="text-green-700">Photo acceptée</span>}
                          {p.etat === "choix" && <span className="text-[#8c6b34]">Choisissez le niveau ci-dessous</span>}
                        </p>
                      </div>
                      <button onClick={() => retirer(p.id)} className="text-sm text-red-600">Retirer</button>
                    </div>

                    {p.etat === "refusee" && (
                      <div className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-700">
                        <p>{p.raison}</p>
                        {p.conseil && <p className="mt-1">Conseil : {p.conseil}</p>}
                        <p className="mt-1">Retirez cette photo et ajoutez-en une autre.</p>
                      </div>
                    )}

                    {p.etat === "erreur" && (
                      <div className="mt-3 flex items-center justify-between rounded-xl bg-red-50 p-3 text-sm text-red-700">
                        <span>{p.raison}</span>
                        <button onClick={() => reessayer(p)} className="underline">Réessayer</button>
                      </div>
                    )}

                    {!isVide && PIECES_CHOIX_MOBILIER.includes(p.roomType) && p.etat !== "erreur" && (
                      <div className="mt-3 space-y-2">
                        <p className="text-sm font-medium">{OPTIONS_RENOVATION[p.roomType]?.titre || "Mobilier et décoration"}</p>
                        {(OPTIONS_RENOVATION[p.roomType]?.options || OPTIONS_MOBILIER).map((o) => (
                          <label
                            key={o.id}
                            className={
                              "flex cursor-pointer gap-3 rounded-xl border p-3 text-sm " +
                              ((p.choixCuisine || "valorisation_douce") === o.id ? "border-[#b88a44] bg-[#fbf7f0]" : "border-[#efe6d8]")
                            }
                          >
                            <input
                              type="radio"
                              name={`mobilier-${p.id}`}
                              checked={(p.choixCuisine || "valorisation_douce") === o.id}
                              onChange={() => majPhoto(p.id, { choixCuisine: o.id })}
                              className="mt-1"
                            />
                            <span>
                              <span className="font-medium">{o.label}</span>
                              <span className="mt-1 block text-gray-500">{o.description}</span>
                            </span>
                          </label>
                        ))}
                      </div>
                    )}

                    {p.etat === "choix" && p.options && (
                      <div className="mt-3 space-y-2">
                        <p className="text-sm font-medium">
                          {p.roomType === "salle_bain" ? "Niveau de traitement de la salle de bain" : "Niveau de transformation de la cuisine"}
                        </p>
                        {p.options.map((o) => (
                          <label
                            key={o.id}
                            className={
                              "flex cursor-pointer gap-3 rounded-xl border p-3 text-sm " +
                              (p.choixCuisine === o.id ? "border-[#b88a44] bg-[#fbf7f0]" : "border-[#efe6d8]")
                            }
                          >
                            <input
                              type="radio"
                              name={`niveau-${p.id}`}
                              checked={p.choixCuisine === o.id}
                              onChange={() => majPhoto(p.id, { choixCuisine: o.id })}
                              className="mt-1"
                            />
                            <span>
                              <span className="font-medium">{o.label}</span>
                              <span className="mt-1 block text-gray-500">{o.description}</span>
                            </span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {mode === "transformer" && photos.length > 0 && quota && (
                  <p className="text-sm text-[#8c6b34]">
                    {photos.length} photo(s) décomptée(s) : il vous en restera {Math.max(0, quota.restantes - photos.length)}.
                  </p>
                )}

                {seule && (
                  <div className="rounded-2xl bg-[#faf6ef] p-6">
                    <p className="text-sm font-medium">2. Vos photos, telles quelles ({MAX_PHOTOS_SEULE} au maximum)</p>
                    <p className="mt-1 text-xs text-gray-500">
                      Aucune retouche, aucune photo décomptée. Choisissez la pièce sous chaque photo : son nom s&apos;affiche dans la vidéo
                      et la visite. La vidéo reprend les 10 premières photos.
                    </p>
                    {grillePhotosVideo}
                    {photosVideo.length < MAX_PHOTOS_SEULE && (
                      <label className="mt-3 inline-block cursor-pointer rounded-xl border border-[#d8c5a2] bg-white px-4 py-2 text-xs">
                        Ajouter des photos
                        <input type="file" accept="image/*" multiple onChange={ajouterPhotosVideo} className="hidden" />
                      </label>
                    )}
                  </div>
                )}

                {(typeBien || seule) && (
                  <p className="pt-2 text-sm font-medium">{seule ? "3. Vidéo et / ou visite (au moins une)" : "3. En plus (facultatif)"}</p>
                )}

                {(typeBien || seule) && (
                  <div className="rounded-2xl border border-[#efe6d8] bg-white p-5">
                    <label className={"flex gap-3 text-sm " + (quotaVideoAtteint ? "cursor-not-allowed opacity-60" : "cursor-pointer")}>
                      <input
                        type="checkbox"
                        checked={videoActive}
                        disabled={quotaVideoAtteint}
                        onChange={(e) => setCreerVideo(e.target.checked)}
                        className="mt-1"
                      />
                      <span>
                        <span className="font-medium">Créer la vidéo</span>
                        <span className="mt-1 block text-gray-500">
                          {seule
                            ? "Vidéo de vos photos aux couleurs de votre agence (10 premières photos), en format vertical (réseaux sociaux) et horizontal (portails), prête quelques minutes après l'envoi."
                            : "Vidéo de votre bien aux couleurs de votre agence (Avant / Après pour un bien vide, photos valorisées pour un bien habité), en format vertical (réseaux sociaux) et horizontal (portails), créée automatiquement à la livraison des visuels."}
                        </span>
                        {quota && quota.videosIncluses !== undefined && (
                          <span className="mt-1 block text-xs text-[#8c6b34]">
                            {quotaVideoAtteint
                              ? `Quota vidéo du mois atteint (${quota.videosIncluses} incluse(s) dans votre offre). Il sera renouvelé le 1er du mois.`
                              : `Vidéos ce mois-ci : ${quota.videosUtilisees} / ${quota.videosIncluses} utilisée(s).`}
                          </span>
                        )}
                      </span>
                    </label>

                    {videoActive && !seule && (
                      <div className="mt-4 rounded-2xl bg-[#fdfaf5] p-4">
                        <p className="text-sm font-medium">Autres photos du bien, sans retouche (facultatif)</p>
                        <p className="mt-1 text-xs text-gray-500">
                          La vidéo reprend vos pièces transformées. Vous pouvez y ajouter d&apos;autres photos du bien
                          (façade, jardin, vue…), montrées telles quelles et non décomptées de vos photos. 10 photos au maximum en tout.
                          Choisissez la pièce sous chaque photo pour que son nom s&apos;affiche dans la vidéo.
                        </p>
                        {placesVideo === 0 ? (
                          <p className="mt-3 text-xs text-gray-500">Votre projet compte déjà 10 photos : la vidéo est complète.</p>
                        ) : (
                          <>
                            <p className="mt-3 text-xs font-medium text-[#8c6b34]">
                              Il vous reste {Math.max(0, placesVideo - photosVideo.length)} photo(s) possible(s) pour la vidéo.
                            </p>
                            {grillePhotosVideo}
                            {photosVideo.length < placesVideo && (
                              <label className="mt-3 inline-block cursor-pointer rounded-xl border border-[#d8c5a2] px-4 py-2 text-xs">
                                Ajouter des photos
                                <input type="file" accept="image/*" multiple onChange={ajouterPhotosVideo} className="hidden" />
                              </label>
                            )}
                          </>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {(typeBien || seule) && (
                  <div className="rounded-2xl border border-[#efe6d8] bg-white p-5">
                    <label className={"flex gap-3 text-sm " + (quotaVisiteAtteint ? "cursor-not-allowed opacity-60" : "cursor-pointer")}>
                      <input
                        type="checkbox"
                        checked={visiteActive}
                        disabled={quotaVisiteAtteint}
                        onChange={(e) => setCreerVisite(e.target.checked)}
                        className="mt-1"
                      />
                      <span>
                        <span className="font-medium">Créer la visite</span>
                        <span className="mt-1 block text-gray-500">
                          Visite en images de votre bien à partager par lien ou QR code : les acquéreurs parcourent le bien pièce par pièce
                          ({seule ? "vos photos telles quelles" : typeBien === "vide" ? "avant / après" : "visuels valorisés"}), aux couleurs de votre agence.
                          {seule ? " Prête quelques minutes après l'envoi" : " Créée automatiquement à la livraison des visuels"}, en ligne pendant 6 mois.
                        </span>
                        {quota && quota.visitesIncluses !== undefined && (
                          <span className="mt-1 block text-xs text-[#8c6b34]">
                            {quotaVisiteAtteint
                              ? `Quota visite du mois atteint (${quota.visitesIncluses} incluse(s) dans votre offre). Il sera renouvelé le 1er du mois.`
                              : `Visites ce mois-ci : ${quota.visitesUtilisees} / ${quota.visitesIncluses} utilisée(s).`}
                          </span>
                        )}
                      </span>
                    </label>
                    {visiteActive && (
                      <div className="mt-4">
                        <label className="text-sm font-medium" htmlFor="titre-visite">
                          Titre de la visite (facultatif)
                        </label>
                        <input
                          id="titre-visite"
                          type="text"
                          maxLength={80}
                          value={titreVisite}
                          onChange={(e) => setTitreVisite(e.target.value)}
                          placeholder="Ex. : Appartement T3 – Nîmes centre"
                          className="mt-2 w-full rounded-2xl border border-[#e8dfd2] px-4 py-3 text-sm outline-none focus:border-[#b88a44]"
                        />
                        <p className="mt-1 text-xs text-gray-500">Visible par tous ceux qui ont le lien : évitez l&apos;adresse exacte.</p>
                        <label className="mt-4 block text-sm font-medium" htmlFor="lien-matterport">
                          Lien de votre visite 3D Matterport (facultatif)
                        </label>
                        <input
                          id="lien-matterport"
                          type="url"
                          value={lienMatterport}
                          onChange={(e) => setLienMatterport(e.target.value)}
                          placeholder="https://my.matterport.com/show/?m=…"
                          className="mt-2 w-full rounded-2xl border border-[#e8dfd2] px-4 py-3 text-sm outline-none focus:border-[#b88a44]"
                        />
                        <p className="mt-1 text-xs text-gray-500">
                          Si vous avez scanné le bien avec Matterport, la visite 3D s&apos;affichera en haut de votre visite. Vous pourrez aussi l&apos;ajouter plus tard depuis la page du projet.
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {depasseQuota && (
                  <p className="text-sm text-red-600">
                    Il vous reste {quota.restantes} photo(s). Retirez des photos, ou achetez des photos supplémentaires ci-dessous.
                  </p>
                )}
                {photos.length > 0 && !toutesPretes && !enTraitement && (
                  <p className="text-sm text-[#8c6b34]">Toutes les photos doivent être acceptées pour continuer.</p>
                )}
                {message && <p className="text-sm text-[#8c6b34]">{message}</p>}

                {seule && (
                  <p className="text-xs text-gray-500">
                    Vos photos sont utilisées telles quelles : vérifiez qu&apos;elles ne montrent ni personnes ni documents personnels.
                  </p>
                )}

                <button
                  onClick={handleSubmitProject}
                  disabled={submitting || (seule ? !pretSeule : !toutesPretes || enTraitement || envoiVideoEnCours || depasseQuota) || !projectName.trim()}
                  className="rounded-2xl bg-[#b88a44] px-6 py-4 font-medium text-white shadow-md transition hover:opacity-90 disabled:opacity-50"
                >
                  {submitting ? "Envoi en cours..." : `Envoyer le projet${photos.length ? ` (${photos.length} photo${photos.length > 1 ? "s" : ""})` : ""}`}
                </button>
              </div>
            </section>

            {quota && (
              <section className="rounded-3xl bg-white p-8 shadow-sm">
                <h2 className="text-xl font-semibold">Photos supplémentaires</h2>
                <p className="mt-2 text-sm text-gray-600">
                  Besoin de plus de photos ce mois-ci ? {quota.prixPhotoSup} € la photo avec votre offre.
                  Les photos achetées restent valables les mois suivants tant qu'elles ne sont pas utilisées.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={quantiteAchat}
                    onChange={(e) => setQuantiteAchat(Math.max(1, Math.min(100, parseInt(e.target.value) || 1)))}
                    className="w-24 rounded-2xl border border-[#e8dfd2] px-4 py-3 text-sm"
                  />
                  <span className="text-sm text-gray-600">
                    photo(s) — total {(quantiteAchat * quota.prixPhotoSup).toFixed(2).replace(".", ",")} €
                  </span>
                  <button
                    onClick={acheterPhotos}
                    disabled={achatEnCours}
                    className="rounded-2xl border-2 border-[#b88a44] px-5 py-3 text-sm font-medium text-[#8c6b34] transition hover:bg-[#faf6ef] disabled:opacity-50"
                  >
                    {achatEnCours ? "Redirection..." : "Acheter"}
                  </button>
                </div>
                {messageAchat && <p className="mt-3 text-sm text-[#8c6b34]">{messageAchat}</p>}
              </section>
            )}
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
