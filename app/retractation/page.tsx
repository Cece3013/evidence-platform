"use client";

// Fonction de rétractation en ligne (obligatoire depuis le 19/06/2026,
// directive (UE) 2023/2673). Accessible en permanence depuis le bas de toutes
// les pages, la page de suivi de commande et l'e-mail de confirmation.

import { useEffect, useState } from "react";

const API_URL = "https://poetic-youthfulness-production-fecb.up.railway.app";

export default function RetractationPage() {
  const [nom, setNom] = useState("");
  const [reference, setReference] = useState("");
  const [email, setEmail] = useState("");
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState("");
  const [resultat, setResultat] = useState<{ reference: string; date: string; accuseEnvoye: boolean } | null>(null);

  // Référence pré-remplie depuis le lien de l'e-mail ou de la page de suivi
  useEffect(() => {
    const ref = new URLSearchParams(window.location.search).get("reference");
    if (ref) setReference(ref);
  }, []);

  const confirmer = async (e: React.FormEvent) => {
    e.preventDefault();
    setErreur("");
    if (!nom.trim() || !reference.trim() || !email.trim()) {
      setErreur("Merci de remplir les trois champs.");
      return;
    }
    setEnvoi(true);
    try {
      const res = await fetch(`${API_URL}/api/retractation`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nom, reference, email }),
      });
      const data = await res.json();
      if (!res.ok) setErreur(data.error || "Votre demande n'a pas pu être enregistrée.");
      else setResultat(data);
    } catch {
      setErreur("Erreur réseau. Réessayez, ou écrivez-nous à contact@evidence-homestaging.fr.");
    }
    setEnvoi(false);
  };

  const dateHeure = (iso: string) =>
    new Date(iso).toLocaleString("fr-FR", {
      day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Paris",
    });

  return (
    <div className="min-h-screen bg-[#f7f4ef] px-6 py-12 text-[#1f1f1f]">
      <div className="mx-auto max-w-2xl">
        <p className="text-center text-sm uppercase tracking-wide text-[#8c6b34]">Evidence Home Staging</p>
        <h1 className="mt-2 text-center text-3xl font-semibold tracking-tight">Se rétracter du contrat</h1>

        {resultat ? (
          <div className="mt-10 rounded-[36px] bg-white p-8 text-center shadow-sm md:p-10">
            <p className="text-lg font-medium">Votre rétractation est enregistrée</p>
            <p className="mt-4 text-sm leading-relaxed text-gray-600">
              Commande <strong>{resultat.reference}</strong>
              <br />
              Demande reçue le <strong>{dateHeure(resultat.date)}</strong>
            </p>
            <p className="mt-4 text-sm leading-relaxed text-gray-600">
              {resultat.accuseEnvoye
                ? "Un accusé de réception vient de vous être envoyé par e-mail, à l'adresse utilisée lors de votre commande."
                : "Votre demande est bien enregistrée. Notre équipe vous envoie l'accusé de réception par e-mail dans les plus brefs délais."}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-gray-600">
              Les travaux qui n&apos;avaient pas encore commencé sont arrêtés. Le remboursement est effectué sous 14 jours,
              selon nos conditions générales de vente.
            </p>
          </div>
        ) : (
          <>
            <div className="mt-10 space-y-3 rounded-[36px] bg-white p-8 text-sm leading-relaxed text-gray-700 shadow-sm md:p-10">
              <p>
                Vous avez passé commande en tant que particulier ? Vous disposez d&apos;un délai de <strong>14 jours</strong> à
                compter de votre commande pour vous rétracter, dans les conditions prévues par nos{" "}
                <a href="/cgv" target="_blank" rel="noopener noreferrer" className="text-[#8c6b34] underline">
                  conditions générales de vente
                </a>
                .
              </p>
              <p>
                Si vous avez demandé que la prestation commence immédiatement, le droit de rétractation prend fin à la livraison
                de vos visuels. Si vous vous rétractez avant, le montant correspondant à la part déjà réalisée reste dû.
              </p>
              <p className="text-xs text-gray-500">
                Les abonnements professionnels se résilient depuis l&apos;espace Facturation.
              </p>
            </div>

            <form onSubmit={confirmer} className="mt-6 space-y-5 rounded-[36px] bg-white p-8 shadow-sm md:p-10">
              <div>
                <label htmlFor="nom" className="mb-2 block text-sm text-gray-600">Nom et prénom</label>
                <input id="nom" type="text" value={nom} onChange={(e) => setNom(e.target.value)} autoComplete="name"
                  className="w-full rounded-2xl border border-[#e8dfd2] px-4 py-3 text-sm" />
              </div>
              <div>
                <label htmlFor="reference" className="mb-2 block text-sm text-gray-600">Référence de la commande</label>
                <input id="reference" type="text" value={reference} onChange={(e) => setReference(e.target.value)} placeholder="EVD-42"
                  className="w-full rounded-2xl border border-[#e8dfd2] px-4 py-3 text-sm" />
                <p className="mt-1 text-xs text-gray-400">Elle figure dans l&apos;e-mail de confirmation de votre commande.</p>
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm text-gray-600">Adresse e-mail utilisée lors de la commande</label>
                <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email"
                  className="w-full rounded-2xl border border-[#e8dfd2] px-4 py-3 text-sm" />
                <p className="mt-1 text-xs text-gray-400">L&apos;accusé de réception vous sera envoyé à cette adresse.</p>
              </div>

              {erreur && <p className="text-sm text-red-600">{erreur}</p>}

              <button type="submit" disabled={envoi}
                className="w-full rounded-2xl bg-[#b88a44] px-6 py-4 text-sm font-medium text-white shadow-md disabled:opacity-50">
                {envoi ? "Envoi..." : "Confirmer ma rétractation"}
              </button>
              <p className="text-center text-xs text-gray-400">
                En cliquant, vous notifiez votre rétractation du contrat. Vous pouvez aussi utiliser le formulaire type figurant
                dans nos conditions générales de vente.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
