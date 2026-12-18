"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardSidebar from "@/app/components/DashboardSidebar";
import ProtectedRoute from "@/app/components/ProtectedRoute";

const API_URL = "https://poetic-youthfulness-production-fecb.up.railway.app";

export default function SettingsPage() {
  const router = useRouter();
  const [account, setAccount] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [siret, setSiret] = useState("");
  const [website, setWebsite] = useState("");
  // Logo de l'agence (affiché sur ses vidéos)
  const [logo, setLogo] = useState<string | null>(null);
  const [logoEnvoi, setLogoEnvoi] = useState(false);
  const [messageLogo, setMessageLogo] = useState("");
  // Accord facultatif pour l'utilisation des visuels dans la communication d'Évidence
  const [accordCommunication, setAccordCommunication] = useState(false);
  const [messageAccord, setMessageAccord] = useState("");

  useEffect(() => {
    fetchAccount();
  }, []);

  const fetchAccount = async () => {
    const token = localStorage.getItem("evidence_pro_token");
    if (!token) {
      router.push("/login");
      return;
    }
    try {
      const res = await fetch(API_URL + "/api/pro/auth/me", {
        headers: { Authorization: "Bearer " + token },
      });
      if (!res.ok) {
        localStorage.removeItem("evidence_pro_token");
        router.push("/login");
        return;
      }
      const data = await res.json();
      setAccount(data);
      setCompanyName(data.companyName || "");
      setPhone(data.phone || "");
      setAddress(data.address || "");
      setSiret(data.siret || "");
      setWebsite(data.website || "");
      setLogo(data.logo || null);
      setAccordCommunication(data.accordCommunication === true);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleSave = async () => {
    setMessage("");
    setSaving(true);
    const token = localStorage.getItem("evidence_pro_token");

    try {
      const res = await fetch(API_URL + "/api/pro/auth/update", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({ companyName, phone, address, siret, website }),
      });

      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || "Erreur lors de la mise à jour.");
        setSaving(false);
        return;
      }

      setMessage("Vos informations ont été mises à jour avec succès.");
    } catch (err) {
      setMessage("Erreur réseau.");
    }
    setSaving(false);
  };

  const envoyerLogo = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fichier = e.target.files?.[0];
    e.target.value = "";
    if (!fichier) return;
    setMessageLogo("");
    if (!["image/png", "image/jpeg", "image/webp"].includes(fichier.type)) {
      setMessageLogo("Choisissez une image PNG, JPG ou WebP.");
      return;
    }
    if (fichier.size > 5 * 1024 * 1024) {
      setMessageLogo("Logo trop lourd (5 Mo au plus).");
      return;
    }
    setLogoEnvoi(true);
    try {
      const formData = new FormData();
      formData.append("logo", fichier);
      const res = await fetch(API_URL + "/api/pro/auth/logo", {
        method: "POST",
        headers: { Authorization: "Bearer " + localStorage.getItem("evidence_pro_token") },
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) setMessageLogo(data.error || "Envoi du logo impossible.");
      else {
        setLogo(data.logo);
        setMessageLogo("Logo enregistré : il apparaîtra sur vos prochaines vidéos.");
      }
    } catch {
      setMessageLogo("Erreur réseau.");
    }
    setLogoEnvoi(false);
  };

  const changerAccord = async (valeur: boolean) => {
    setMessageAccord("");
    const avant = accordCommunication;
    setAccordCommunication(valeur);
    try {
      const res = await fetch(API_URL + "/api/pro/auth/update", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + localStorage.getItem("evidence_pro_token"),
        },
        body: JSON.stringify({ accordCommunication: valeur }),
      });
      if (!res.ok) {
        setAccordCommunication(avant);
        setMessageAccord("Votre choix n'a pas pu être enregistré. Réessayez.");
      } else {
        setMessageAccord(valeur ? "Merci ! Votre accord est enregistré." : "C'est noté : vos visuels ne seront pas utilisés.");
      }
    } catch {
      setAccordCommunication(avant);
      setMessageAccord("Erreur réseau.");
    }
  };

  const retirerLogo = async () => {
    if (!confirm("Retirer votre logo ? Vos prochaines vidéos afficheront le nom de votre agence.")) return;
    setMessageLogo("");
    try {
      const res = await fetch(API_URL + "/api/pro/auth/logo", {
        method: "DELETE",
        headers: { Authorization: "Bearer " + localStorage.getItem("evidence_pro_token") },
      });
      if (res.ok) {
        setLogo(null);
        setMessageLogo("Logo retiré.");
      } else setMessageLogo("Impossible de retirer le logo.");
    } catch {
      setMessageLogo("Erreur réseau.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("evidence_pro_token");
    localStorage.removeItem("evidence_pro_email");
    router.push("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f7f4ef]">
        <p className="text-gray-500">Chargement...</p>
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#f7f4ef] text-[#1f1f1f]">
        <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-8 py-8">

          <DashboardSidebar />

          <main className="col-span-10 space-y-8">

            <section>
              <h1 className="text-4xl font-semibold tracking-tight">
                Paramètres
              </h1>
              <p className="mt-2 text-gray-500">
                Gérez les informations de votre entreprise.
              </p>
            </section>

            <section className="rounded-[36px] bg-white p-8 shadow-sm max-w-2xl">

              <h2 className="text-xl font-semibold mb-6">
                Informations de l'entreprise
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Nom de l'entreprise</label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full rounded-2xl border border-[#e8dfd2] px-4 py-3 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-2">SIRET</label>
                  <input
                    type="text"
                    value={siret}
                    onChange={(e) => setSiret(e.target.value)}
                    className="w-full rounded-2xl border border-[#e8dfd2] px-4 py-3 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-2">Email</label>
                  <input
                    type="email"
                    value={account?.email || ""}
                    disabled
                    className="w-full rounded-2xl border border-[#e8dfd2] bg-[#f7f4ef] px-4 py-3 text-sm text-gray-500"
                  />
                  <p className="mt-1 text-xs text-gray-400">L'email ne peut pas être modifié.</p>
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-2">Téléphone</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-2xl border border-[#e8dfd2] px-4 py-3 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-2">Site web</label>
                  <input
                    type="text"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="www.votre-agence.fr"
                    className="w-full rounded-2xl border border-[#e8dfd2] px-4 py-3 text-sm"
                  />
                  <p className="mt-1 text-xs text-gray-400">Affiché à la fin de vos vidéos, avec votre téléphone.</p>
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-2">Adresse</label>
                  <textarea
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full rounded-2xl border border-[#e8dfd2] px-4 py-3 text-sm"
                    rows={3}
                  />
                </div>

                {message && (
                  <p className="text-sm text-[#8c6b34]">{message}</p>
                )}

                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="rounded-2xl bg-[#b88a44] px-6 py-3 text-sm font-medium text-white shadow-md transition hover:opacity-90 disabled:opacity-50"
                >
                  {saving ? "Enregistrement..." : "Enregistrer les modifications"}
                </button>
              </div>

            </section>

            <section className="rounded-[36px] bg-white p-8 shadow-sm max-w-2xl">
              <h2 className="text-xl font-semibold">Votre logo sur les vidéos</h2>
              <p className="mt-2 text-sm text-gray-500">
                Il s&apos;affiche en haut de chaque image et sur les écrans d&apos;ouverture et de fin de vos vidéos.
                Idéalement un PNG à fond transparent, 5 Mo au plus. Sans logo, c&apos;est le nom de votre agence qui s&apos;affiche.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-6">
                <div className="flex h-28 w-28 items-center justify-center rounded-2xl border border-[#e8dfd2] bg-[#f7f4ef] p-3">
                  {logo ? (
                    <img src={logo} alt="Logo de l'agence" className="max-h-full max-w-full object-contain" />
                  ) : (
                    <span className="text-xs text-gray-400">Aucun logo</span>
                  )}
                </div>
                <div className="flex flex-col gap-3">
                  <label className={"inline-block cursor-pointer rounded-2xl bg-[#b88a44] px-5 py-3 text-sm font-medium text-white shadow-md " + (logoEnvoi ? "opacity-50" : "hover:opacity-90")}>
                    {logoEnvoi ? "Envoi..." : logo ? "Changer le logo" : "Ajouter un logo"}
                    <input type="file" accept="image/png,image/jpeg,image/webp" onChange={envoyerLogo} disabled={logoEnvoi} className="hidden" />
                  </label>
                  {logo && (
                    <button onClick={retirerLogo} className="text-left text-sm text-red-600">
                      Retirer le logo
                    </button>
                  )}
                </div>
              </div>
              {messageLogo && <p className="mt-4 text-sm text-[#8c6b34]">{messageLogo}</p>}
            </section>

            <section className="rounded-[36px] bg-white p-8 shadow-sm max-w-2xl">
              <h2 className="text-xl font-semibold">Utilisation de vos visuels</h2>
              <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-gray-700">
                <input
                  type="checkbox"
                  checked={accordCommunication}
                  onChange={(e) => changerAccord(e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#b88a44]"
                />
                <span>
                  J&apos;autorise Évidence Home Staging à utiliser les visuels et vidéos de mes projets pour illustrer sa
                  communication (site internet, réseaux sociaux).
                  <span className="mt-1 block text-xs text-gray-400">
                    Facultatif. Vous pouvez modifier ce choix à tout moment ; il n&apos;a aucun effet sur votre abonnement.
                  </span>
                </span>
              </label>
              {messageAccord && <p className="mt-3 text-sm text-[#8c6b34]">{messageAccord}</p>}
            </section>

            <section className="rounded-[36px] bg-white p-8 shadow-sm max-w-2xl">
              <h2 className="text-xl font-semibold mb-4">
                Session
              </h2>
              <button
                onClick={handleLogout}
                className="rounded-2xl border border-[#d8c5a2] px-6 py-3 text-sm font-medium text-gray-600 hover:bg-[#faf6ef]"
              >
                Se déconnecter
              </button>
            </section>

          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
