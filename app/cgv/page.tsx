// Conditions générales de vente — version de décembre 2026 (texte validé, corrigé avec Claude et ChatGPT)
export default function CGVPage() {
  const titre = "text-base font-semibold text-[#1f1f1f]";
  const sousTitre = "mt-5 text-sm font-semibold text-[#1f1f1f]";
  const lien = "text-[#8c6b34] underline";
  return (
    <div className="min-h-screen bg-[#f7f4ef] text-[#1f1f1f] py-12 px-6">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm uppercase tracking-wide text-[#8c6b34] text-center">
          Évidence Home Staging
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-center">
          Conditions générales de vente
        </h1>
        <p className="mt-2 text-center text-sm text-gray-500">Dernière mise à jour : décembre 2026</p>

        <div className="mt-10 rounded-[36px] bg-white p-8 md:p-10 shadow-sm space-y-8 text-sm leading-relaxed text-gray-700">
          <section>
            <h2 className={titre}>Article 1 – Identification du professionnel</h2>
            <p className="mt-2">Les présentes Conditions Générales de Vente (CGV) sont proposées par :</p>
            <p className="mt-2"><strong className="text-[#1f1f1f]">Évidence Home Staging</strong></p>
            <p className="mt-2">Exploitante : <strong className="text-[#1f1f1f]">Cécile Pintard</strong>, entrepreneur individuel, bénéficiant du régime micro-entrepreneur.</p>
            <p className="mt-2">Adresse du siège social : 675 route d&apos;Aigues-Vives, 30420 Calvisson.</p>
            <p className="mt-2">SIRET : 80876342900020</p>
            <p className="mt-2">E-mail : <a href="mailto:contact@evidence-homestaging.fr" className={lien}>contact@evidence-homestaging.fr</a></p>
            <p className="mt-2">TVA non applicable, article 293 B du Code général des impôts, sous réserve du maintien des conditions légales applicables.</p>
            <p className="mt-2">Le projet Évidence Home Staging a été développé par Cécile Pintard et Céline Pergentini, qui en sont les cofondatrices. L&apos;activité est toutefois juridiquement exploitée exclusivement par Cécile Pintard, entrepreneur individuel. Céline Pergentini n&apos;est pas exploitante de l&apos;entreprise et n&apos;en assume aucune responsabilité juridique.</p>
          </section>
          <section>
            <h2 className={titre}>Article 2 – Objet et champ d&apos;application</h2>
            <p className="mt-2">Les présentes CGV définissent les conditions dans lesquelles Évidence Home Staging propose ses prestations numériques de valorisation immobilière aux particuliers et aux professionnels de l&apos;immobilier.</p>
            <p className="mt-2">Les services sont accessibles depuis le site internet et l&apos;application mobile Évidence Home Staging.</p>
            <p className="mt-2">Toute commande ou souscription implique la prise de connaissance et l&apos;acceptation des présentes CGV.</p>
            <p className="mt-2">Les présentes conditions s&apos;appliquent aux particuliers agissant à des fins non professionnelles ainsi qu&apos;aux professionnels utilisant les services dans le cadre de leur activité.</p>
            <p className="mt-2">Des dispositions spécifiques peuvent s&apos;appliquer selon la formule choisie et la qualité du client.</p>
          </section>
          <section>
            <h2 className={titre}>Article 3 – Description des prestations</h2>
            <p className="mt-2">Évidence Home Staging propose des prestations numériques destinées à valoriser les biens immobiliers.</p>
            <p className="mt-2">Les prestations sont réalisées à partir des photographies et des informations transmises par le client.</p>
            <p className="mt-2">Elles reposent sur des outils numériques de génération et de transformation visuelle. Les photographies transmises font l&apos;objet d&apos;un contrôle préalable dans les conditions prévues à l&apos;article 14. Chaque visuel est ensuite vérifié par l&apos;équipe d&apos;Évidence Home Staging avant sa livraison. Ce contrôle ne constitue pas une retouche manuelle des photographies.</p>
            <h3 className={sousTitre}>3.1. Prestations pour les biens vides</h3>
            <p className="mt-2">Les prestations peuvent comprendre :</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>La création de projections virtuelles d&apos;aménagement à partir de photographies de pièces vides ;</li>
              <li>La proposition de styles et d&apos;ambiances d&apos;aménagement ;</li>
              <li>La création de visuels avant/après ;</li>
              <li>La création de vidéos de présentation du bien, lorsque cette option est incluse ou sélectionnée.</li>
            </ul>
            <p className="mt-2">Les projections sont des représentations virtuelles et ne constituent pas une photographie de l&apos;état réel du bien.</p>
            <p className="mt-2">Évidence Home Staging s&apos;efforce de préserver les caractéristiques architecturales et structurelles visibles du bien, notamment les murs, fenêtres, portes, sols, volumes et perspectives. Le résultat reste toutefois une création numérique susceptible de comporter des différences avec la réalité.</p>
            <h3 className={sousTitre}>3.2. Prestations pour les biens habités</h3>
            <p className="mt-2">Les prestations destinées aux biens habités peuvent comprendre :</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>L&apos;analyse numérique des photographies transmises ;</li>
              <li>La création de propositions de valorisation visuelle ;</li>
              <li>La formulation de recommandations et de conseils personnalisés ;</li>
              <li>La création d&apos;un dossier numérique ou PDF ;</li>
              <li>La réalisation de visuels et de vidéos, selon la formule choisie.</li>
            </ul>
            <p className="mt-2">Les propositions visuelles sont réalisées à l&apos;aide d&apos;outils numériques. Le dossier PDF est préparé et vérifié par l&apos;équipe d&apos;Évidence Home Staging avant son envoi. Les prestations sont réalisées à distance : elles ne comprennent ni déplacement ni visite physique du bien.</p>
            <h3 className={sousTitre}>3.3. Vidéos de présentation</h3>
            <p className="mt-2">Certaines formules permettent de créer une vidéo de présentation du bien à partir des visuels livrés et, lorsque cela est prévu, de photographies complémentaires transmises par le client.</p>
            <p className="mt-2">Les caractéristiques et limites de ces vidéos sont précisées à l&apos;article 18.</p>
          </section>
          <section>
            <h2 className={titre}>Article 4 – Commande et transmission des photographies</h2>
            <p className="mt-2">Le client sélectionne la prestation ou la formule souhaitée sur le site ou dans l&apos;application.</p>
            <p className="mt-2">Il transmet les photographies et les informations nécessaires à la réalisation de la prestation.</p>
            <p className="mt-2">La commande est considérée comme définitive après :</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>La sélection de la formule ;</li>
              <li>La transmission des éléments nécessaires ;</li>
              <li>L&apos;acceptation des présentes CGV ;</li>
              <li>La validation du paiement.</li>
            </ul>
            <p className="mt-2">Pour les commandes soumises au droit de rétractation, les modalités particulières de démarrage immédiat de la prestation sont précisées à l&apos;article 16.</p>
            <p className="mt-2">Le client est responsable de l&apos;exactitude des informations transmises et doit disposer des droits nécessaires sur les photographies et autres éléments communiqués.</p>
            <p className="mt-2">Évidence Home Staging peut refuser ou demander le remplacement d&apos;une photographie qui ne permet pas une réalisation satisfaisante de la prestation.</p>
          </section>
          <section>
            <h2 className={titre}>Article 5 – Prix et paiement</h2>
            <p className="mt-2">Les prix sont indiqués en euros sur le site ou dans l&apos;application avant la validation de la commande.</p>
            <p className="mt-2">La TVA n&apos;est pas applicable lorsque les conditions de la franchise en base sont réunies, conformément à l&apos;article 293 B du Code général des impôts.</p>
            <p className="mt-2">Le paiement est effectué en ligne par l&apos;intermédiaire de Stripe, prestataire spécialisé dans le traitement sécurisé des paiements.</p>
            <p className="mt-2">La commande ne peut être traitée qu&apos;après confirmation du paiement.</p>
            <p className="mt-2">Les éventuelles offres promotionnelles sont soumises aux conditions et périodes indiquées lors de leur présentation.</p>
          </section>
          <section>
            <h2 className={titre}>Article 6 – Offres destinées aux particuliers</h2>
            <p className="mt-2">Évidence Home Staging propose aux particuliers des formules ponctuelles pour les biens vides et pour les biens habités, ainsi que des options, notamment :</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Photographies supplémentaires ;</li>
              <li>Optimisation de l&apos;annonce immobilière ;</li>
              <li>Pack Vente accélérée incluant une vidéo de présentation.</li>
            </ul>
            <p className="mt-2">Le contenu de chaque formule et option, ainsi que leur prix, sont indiqués sur le site ou dans l&apos;application avant la validation de la commande.</p>
            <p className="mt-2">Le prix applicable est celui affiché au moment de la commande.</p>
            <p className="mt-2">Les caractéristiques, livrables et éventuelles limites de chaque formule sont présentés au client avant le paiement.</p>
          </section>
          <section>
            <h2 className={titre}>Article 7 – Abonnements professionnels</h2>
            <p className="mt-2">Évidence Home Staging propose des abonnements destinés aux professionnels de l&apos;immobilier.</p>
            <p className="mt-2">Les formules comprennent les quotas mensuels suivants :</p>
            <table className="mt-3 w-full text-left text-sm">
              <thead><tr className="border-b border-[#efe6d8]"><th className="py-2 pr-4 font-semibold text-[#1f1f1f]">Formule</th><th className="py-2 pr-4 font-semibold text-[#1f1f1f]">Photos par mois</th><th className="py-2 pr-4 font-semibold text-[#1f1f1f]">Vidéos par mois</th></tr></thead>
              <tbody>
                <tr className="border-b border-[#f5efe5]"><td className="py-2 pr-4">Starter</td><td className="py-2 pr-4">10</td><td className="py-2 pr-4">2</td></tr>
                <tr className="border-b border-[#f5efe5]"><td className="py-2 pr-4">Business</td><td className="py-2 pr-4">30</td><td className="py-2 pr-4">5</td></tr>
                <tr className="border-b border-[#f5efe5]"><td className="py-2 pr-4">Agency</td><td className="py-2 pr-4">80</td><td className="py-2 pr-4">10</td></tr>
              </tbody>
            </table>
            <p className="mt-2">Les prix applicables sont ceux affichés sur la page de souscription au moment de la commande.</p>
            <p className="mt-2">Les quotas sont renouvelés chaque mois civil, selon les modalités indiquées dans l&apos;espace client.</p>
            <p className="mt-2">Les quotas non utilisés au cours d&apos;un mois ne sont pas reportés sur le mois suivant.</p>
            <p className="mt-2">Une vidéo correspond à un projet immobilier et est décomptée lorsque le client sélectionne l&apos;option de création de vidéo.</p>
            <h3 className={sousTitre}>Photos supplémentaires</h3>
            <p className="mt-2">Lorsque la formule le permet, le professionnel peut acheter des crédits de photographies supplémentaires au tarif affiché dans son espace client.</p>
            <p className="mt-2">Les crédits achetés sont soumis aux conditions de validité indiquées lors de leur achat.</p>
            <p className="mt-2">En cas de résiliation de l&apos;abonnement, les crédits supplémentaires restent utilisables jusqu&apos;à la date de fin de l&apos;abonnement, indiquée dans l&apos;e-mail de confirmation de la résiliation et dans la rubrique Facturation de l&apos;espace client. À cette date, les crédits non utilisés expirent et ne sont pas remboursés.</p>
          </section>
          <section>
            <h2 className={titre}>Article 8 – Essai gratuit</h2>
            <p className="mt-2">Évidence Home Staging peut proposer aux professionnels une période d&apos;essai gratuit activée au moyen d&apos;un code.</p>
            <p className="mt-2">Sauf indication contraire lors de l&apos;offre, l&apos;essai :</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Dure trois semaines ;</li>
              <li>Permet de traiter jusqu&apos;à 10 photographies ;</li>
              <li>Ne nécessite pas la saisie d&apos;une carte bancaire ;</li>
              <li>Prend fin automatiquement à son échéance.</li>
            </ul>
            <p className="mt-2">L&apos;essai gratuit ne donne lieu à aucun prélèvement automatique et ne se transforme pas automatiquement en abonnement payant.</p>
            <p className="mt-2">Toute souscription payante doit faire l&apos;objet d&apos;une démarche distincte du professionnel.</p>
          </section>
          <section>
            <h2 className={titre}>Article 9 – Durée et renouvellement des abonnements</h2>
            <p className="mt-2">Les abonnements professionnels sont souscrits pour une période mensuelle.</p>
            <p className="mt-2">Ils sont renouvelés automatiquement à chaque échéance mensuelle, sauf résiliation effectuée par le client dans les conditions prévues à l&apos;article 11.</p>
            <p className="mt-2">Le montant de l&apos;abonnement est prélevé automatiquement par Stripe selon les modalités acceptées lors de la souscription.</p>
            <p className="mt-2">Les fonctionnalités et quotas de l&apos;abonnement sont accessibles pendant la période payée, sous réserve du bon fonctionnement du service et du respect des présentes CGV.</p>
          </section>
          <section>
            <h2 className={titre}>Article 10 – Modification de formule</h2>
            <p className="mt-2">Le professionnel peut modifier sa formule d&apos;abonnement depuis son espace client lorsque cette fonctionnalité est disponible.</p>
            <p className="mt-2">Les changements de formule prennent effet selon les modalités affichées lors de la modification.</p>
            <p className="mt-2">Lorsqu&apos;un ajustement de facturation est nécessaire, celui-ci est effectué selon les modalités de calcul et de proratisation présentées au client avant confirmation du changement.</p>
            <p className="mt-2">Les nouveaux quotas sont appliqués conformément aux conditions indiquées lors de la modification.</p>
          </section>
          <section>
            <h2 className={titre}>Article 11 – Résiliation des abonnements professionnels</h2>
            <p className="mt-2">Le professionnel peut résilier son abonnement depuis son espace client, dans la rubrique de facturation.</p>
            <p className="mt-2">La résiliation prend effet à la fin de la période mensuelle déjà payée.</p>
            <p className="mt-2">Aucun nouveau prélèvement d&apos;abonnement n&apos;est effectué après cette échéance.</p>
            <p className="mt-2">Après validation de la résiliation :</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Un e-mail de confirmation est adressé au professionnel ;</li>
              <li>La date de fin de l&apos;abonnement est indiquée dans cet e-mail ;</li>
              <li>La date de fin est également visible dans la rubrique Facturation de l&apos;espace client ;</li>
              <li>Le professionnel peut annuler sa demande de résiliation jusqu&apos;à la date de fin de l&apos;abonnement.</li>
            </ul>
            <p className="mt-2">Jusqu&apos;à la date de fin de la période payée, les fonctionnalités et quotas restent accessibles.</p>
            <p className="mt-2">Après cette date, le professionnel conserve un accès en consultation à ses projets et aux livrables disponibles, mais ne peut plus créer de nouveaux projets ni acheter de photographies supplémentaires dans le cadre de l&apos;abonnement résilié.</p>
            <p className="mt-2">Le professionnel est invité à télécharger ses visuels et vidéos avant la fin de la période d&apos;accès correspondante.</p>
          </section>
          <section>
            <h2 className={titre}>Article 12 – Échec de paiement</h2>
            <p className="mt-2">En cas d&apos;échec d&apos;un prélèvement, l&apos;accès à l&apos;application peut être suspendu immédiatement.</p>
            <p className="mt-2">Le professionnel est informé de la situation dans l&apos;application et reçoit une notification de paiement par l&apos;intermédiaire de Stripe.</p>
            <p className="mt-2">Il peut mettre à jour son moyen de paiement depuis son espace de facturation, y compris lorsque son accès est suspendu.</p>
            <p className="mt-2">Si une authentification bancaire complémentaire est nécessaire, un lien de régularisation peut être transmis par Stripe.</p>
            <p className="mt-2">Des tentatives automatiques de prélèvement peuvent être effectuées pendant une période maximale de quinze jours après l&apos;échec initial.</p>
            <p className="mt-2">En cas de paiement régularisé, l&apos;accès est rétabli.</p>
            <p className="mt-2">En l&apos;absence de régularisation à l&apos;issue de cette période, l&apos;abonnement peut être automatiquement résilié.</p>
          </section>
          <section>
            <h2 className={titre}>Article 13 – Délais et modalités de livraison</h2>
            <p className="mt-2">Les délais de livraison annoncés sont les suivants :</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li><strong className="text-[#1f1f1f]">Biens vides :</strong> jusqu&apos;à 12 heures ;</li>
              <li><strong className="text-[#1f1f1f]">Biens habités :</strong> entre 48 et 72 heures.</li>
            </ul>
            <p className="mt-2">Ces délais sont communiqués à titre indicatif et dépendent notamment de la qualité des photographies transmises, de la disponibilité des services techniques et de la bonne réception des éléments nécessaires à la prestation.</p>
            <p className="mt-2">Pour les biens vides, les visuels sont mis à disposition sur la page de suivi de commande et un e-mail informe le client de leur livraison.</p>
            <p className="mt-2">Pour les biens habités, le dossier ou rapport PDF est transmis par e-mail et mis à disposition sur la page de suivi de commande.</p>
            <p className="mt-2">Les vidéos, lorsqu&apos;elles sont incluses, sont accessibles selon les modalités indiquées dans l&apos;espace client ou sur la page de suivi.</p>
            <p className="mt-2">En cas de difficulté technique ou de retard exceptionnel, Évidence Home Staging informe le client dans la mesure du possible.</p>
          </section>
          <section>
            <h2 className={titre}>Article 14 – Qualité des photographies et contrôle préalable</h2>
            <p className="mt-2">Le client doit transmettre des photographies suffisamment nettes, lumineuses et représentatives du bien.</p>
            <p className="mt-2">Les photographies doivent permettre de visualiser correctement la pièce et ses caractéristiques.</p>
            <p className="mt-2">Évidence Home Staging peut effectuer un contrôle préalable des photographies afin de vérifier qu&apos;elles répondent aux critères nécessaires à la réalisation de la prestation.</p>
            <p className="mt-2">Une photographie peut être refusée lorsqu&apos;elle est notamment :</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Floue ou insuffisamment nette ;</li>
              <li>Trop sombre ou surexposée ;</li>
              <li>Prise avec un angle excessivement déformant ;</li>
              <li>Insuffisamment cadrée ;</li>
              <li>Inadaptée à la prestation demandée ;</li>
              <li>Trop encombrée ou ne permettant pas de distinguer correctement les éléments de la pièce.</li>
            </ul>
            <p className="mt-2">En cas de photographie non conforme, le client peut être invité à transmettre une nouvelle photographie.</p>
            <p className="mt-2">Les délais de livraison peuvent être prolongés lorsque des éléments complémentaires sont nécessaires.</p>
          </section>
          <section>
            <h2 className={titre}>Article 15 – Obligations et responsabilité du client</h2>
            <p className="mt-2">Le client garantit :</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Être autorisé à transmettre les photographies et documents utilisés pour la prestation ;</li>
              <li>Disposer des droits nécessaires sur les photographies et logos communiqués ;</li>
              <li>Ne pas transmettre de contenu illicite ou portant atteinte aux droits de tiers ;</li>
              <li>Fournir des informations exactes sur le bien ;</li>
              <li>Vérifier les résultats livrés avant toute diffusion ou utilisation commerciale.</li>
            </ul>
            <p className="mt-2">Le client demeure responsable de l&apos;utilisation des visuels et vidéos dans ses annonces, supports commerciaux et communications.</p>
            <p className="mt-2">Les projections virtuelles et transformations visuelles ne doivent pas être présentées comme des photographies de l&apos;état réel du bien.</p>
            <p className="mt-2">Le client doit veiller à ce que les visuels soient utilisés de manière loyale et ne puissent induire en erreur les acquéreurs ou locataires potentiels.</p>
            <p className="mt-2">Les transformations virtuelles ne constituent pas une garantie de faisabilité technique, de conformité réglementaire ou de réalisation des travaux représentés.</p>
          </section>
          <section>
            <h2 className={titre}>Article 16 – Droit de rétractation des consommateurs</h2>
            <h3 className={sousTitre}>16.1. Champ d&apos;application</h3>
            <p className="mt-2">Le présent article concerne les clients consommateurs ayant conclu un contrat à distance.</p>
            <p className="mt-2">Les professionnels agissant dans le cadre de leur activité ne bénéficient pas du droit de rétractation prévu pour les consommateurs, sauf disposition légale particulière applicable à leur situation.</p>
            <h3 className={sousTitre}>16.2. Délai légal de rétractation</h3>
            <p className="mt-2">Conformément à l&apos;article L.221-18 du Code de la consommation, le consommateur dispose en principe d&apos;un délai de quatorze jours pour exercer son droit de rétractation à compter de la conclusion du contrat de prestation de services à distance.</p>
            <p className="mt-2">Le consommateur peut demander expressément que l&apos;exécution de la prestation commence avant la fin de ce délai.</p>
            <p className="mt-2">Cette demande de démarrage immédiat ne supprime pas, à elle seule, le droit de rétractation.</p>
            <h3 className={sousTitre}>16.3. Demande expresse de démarrage immédiat et reconnaissance des conditions de rétractation</h3>
            <p className="mt-2">Lors de la commande, le consommateur est invité à valider trois déclarations distinctes :</p>
            <ol className="mt-2 list-decimal space-y-2 pl-5">
              <li>« J&apos;ai lu et j&apos;accepte les conditions générales de vente. »</li>
              <li>« Je demande expressément que la prestation commence immédiatement, avant la fin du délai de rétractation de 14 jours. »</li>
              <li>« Je reconnais que je perdrai mon droit de rétractation une fois la prestation entièrement exécutée, c&apos;est-à-dire à la livraison de mes visuels. Si je me rétracte avant, le montant correspondant à la part déjà réalisée restera dû. »</li>
            </ol>
            <p className="mt-2">Ces déclarations sont recueillies avant la validation définitive de la commande.</p>
            <p className="mt-2">Leur acceptation est enregistrée avec les éléments permettant d&apos;établir la date et l&apos;heure du consentement et de rattacher celui-ci à la commande.</p>
            <h3 className={sousTitre}>16.4. Rétractation après le commencement de la prestation</h3>
            <p className="mt-2">Lorsque le consommateur a expressément demandé le commencement de la prestation avant la fin du délai légal de rétractation, il conserve son droit de rétractation jusqu&apos;à l&apos;exécution complète de la prestation.</p>
            <p className="mt-2">S&apos;il exerce son droit de rétractation avant la livraison complète des livrables, il reste redevable d&apos;un montant proportionnel à la partie de la prestation déjà réalisée jusqu&apos;à la communication de sa décision de se rétracter, conformément à l&apos;article L.221-25 du Code de la consommation.</p>
            <p className="mt-2">Le montant dû est calculé sur la base du prix total convenu pour la prestation et de la proportion de celle-ci effectivement exécutée.</p>
            <p className="mt-2">Si le prix total est excessif, le montant proportionnel est calculé sur la base de la valeur marchande de ce qui a été exécuté.</p>
            <p className="mt-2">Pour les prestations portant sur des biens vides, la part réalisée est appréciée au moment de la réception de la demande de rétractation, notamment au regard du nombre de visuels effectivement réalisés par rapport au nombre de visuels commandés et des vérifications effectuées par l&apos;équipe.</p>
            <p className="mt-2">Lorsque les visuels commandés correspondent à des unités de travail équivalentes, le montant dû peut être calculé selon la formule suivante :</p>
            <p className="mt-2">Montant dû = prix payé × (nombre de visuels réalisés ÷ nombre de visuels commandés).</p>
            <p className="mt-2">Pour les prestations portant sur des biens habités, la part réalisée est appréciée au regard des visuels déjà réalisés et de l&apos;état d&apos;avancement du dossier PDF au moment de la réception de la demande ; si le dossier a déjà été envoyé, la prestation est entièrement exécutée.</p>
            <p className="mt-2">Si aucun visuel n&apos;a été réalisé et, pour les biens habités, si la préparation du dossier PDF n&apos;a pas commencé, aucun montant n&apos;est dû et le prix payé est intégralement remboursé.</p>
            <h3 className={sousTitre}>16.5. Perte du droit de rétractation après exécution complète</h3>
            <p className="mt-2">Conformément à l&apos;article L.221-28, 1° du Code de la consommation, le droit de rétractation ne peut plus être exercé lorsque la prestation de services a été entièrement exécutée avant la fin du délai légal, sous réserve que :</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Le consommateur ait donné son accord préalable et exprès pour que l&apos;exécution commence avant la fin du délai de rétractation ;</li>
              <li>Il ait reconnu expressément qu&apos;il perdrait son droit de rétractation une fois le contrat entièrement exécuté.</li>
            </ul>
            <p className="mt-2">Pour Évidence Home Staging, l&apos;exécution complète de la prestation correspond à la livraison des visuels et autres livrables prévus dans la formule commandée.</p>
            <p className="mt-2">La simple validation du paiement ou le commencement du traitement des photographies ne constitue pas, à lui seul, une exécution complète de la prestation.</p>
            <h3 className={sousTitre}>16.6. Confirmation de la commande</h3>
            <p className="mt-2">Une confirmation de la commande et des déclarations du consommateur est adressée par e-mail sur un support durable, avant le début de la réalisation des visuels.</p>
            <p className="mt-2">Cette confirmation rappelle notamment :</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>La prestation commandée ;</li>
              <li>Le prix payé ;</li>
              <li>La demande expresse de démarrage immédiat ;</li>
              <li>Les conditions d&apos;exercice du droit de rétractation ;</li>
              <li>Les conséquences d&apos;une rétractation avant l&apos;exécution complète ;</li>
              <li>La perte du droit de rétractation après l&apos;exécution complète, dans les conditions légales ;</li>
              <li>Le lien permettant d&apos;exercer le droit de rétractation en ligne.</li>
            </ul>
            <h3 className={sousTitre}>16.7. Modalités d&apos;exercice du droit de rétractation</h3>
            <p className="mt-2">Lorsque le droit de rétractation est applicable, le consommateur peut exercer ce droit sans avoir à motiver sa décision.</p>
            <p className="mt-2">Il peut utiliser le formulaire type de rétractation figurant en annexe des présentes CGV ou adresser toute déclaration dénuée d&apos;ambiguïté exprimant sa volonté de se rétracter.</p>
            <p className="mt-2">Une fonctionnalité en ligne intitulée « <a href="/retractation" className={lien}>Se rétracter du contrat</a> » est mise à disposition du consommateur.</p>
            <p className="mt-2">Cette fonctionnalité est accessible depuis le site, notamment depuis son pied de page, la page de suivi de commande et le lien communiqué dans l&apos;e-mail de confirmation.</p>
            <p className="mt-2">La procédure comporte deux étapes :</p>
            <ol className="mt-2 list-decimal space-y-2 pl-5">
              <li>Le consommateur renseigne son nom, sa référence de commande et son adresse e-mail ;</li>
              <li>Il confirme sa demande au moyen du bouton « Confirmer ma rétractation ».</li>
            </ol>
            <p className="mt-2">Un accusé de réception est adressé par e-mail, précisant le contenu de la demande ainsi que sa date et son heure de réception.</p>
            <p className="mt-2">Lorsque le droit de rétractation a été légalement perdu après l&apos;exécution complète de la prestation, cette fonctionnalité ne permet pas de le rétablir.</p>
            <h3 className={sousTitre}>16.8. Remboursement</h3>
            <p className="mt-2">Lorsque le droit de rétractation est valablement exercé, Évidence Home Staging rembourse les sommes dues au plus tard dans les quatorze jours suivant la réception de la demande de rétractation.</p>
            <p className="mt-2">Lorsque la prestation a commencé à la demande expresse du consommateur et que celui-ci se rétracte avant son exécution complète, le montant correspondant à la partie déjà réalisée reste dû, dans les conditions prévues par l&apos;article L.221-25 du Code de la consommation.</p>
            <p className="mt-2">Le solde éventuellement dû au consommateur est remboursé en utilisant le même moyen de paiement que celui employé lors de la commande, sauf accord exprès du consommateur pour un autre moyen de remboursement.</p>
          </section>
          <section>
            <h2 className={titre}>Article 17 – Propriété intellectuelle et utilisation des livrables</h2>
            <p className="mt-2">Les contenus, outils, éléments graphiques, textes, logos, interfaces et fonctionnalités du site et de l&apos;application Évidence Home Staging sont protégés par les dispositions relatives à la propriété intellectuelle.</p>
            <p className="mt-2">Sous réserve du paiement intégral de la prestation, le client bénéficie d&apos;un droit d&apos;utilisation des visuels et livrables créés pour son projet, pour ses besoins personnels ou professionnels de présentation et de commercialisation du bien concerné.</p>
            <p className="mt-2">Ce droit ne comprend pas la cession des outils, procédés, modèles, systèmes ou technologies utilisés pour générer les contenus.</p>
            <p className="mt-2">Le client ne peut pas revendre isolément les livrables en tant que produits numériques ni prétendre être titulaire des droits sur les technologies de génération utilisées.</p>
          </section>
          <section>
            <h2 className={titre}>Article 18 – Vidéos de présentation</h2>
            <h3 className={sousTitre}>18.1. Création des vidéos</h3>
            <p className="mt-2">Certaines formules permettent la création automatique de vidéos de présentation à partir des visuels livrés et, lorsque cela est prévu, de photographies complémentaires fournies par le client.</p>
            <p className="mt-2">Pour les particuliers, la vidéo est incluse dans le Pack Vente accélérée.</p>
            <p className="mt-2">Pour les professionnels, la création de la vidéo est déclenchée au moyen de l&apos;option correspondante. Une vidéo correspond à un projet immobilier et est décomptée selon les quotas de la formule souscrite.</p>
            <p className="mt-2">La vidéo est générée automatiquement. Elle ne fait pas l&apos;objet d&apos;une validation ou d&apos;une retouche manuelle systématique.</p>
            <h3 className={sousTitre}>18.2. Contenu des vidéos</h3>
            <p className="mt-2">Les vidéos peuvent comporter jusqu&apos;à dix photographies, selon les possibilités de la formule et les éléments transmis.</p>
            <p className="mt-2">Chaque vidéo est fournie en deux formats : un format vertical, adapté aux réseaux sociaux, et un format horizontal, adapté aux annonces.</p>
            <p className="mt-2">Pour les biens vides, la vidéo peut présenter les visuels avant/après et les projections virtuelles.</p>
            <p className="mt-2">Pour les biens habités, la vidéo présente uniquement les visuels de valorisation, avec un écran d&apos;ouverture portant les mentions « Visite en images » et « Mise en valeur virtuelle ».</p>
            <p className="mt-2">Les photographies complémentaires transmises par le client sont intégrées sans retouche manuelle et peuvent être utilisées sans les mentions incrustées réservées aux projections virtuelles.</p>
            <h3 className={sousTitre}>18.3. Mentions de transparence</h3>
            <p className="mt-2">Les vidéos comportent les mentions adaptées à la nature des visuels présentés :</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Pour les biens vides : « Projection virtuelle d&apos;aménagement » ;</li>
              <li>Pour les biens habités : « Mise en valeur virtuelle » ;</li>
              <li>Pour les projections de rénovation : « Projection de rénovation – travaux non inclus ».</li>
            </ul>
            <p className="mt-2">Ces mentions permettent de distinguer les représentations numériques de l&apos;état réel du bien.</p>
            <h3 className={sousTitre}>18.4. Identité visuelle des vidéos</h3>
            <p className="mt-2">Pour les abonnements professionnels, la vidéo reprend le logo, le nom et les coordonnées (téléphone, site internet ou adresse e-mail) renseignés par le client dans son espace, qui garantit en détenir les droits. Elle ne comporte pas la mention « Réalisé avec Évidence Home Staging ».</p>
            <p className="mt-2">Pour les particuliers, la vidéo porte le logo d&apos;Évidence Home Staging, l&apos;adresse de son site internet et la mention « Réalisé avec Évidence Home Staging ».</p>
            <h3 className={sousTitre}>18.5. Musique</h3>
            <p className="mt-2">Aucune musique n&apos;est ajoutée automatiquement aux vidéos.</p>
            <p className="mt-2">Le client peut, le cas échéant, ajouter lui-même une musique, sous réserve de disposer des droits nécessaires à son utilisation et à sa diffusion.</p>
            <p className="mt-2">Évidence Home Staging ne peut être tenue responsable de l&apos;utilisation d&apos;une musique ajoutée par le client sans autorisation.</p>
            <h3 className={sousTitre}>18.6. Conservation des vidéos</h3>
            <p className="mt-2">Les vidéos sont mises à disposition du client pendant une durée de six mois à compter de leur création.</p>
            <p className="mt-2">À l&apos;issue de cette période, elles sont supprimées automatiquement et ne sont plus accessibles.</p>
            <p className="mt-2">Cette durée de conservation s&apos;applique indépendamment de la résiliation éventuelle d&apos;un abonnement professionnel.</p>
            <p className="mt-2">Le client est invité à télécharger les vidéos qu&apos;il souhaite conserver avant leur suppression.</p>
          </section>
          <section>
            <h2 className={titre}>Article 19 – Photographies, vidéos et communication commerciale</h2>
            <p className="mt-2">Les photographies, projections visuelles et vidéos réalisées dans le cadre des prestations peuvent être utilisées par Évidence Home Staging à des fins de présentation et de communication commerciale, notamment sur son site internet et ses réseaux sociaux, uniquement après avoir recueilli l&apos;accord exprès et facultatif du client.</p>
            <p className="mt-2">Pour les particuliers, cet accord est recueilli au moyen d&apos;une case distincte, non cochée par défaut, présentée sur la page de commande. Le choix du client et la date de son consentement sont conservés.</p>
            <p className="mt-2">Pour les professionnels, l&apos;autorisation est recueillie au moyen d&apos;un réglage spécifique dans leur espace client, désactivé par défaut. Le choix effectué et la date de son changement sont enregistrés.</p>
            <p className="mt-2">Le refus de donner cette autorisation n&apos;a aucune incidence sur la commande, le prix ou la réalisation de la prestation.</p>
            <p className="mt-2">Le client peut retirer son accord à tout moment en adressant une demande à <a href="mailto:contact@evidence-homestaging.fr" className={lien}>contact@evidence-homestaging.fr</a>. Le professionnel peut également le retirer en désactivant le réglage correspondant dans son espace client.</p>
            <p className="mt-2">Le retrait met fin à toute nouvelle utilisation des visuels concernés par cette autorisation. Évidence Home Staging cesse leur utilisation et procède, dans la mesure du possible, au retrait des publications diffusées sur les supports qu&apos;elle contrôle.</p>
            <p className="mt-2">En l&apos;absence d&apos;accord, les photographies, projections et vidéos sont utilisées exclusivement pour la réalisation et la livraison de la prestation commandée.</p>
          </section>
          <section>
            <h2 className={titre}>Article 20 – Données personnelles et confidentialité</h2>
            <p className="mt-2">Les données personnelles sont collectées et traitées par Évidence Home Staging pour les besoins de la gestion des comptes, des commandes, des paiements et de la réalisation des prestations.</p>
            <p className="mt-2">Les données peuvent être traitées par des prestataires techniques intervenant pour le fonctionnement du service, notamment Stripe, Cloudinary, Notion, Resend, OpenAI, Vercel, Railway, OVH et Tally.</p>
            <p className="mt-2">Les photographies transmises à OpenAI pour la génération visuelle ne sont accompagnées d&apos;aucune donnée d&apos;identification directe du client. Seules les photographies et les instructions de transformation nécessaires sont transmises.</p>
            <p className="mt-2">Les données ne sont ni vendues ni louées à des tiers.</p>
            <p className="mt-2">Les principales durées de conservation, les modalités de traitement et les droits des personnes concernées sont détaillés dans la politique de confidentialité accessible sur le site internet.</p>
            <p className="mt-2">Le client peut exercer ses droits en écrivant à :</p>
            <p className="mt-2"><a href="mailto:contact@evidence-homestaging.fr" className={lien}>contact@evidence-homestaging.fr</a></p>
          </section>
          <section>
            <h2 className={titre}>Article 21 – Suppression des données et des fichiers</h2>
            <p className="mt-2">Les fichiers et données sont supprimés selon les durées suivantes :</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Les photographies, projections, dossiers PDF et données d&apos;identification associées aux dossiers des particuliers sont supprimés après trois ans sans activité sur le projet ;</li>
              <li>Les projets et fichiers professionnels sont supprimés selon les règles de conservation applicables, notamment après trois ans sans activité sur le projet ;</li>
              <li>Les comptes professionnels et leurs données associées sont supprimés trois ans après la fin de l&apos;abonnement ;</li>
              <li>Les fichiers sans rattachement à un projet sont supprimés trois ans après leur dépôt ;</li>
              <li>Les vidéos sont supprimées six mois après leur création ;</li>
              <li>Les documents comptables sont conservés pendant dix ans conformément aux obligations légales.</li>
            </ul>
            <p className="mt-2">Les opérations de suppression sont effectuées automatiquement selon les procédures techniques mises en place par Évidence Home Staging.</p>
            <p className="mt-2">Les données et fichiers peuvent être temporairement conservés dans certains journaux techniques ou systèmes des prestataires, selon les conditions propres à ces services.</p>
            <p className="mt-2">Les factures et documents comptables soumis à une obligation légale de conservation ne sont pas supprimés avant l&apos;expiration de cette obligation.</p>
          </section>
          <section>
            <h2 className={titre}>Article 22 – Disponibilité du service et responsabilité</h2>
            <p className="mt-2">Évidence Home Staging met en œuvre les moyens raisonnables pour assurer le bon fonctionnement et l&apos;accessibilité du site et de l&apos;application.</p>
            <p className="mt-2">Toutefois, le service peut connaître des interruptions temporaires liées notamment :</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Aux opérations de maintenance ;</li>
              <li>Aux mises à jour ;</li>
              <li>Aux incidents techniques ;</li>
              <li>Aux interruptions de services des prestataires ;</li>
              <li>Aux événements indépendants de la volonté d&apos;Évidence Home Staging.</li>
            </ul>
            <p className="mt-2">Évidence Home Staging ne garantit pas une disponibilité permanente et ininterrompue du service.</p>
            <p className="mt-2">Les projections et recommandations sont des outils d&apos;aide à la présentation et à la valorisation immobilière. Elles ne constituent ni une expertise immobilière, ni une estimation officielle de la valeur du bien, ni une garantie de vente ou de location.</p>
            <p className="mt-2">Le client demeure responsable de la vérification des informations et de l&apos;utilisation des visuels dans le cadre de la commercialisation de son bien.</p>
            <p className="mt-2">Les dispositions du présent article ne limitent pas les droits légaux du consommateur ni les responsabilités qui ne peuvent être exclues par la loi.</p>
          </section>
          <section>
            <h2 className={titre}>Article 23 – Réclamations et règlement des litiges</h2>
            <p className="mt-2">Pour toute question ou réclamation relative à une commande ou à une prestation, le client peut contacter Évidence Home Staging à l&apos;adresse suivante :</p>
            <p className="mt-2"><a href="mailto:contact@evidence-homestaging.fr" className={lien}>contact@evidence-homestaging.fr</a></p>
            <p className="mt-2">Évidence Home Staging s&apos;efforcera d&apos;apporter une réponse dans les meilleurs délais et de rechercher une solution amiable.</p>
            <p className="mt-2">Pour les consommateurs, en cas de litige non résolu après une réclamation écrite préalable, le client peut recourir gratuitement à un médiateur de la consommation, conformément aux dispositions du Code de la consommation.</p>
            <p className="mt-2">Les coordonnées du médiateur de la consommation compétent seront indiquées ici prochainement. Elles peuvent être obtenues dès à présent sur simple demande à <a href="mailto:contact@evidence-homestaging.fr" className={lien}>contact@evidence-homestaging.fr</a>.</p>
            <p className="mt-2">Le recours à la médiation n&apos;est possible que dans les conditions prévues par la réglementation applicable.</p>
          </section>
          <section>
            <h2 className={titre}>Article 24 – Droit applicable</h2>
            <p className="mt-2">Les présentes CGV sont soumises au droit français.</p>
            <p className="mt-2">En cas de litige, les parties rechercheront prioritairement une solution amiable.</p>
            <p className="mt-2">À défaut d&apos;accord amiable, le litige sera porté devant les juridictions compétentes conformément aux règles légales applicables.</p>
            <p className="mt-2">Pour les consommateurs, les règles de compétence territoriale protectrices prévues par le Code de la consommation demeurent applicables.</p>
          </section>
          <section className="border-t border-[#efe6d8] pt-8">
            <h2 className={titre}>ANNEXE – FORMULAIRE TYPE DE RÉTRACTATION</h2>
            <p className="mt-2">À l&apos;attention de :</p>
            <p className="mt-2"><strong className="text-[#1f1f1f]">Évidence Home Staging</strong><br />
Cécile Pintard<br />
675 route d&apos;Aigues-Vives<br />
30420 Calvisson<br />
E-mail : <a href="mailto:contact@evidence-homestaging.fr" className={lien}>contact@evidence-homestaging.fr</a></p>
            <p className="mt-2">Je vous notifie par la présente ma rétractation du contrat portant sur la prestation suivante :</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Référence de commande :</li>
              <li>Commandée le :</li>
              <li>Nom du consommateur :</li>
              <li>Adresse e-mail :</li>
              <li>Adresse du consommateur :</li>
            </ul>
            <p className="mt-2">Date :</p>
            <p className="mt-2">Signature du consommateur (uniquement en cas de notification du présent formulaire sur papier) :</p>
            <p className="mt-2"><strong className="text-[#1f1f1f]">Rappel :</strong> ce formulaire peut être utilisé par le consommateur lorsqu&apos;il dispose d&apos;un droit de rétractation applicable. Il n&apos;est pas nécessaire de l&apos;utiliser si le consommateur exerce son droit au moyen d&apos;une autre déclaration dénuée d&apos;ambiguïté ou de la fonctionnalité en ligne prévue à cet effet.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
