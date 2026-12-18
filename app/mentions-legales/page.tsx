export default function MentionsLegalesPage() {
  const titre = "text-base font-semibold text-[#1f1f1f]";
  const lien = "text-[#8c6b34] underline";
  return (
    <div className="min-h-screen bg-[#f7f4ef] text-[#1f1f1f] py-12 px-6">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm uppercase tracking-wide text-[#8c6b34] text-center">
          Évidence Home Staging
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-center">
          Mentions légales
        </h1>

        <div className="mt-10 rounded-[36px] bg-white p-8 md:p-10 shadow-sm space-y-8 text-sm leading-relaxed text-gray-700">

          <section>
            <h2 className={titre}>1. Éditeur du site</h2>
            <p className="mt-2">Le présent site internet est édité par :</p>
            <p className="mt-2">
              Nom commercial : Évidence Home Staging<br />
              Exploitante : Cécile PINTARD<br />
              Statut juridique : Entrepreneur individuel – régime micro-entrepreneur<br />
              Adresse professionnelle : 675 route d&apos;Aigues-Vives, 30420 Calvisson<br />
              SIRET : 80876342900020<br />
              Adresse électronique :{" "}
              <a href="mailto:contact@evidence-homestaging.fr" className={lien}>contact@evidence-homestaging.fr</a><br />
              Téléphone : 06 12 95 04 95<br />
              Directrice de la publication : Cécile PINTARD
            </p>
            <p className="mt-2">
              Le projet Évidence Home Staging a été développé par Cécile Pintard et Céline Pergentini, qui en sont les
              cofondatrices. L&apos;activité est toutefois juridiquement exploitée exclusivement par Cécile Pintard,
              entrepreneur individuel.
            </p>
          </section>

          <section>
            <h2 className={titre}>2. Hébergement du site</h2>
            <p className="mt-2">Le site internet est hébergé par :</p>
            <p className="mt-2">
              Vercel Inc.<br />
              440 N Barranca Avenue #4133<br />
              Covina, CA 91723<br />
              États-Unis<br />
              Site internet :{" "}
              <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className={lien}>https://vercel.com</a>
            </p>
          </section>

          <section>
            <h2 className={titre}>3. Activité</h2>
            <p className="mt-2">
              Le site a pour objet la présentation et la commercialisation des services de home staging et de valorisation
              immobilière numérique proposés par Évidence Home Staging.
            </p>
            <p className="mt-2">
              Les services sont accessibles depuis le site internet et les applications mobiles distribuées sur les
              plateformes Apple App Store et Google Play.
            </p>
            <p className="mt-2">
              Les prestations comprennent notamment la création de projections virtuelles, la valorisation numérique de
              photographies immobilières, la production de recommandations et de dossiers PDF ainsi que la création de
              vidéos de présentation de biens immobiliers.
            </p>
          </section>

          <section>
            <h2 className={titre}>4. Propriété intellectuelle</h2>
            <p className="mt-2">
              L&apos;ensemble des éléments présents sur le site et dans l&apos;application, notamment les textes, images,
              visuels, logos, graphismes, éléments de présentation, interfaces et contenus, est protégé par les
              dispositions relatives à la propriété intellectuelle.
            </p>
            <p className="mt-2">
              Toute reproduction, représentation, modification, diffusion ou utilisation, totale ou partielle, sans
              autorisation préalable du titulaire des droits concernés est interdite, sauf exceptions prévues par la loi.
            </p>
          </section>

          <section>
            <h2 className={titre}>5. Données personnelles</h2>
            <p className="mt-2">
              Les données personnelles collectées dans le cadre de l&apos;utilisation du site et des services Évidence
              Home Staging sont traitées conformément au Règlement général sur la protection des données (RGPD) et à la
              législation française applicable.
            </p>
            <p className="mt-2">
              Les informations relatives aux finalités des traitements, aux données collectées, aux durées de
              conservation, aux prestataires intervenant dans le traitement et aux droits des utilisateurs sont
              détaillées dans la{" "}
              <a href="/confidentialite" className={lien}>Politique de confidentialité</a>, accessible depuis le site
              internet.
            </p>
            <p className="mt-2">
              Pour toute demande relative aux données personnelles, l&apos;utilisateur peut écrire à :{" "}
              <a href="mailto:contact@evidence-homestaging.fr" className={lien}>contact@evidence-homestaging.fr</a>
            </p>
          </section>

          <section>
            <h2 className={titre}>6. Contact</h2>
            <p className="mt-2">Pour toute question concernant le site, les services ou les présentes mentions légales :</p>
            <p className="mt-2">
              Évidence Home Staging<br />
              E-mail :{" "}
              <a href="mailto:contact@evidence-homestaging.fr" className={lien}>contact@evidence-homestaging.fr</a><br />
              Téléphone : 06 12 95 04 95
            </p>
          </section>

          <section>
            <h2 className={titre}>7. Droit applicable</h2>
            <p className="mt-2">Le présent site est soumis au droit français.</p>
          </section>

          <p className="pt-4 text-xs text-gray-400">
            Dernière mise à jour : décembre 2026
          </p>
        </div>
      </div>
    </div>
  );
}
