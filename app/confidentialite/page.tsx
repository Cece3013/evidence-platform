// Politique de confidentialité — version de décembre 2026 (texte validé, rédigé avec ChatGPT)
export default function ConfidentialitePage() {
  const titre = "text-base font-semibold text-[#1f1f1f]";
  const lien = "text-[#8c6b34] underline";
  return (
    <div className="min-h-screen bg-[#f7f4ef] text-[#1f1f1f] py-12 px-6">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm uppercase tracking-wide text-[#8c6b34] text-center">
          Évidence Home Staging
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-center">
          Politique de confidentialité
        </h1>

        <div className="mt-10 rounded-[36px] bg-white p-8 md:p-10 shadow-sm space-y-8 text-sm leading-relaxed text-gray-700">
          <section>
            <h2 className={titre}>1. Responsable du traitement</h2>
            <p className="mt-2">Le responsable du traitement des données personnelles collectées dans le cadre de l&apos;utilisation du site et des services Évidence Home Staging est :</p>
            <p className="mt-2"><strong className="text-[#1f1f1f]">Cécile Pintard</strong>, entrepreneur individuel, exploitant l&apos;activité Évidence Home Staging.</p>
            <p className="mt-2">Adresse : 675 route d&apos;Aigues-Vives, 30420 Calvisson</p>
            <p className="mt-2">E-mail : <a href="mailto:contact@evidence-homestaging.fr" className={lien}>contact@evidence-homestaging.fr</a></p>
          </section>

          <section>
            <h2 className={titre}>2. Données collectées</h2>
            <p className="mt-2">Évidence Home Staging collecte uniquement les données nécessaires au fonctionnement du service, à la gestion des commandes et à la réalisation des prestations.</p>
            <p className="mt-2">Les données susceptibles d&apos;être collectées sont notamment :</p>
            <p className="mt-2"><strong className="text-[#1f1f1f]">Pour les particuliers :</strong></p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Nom et prénom ;</li>
              <li>Adresse e-mail ;</li>
              <li>Numéro de téléphone ;</li>
              <li>Adresse du bien concerné ;</li>
              <li>Informations transmises pour la réalisation de la prestation ;</li>
              <li>Photographies du bien ;</li>
              <li>Préférences et instructions de transformation ;</li>
              <li>Données relatives aux commandes et aux paiements.</li>
            </ul>
            <p className="mt-2"><strong className="text-[#1f1f1f]">Pour les professionnels :</strong></p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Nom de l&apos;agence ;</li>
              <li>Numéro SIRET ;</li>
              <li>Adresse e-mail ;</li>
              <li>Numéro de téléphone ;</li>
              <li>Adresse professionnelle ;</li>
              <li>Site internet, lorsqu&apos;il est renseigné ;</li>
              <li>Logo et éléments d&apos;identité visuelle ;</li>
              <li>Données relatives au compte, à l&apos;abonnement et aux commandes.</li>
            </ul>
            <p className="mt-2"><strong className="text-[#1f1f1f]">Dans le cadre des prestations :</strong></p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Photographies complémentaires éventuellement transmises pour la création d&apos;une vidéo ;</li>
              <li>Visuels et projections réalisés à partir des photographies transmises ;</li>
              <li>Vidéos de présentation générées à partir des visuels ;</li>
              <li>Documents PDF et dossiers numériques remis au client.</li>
            </ul>
          </section>

          <section>
            <h2 className={titre}>3. Finalités des traitements</h2>
            <p className="mt-2">Les données sont utilisées pour les finalités suivantes :</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Création et gestion des comptes clients ;</li>
              <li>Traitement et suivi des commandes ;</li>
              <li>Réalisation des projections visuelles et autres prestations numériques ;</li>
              <li>Création des vidéos de présentation des biens ;</li>
              <li>Gestion des abonnements et des paiements ;</li>
              <li>Émission et conservation des factures ;</li>
              <li>Communication avec les clients et assistance ;</li>
              <li>Gestion des demandes et réclamations ;</li>
              <li>Sécurisation et bon fonctionnement du site et de l&apos;application ;</li>
              <li>Respect des obligations légales et comptables.</li>
            </ul>
            <p className="mt-2"><strong className="text-[#1f1f1f]">Utilisation des visuels à des fins de communication</strong></p>
            <p className="mt-2">Les photographies, projections et vidéos peuvent également être utilisées pour illustrer les réalisations d&apos;Évidence Home Staging sur son site internet et ses réseaux sociaux, mais uniquement lorsque le client a donné son accord exprès.</p>
            <p className="mt-2">Cet accord est facultatif et indépendant de la commande.</p>
            <p className="mt-2">Pour les particuliers, il est recueilli au moyen d&apos;une case distincte, non cochée par défaut, sur la page de commande. Le choix et la date du consentement sont conservés.</p>
            <p className="mt-2">Pour les professionnels, il est recueilli au moyen d&apos;un réglage dans leur espace client, désactivé par défaut. Le choix effectué et la date de son changement sont enregistrés.</p>
            <p className="mt-2">Le refus de cet accord n&apos;a aucune conséquence sur l&apos;accès au service ou la réalisation de la prestation.</p>
            <p className="mt-2">Le client peut retirer son accord à tout moment en écrivant à <a href="mailto:contact@evidence-homestaging.fr" className={lien}>contact@evidence-homestaging.fr</a>.</p>
            <p className="mt-2">Après ce retrait, Évidence Home Staging cesse toute nouvelle utilisation des visuels concernés et retire, dans la mesure du possible, les publications diffusées sur les supports qu&apos;elle contrôle.</p>
          </section>

          <section>
            <h2 className={titre}>4. Données transmises à OpenAI</h2>
            <p className="mt-2">Évidence Home Staging utilise l&apos;API OpenAI pour certaines opérations de génération et de transformation visuelle.</p>
            <p className="mt-2">Dans ce cadre, les seules données transmises à OpenAI sont :</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Les photographies du bien immobilier ;</li>
              <li>Les instructions nécessaires à leur transformation, telles que le type de pièce, le style souhaité et les options choisies par le client.</li>
            </ul>
            <p className="mt-2"><strong className="text-[#1f1f1f]">Aucune donnée d&apos;identification du client n&apos;est transmise à OpenAI</strong> : ni nom, ni prénom, ni adresse e-mail, ni adresse postale, ni numéro de téléphone.</p>
            <p className="mt-2">Les données d&apos;identification et de gestion des clients restent traitées dans les outils prévus à cet effet, notamment Notion et Stripe.</p>
            <p className="mt-2">Dans le cadre de l&apos;API OpenAI, les photographies transmises peuvent être conservées pendant une durée maximale de 30 jours pour les besoins de prévention des abus, sous réserve des exceptions et conditions particulières prévues par les politiques applicables d&apos;OpenAI.</p>
            <p className="mt-2">Les traitements effectués par OpenAI sont soumis aux conditions applicables à son API et à ses engagements en matière de protection des données.</p>
          </section>

          <section>
            <h2 className={titre}>5. Bases légales des traitements</h2>
            <p className="mt-2">Les traitements reposent, selon leur finalité, sur les bases légales suivantes :</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li><strong className="text-[#1f1f1f]">Exécution du contrat</strong> : gestion des comptes, commandes, paiements, réalisation et livraison des prestations ;</li>
              <li><strong className="text-[#1f1f1f]">Obligation légale</strong> : facturation, conservation des pièces comptables et respect des obligations réglementaires ;</li>
              <li><strong className="text-[#1f1f1f]">Intérêt légitime</strong> : sécurité du service, prévention des utilisations frauduleuses, gestion des réclamations et défense des droits d&apos;Évidence Home Staging ;</li>
              <li><strong className="text-[#1f1f1f]">Consentement</strong> : utilisation des photographies, projections et vidéos à des fins de communication commerciale.</li>
            </ul>
            <p className="mt-2">Le consentement relatif à la communication est facultatif. Il peut être refusé sans conséquence sur la commande et retiré à tout moment.</p>
          </section>

          <section>
            <h2 className={titre}>6. Durées de conservation</h2>
            <p className="mt-2">Les données sont conservées pendant la durée nécessaire à la réalisation des finalités pour lesquelles elles ont été collectées.</p>
            <p className="mt-2">Les principales durées appliquées sont les suivantes :</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li><strong className="text-[#1f1f1f]">Dossiers des particuliers</strong> : les photographies, projections, dossiers PDF, fichiers de projets ainsi que les données d&apos;identification du particulier (nom, adresse e-mail, numéro de téléphone et adresse du bien) sont supprimés ensemble après trois ans sans activité sur le projet ;</li>
              <li><strong className="text-[#1f1f1f]">Vidéos de présentation</strong> : suppression six mois après leur création ;</li>
              <li><strong className="text-[#1f1f1f]">Comptes professionnels et données associées</strong> : suppression trois ans après la fin de l&apos;abonnement ;</li>
              <li><strong className="text-[#1f1f1f]">Fichiers déposés sans rattachement à un projet</strong> : suppression trois ans après leur dépôt ;</li>
              <li><strong className="text-[#1f1f1f]">Données de prospection</strong> : conservation pendant trois ans après le dernier contact ;</li>
              <li><strong className="text-[#1f1f1f]">Documents comptables et factures</strong> : conservation pendant dix ans, conformément aux obligations légales.</li>
            </ul>
            <p className="mt-2">La suppression des fichiers stockés chez les prestataires techniques est effectuée dans le cadre des procédures de suppression prévues par Évidence Home Staging.</p>
            <p className="mt-2">Certains prestataires peuvent conserver temporairement des journaux techniques ou des traces d&apos;opérations selon leurs propres obligations et conditions contractuelles.</p>
            <p className="mt-2">Les données nécessaires à la gestion d&apos;un litige peuvent être conservées pendant la durée nécessaire à son traitement ou à la défense des droits d&apos;Évidence Home Staging.</p>
          </section>

          <section>
            <h2 className={titre}>7. Destinataires et prestataires techniques</h2>
            <p className="mt-2">Les données sont destinées à Évidence Home Staging et ne sont communiquées qu&apos;aux prestataires nécessaires au fonctionnement du service.</p>
            <p className="mt-2">Les principaux prestataires utilisés sont :</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li><strong className="text-[#1f1f1f]">Stripe</strong> : traitement des paiements et gestion des abonnements ;</li>
              <li><strong className="text-[#1f1f1f]">Cloudinary</strong> : stockage et diffusion des photographies, visuels, vidéos et logos ;</li>
              <li><strong className="text-[#1f1f1f]">Notion</strong> : gestion et suivi des dossiers clients ;</li>
              <li><strong className="text-[#1f1f1f]">Resend</strong> : envoi des e-mails transactionnels ;</li>
              <li><strong className="text-[#1f1f1f]">OpenAI</strong> : génération et transformation des visuels à partir des photographies et instructions transmises ;</li>
              <li><strong className="text-[#1f1f1f]">Vercel</strong> : hébergement et diffusion du site internet ;</li>
              <li><strong className="text-[#1f1f1f]">Railway</strong> : hébergement des services applicatifs et du serveur ;</li>
              <li><strong className="text-[#1f1f1f]">OVH</strong> : gestion du nom de domaine et de la messagerie ;</li>
              <li><strong className="text-[#1f1f1f]">Tally</strong> : collecte des réponses aux questionnaires de retour d&apos;expérience.</li>
            </ul>
            <p className="mt-2">Ces prestataires interviennent dans le cadre des services qui leur sont confiés et selon les conditions contractuelles applicables.</p>
            <p className="mt-2">Ils peuvent traiter certaines données pour le compte d&apos;Évidence Home Staging, en qualité de sous-traitants au sens du RGPD.</p>
            <p className="mt-2">Les données ne sont ni vendues ni louées à des tiers.</p>
          </section>

          <section>
            <h2 className={titre}>8. Transferts de données hors de l&apos;Union européenne</h2>
            <p className="mt-2">Certains prestataires techniques peuvent être établis hors de l&apos;Union européenne ou faire intervenir des infrastructures et des équipes situées dans des pays tiers.</p>
            <p className="mt-2">Lorsque des données personnelles font l&apos;objet d&apos;un transfert hors de l&apos;Union européenne, celui-ci doit être encadré conformément aux dispositions du RGPD, notamment au moyen d&apos;une décision d&apos;adéquation ou de garanties appropriées telles que les clauses contractuelles types, lorsque celles-ci sont nécessaires.</p>
            <p className="mt-2">Les modalités applicables dépendent du prestataire concerné, de ses services et de la configuration effectivement utilisée.</p>
          </section>

          <section>
            <h2 className={titre}>9. Sécurité des données</h2>
            <p className="mt-2">Évidence Home Staging met en œuvre des mesures techniques et organisationnelles destinées à protéger les données personnelles contre la perte, l&apos;accès non autorisé, la divulgation, l&apos;altération ou la destruction.</p>
            <p className="mt-2">L&apos;accès aux données est limité aux personnes et prestataires qui en ont besoin pour assurer le fonctionnement du service et la réalisation des prestations.</p>
          </section>

          <section>
            <h2 className={titre}>10. Absence de suivi publicitaire et de statistiques</h2>
            <p className="mt-2">Évidence Home Staging ne revend pas les données personnelles de ses clients.</p>
            <p className="mt-2">Le site et l&apos;application mobile n&apos;utilisent aucun outil de suivi publicitaire, de profilage publicitaire ou de mesure d&apos;audience.</p>
            <p className="mt-2">Aucun outil tel que Google Analytics ou pixel publicitaire équivalent n&apos;est installé.</p>
          </section>

          <section>
            <h2 className={titre}>11. Cookies et stockage local</h2>
            <p className="mt-2">Le site ne dépose aucun cookie publicitaire ni cookie de mesure d&apos;audience.</p>
            <p className="mt-2">La connexion à l&apos;espace client utilise uniquement un stockage local strictement nécessaire au fonctionnement de l&apos;authentification et à l&apos;accès sécurisé à l&apos;espace personnel.</p>
            <p className="mt-2">Ce stockage n&apos;est pas utilisé à des fins de suivi publicitaire ou de mesure d&apos;audience.</p>
          </section>

          <section>
            <h2 className={titre}>12. Droits des utilisateurs</h2>
            <p className="mt-2">Conformément au Règlement général sur la protection des données (RGPD), chaque personne concernée dispose, selon les conditions prévues par la réglementation, des droits suivants :</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Droit d&apos;accès aux données personnelles ;</li>
              <li>Droit de rectification des données inexactes ou incomplètes ;</li>
              <li>Droit à l&apos;effacement des données ;</li>
              <li>Droit à la limitation du traitement ;</li>
              <li>Droit d&apos;opposition à certains traitements ;</li>
              <li>Droit à la portabilité des données lorsque ce droit est applicable ;</li>
              <li>Droit de retirer son consentement à tout moment lorsque le traitement repose sur celui-ci.</li>
            </ul>
            <p className="mt-2">Pour exercer ces droits, il suffit d&apos;adresser une demande à :</p>
            <p className="mt-2"><strong className="text-[#1f1f1f]"><a href="mailto:contact@evidence-homestaging.fr" className={lien}>contact@evidence-homestaging.fr</a></strong></p>
            <p className="mt-2">Une réponse sera apportée dans les délais prévus par la réglementation. Un justificatif d&apos;identité pourra être demandé lorsque cela est nécessaire pour vérifier l&apos;identité du demandeur.</p>
            <p className="mt-2">Le retrait du consentement à l&apos;utilisation des visuels à des fins de communication peut également être demandé à cette adresse.</p>
          </section>

          <section>
            <h2 className={titre}>13. Application mobile</h2>
            <p className="mt-2">L&apos;application mobile permet d&apos;accéder aux services Évidence Home Staging.</p>
            <p className="mt-2">Elle ne réalise aucun suivi publicitaire ni aucune mesure d&apos;audience.</p>
            <p className="mt-2">Les données nécessaires à la création des comptes, à la gestion des commandes et à la réalisation des prestations sont traitées selon les mêmes principes que ceux décrits dans la présente politique.</p>
          </section>

          <section>
            <h2 className={titre}>14. Liens externes</h2>
            <p className="mt-2">Le site peut contenir des liens vers des services tiers, notamment des réseaux sociaux.</p>
            <p className="mt-2">Lorsqu&apos;un utilisateur consulte ces services, leurs propres politiques de confidentialité et conditions d&apos;utilisation s&apos;appliquent.</p>
            <p className="mt-2">Évidence Home Staging ne contrôle pas les traitements de données réalisés directement par ces services tiers.</p>
          </section>

          <section>
            <h2 className={titre}>15. Modification de la politique de confidentialité</h2>
            <p className="mt-2">Évidence Home Staging peut modifier la présente politique afin de tenir compte des évolutions de ses services, de ses pratiques ou de la réglementation applicable.</p>
            <p className="mt-2">La version en vigueur est celle publiée sur le site internet.</p>
          </section>

          <p className="pt-4 text-xs text-gray-400">
            Dernière mise à jour : décembre 2026
          </p>
        </div>
      </div>
    </div>
  );
}
