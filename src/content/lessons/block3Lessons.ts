import type { ModuleLesson } from './lessonTypes';

export const BLOCK_3_LESSONS: Record<number, ModuleLesson> = {
  6: {
    moduleId: 6,
    subtitleFr:
      'Les 8 piliers de l’art. 2(40), portails nationaux et pont papier-numérique, incitations fiscales Cameroun 2026, APV vs FLEGT et délais CITES en UE',
    subtitleEn:
      'All 8 Art. 2(40) legal pillars, national portals & Paper-to-Digital Bridge, Cameroon 2026 fiscal incentives, VPA vs. FLEGT, and EU CITES delays',
    executiveSummaryFr:
      'Même avec un GeoJSON parfait et zéro déforestation, un lot est bloqué si l’un des 8 piliers de légalité (art. 2(40)) ou un permis CITES manque. Ce module explique pourquoi les 6 pays du Bassin du Congo (tous <=30/100 au CPI de Transparency International) subissent une forte vigilance documentaire même en Faible Risque, comment réussir le Pont Papier-Numérique, pourquoi aucun pays de la région n’émet de licence FLEGT, et comment anticiper les délais d’importation CITES (jusqu’à 26–30 mois en Belgique).',
    executiveSummaryEn:
      'Even with clean 6-decimal plot maps (GeoJSON) and zero deforestation, containers stall if any of the 8 legal pillars or CITES wildlife permits are missing. Because all six Congo Basin countries score 30/100 or lower on global governance indices, EU buyers check their paperwork strictly—even under Low Risk. Learn how to run a Paper-to-Digital Bridge, why a VPA is not a FLEGT license, and how to plan for EU CITES permit delays.',
    storyBridgeFr:
      'Bloc 3 · Chapitre 6 : Le bois est géolocalisé et physiquement séparé. Il faut maintenant prouver sa légalité intégrale dans le pays de récolte — et déjouer les trois pièges qui bloquent le plus d’exportateurs.',
    storyBridgeEn:
      'Our 22-ton Sapelli batch is mapped and physically separated. Now we must prove the trees were harvested legally under national law—and avoid the three paperwork traps that stall containers at EU ports.',
    learningGoalsFr: [
      'Couvrir les 8 piliers exacts de l’article 2(40) (incl. plan de régénération post-récolte et CLIP/FPIC)',
      'Relier chaque pays à son portail (SIGIF 2, SIVL, SNTBG, SIGEF) ou au Pont Papier-Numérique',
      'Distinguer APV et licence FLEGT (seuls l’Indonésie et le Ghana depuis le 8 oct. 2025 en délivrent ; légalité uniquement)',
      'Anticiper les délais CITES Annexe II (Doussié, Padouk, Acajou, Assamela) et l’effondrement Art. 13(2)'
    ],
    learningGoalsEn: [
      'Map all 8 legal pillars (including post-harvest regeneration plans and signed community consent minutes)',
      'Match each country to its national timber portal (SIGIF 2, SIVL, SNTBG, SIGEF) or Paper-to-Digital Bridge',
      'Distinguish a VPA trade agreement from an active FLEGT license (only Indonesia and Ghana issue them)',
      'Calculate CITES Appendix II permit lead times for protected species before loading any container'
    ],
    chapters: [
      {
        id: 'm6-ch1',
        shortTitleFr: '8 Piliers légaux',
        shortTitleEn: '8 Legal Pillars',
        visualId: 'm6_eight_pillars_house',
        titleFr: 'Les 8 domaines légaux de l’article 2(40) & ce qui manque le plus dans les dossiers',
        titleEn: 'All 8 Article 2(40) Legal Domains — And the 3 Most Frequently Missing Proofs',
        legalCitation: 'EUDR Art. 2(40)(a)–(h); Guidance §6; EFI Legality FactSheet',
        paragraphsFr: [
          'Sous l’ancien RBUE, la légalité portait sur 5 domaines centrés sur l’abattage et les taxes. L’article 2(40) du RDUE l’élargit à exactement 8 domaines légaux en vigueur dans le pays de récolte (jamais le pays de transit).',
          'Dans les audits du Bassin du Congo, les trois pièces les plus souvent absentes ne sont pas les permis de coupe, mais : (1) le plan de régénération post-récolte (Pilier 3, prouvant l’absence de dégradation), (2) les procès-verbaux signés de Consentement Libre, Informé et Préalable / CLIP (Pilier 7), et (3) les quittances fiscales et lettres de voiture complètes (Pilier 8).'
        ],
        paragraphsEn: [
          'Under the old EUTR, legality covered 5 basic harvesting and tax rules. EUDR Article 2(40) expands this to 8 legal areas in the country of harvest (never the transit country).',
          'In Congo Basin supplier audits, the three most commonly missing files are: (1) post-harvest regeneration plans (Pillar 3, proving zero forest degradation), (2) signed Free, Prior and Informed Consent (FPIC) community minutes (Pillar 7), and (3) complete tax receipts and transport waybills (Pillar 8).'
        ],
        table: {
          headersFr: ['#', 'Pilier Art. 2(40)', 'Pièces concrètes Bassin du Congo'],
          headersEn: ['#', 'Art. 2(40) Pillar', 'Concrete Congo Basin Evidence'],
          rowsFr: [
            ['1', 'Droits d’utilisation des terres', 'Titre UFA, CFAD, Vente de Coupe, forêt communautaire ou titre foncier.'],
            ['2', 'Protection de l’environnement', 'Étude d’Impact Environnemental et Social (EIES) & certificat de conformité.'],
            ['3', 'Règles forestières & biodiversité', 'Plan d’aménagement, Assiette Annuelle de Coupe (AAC), permis + plan de régénération.'],
            ['4', 'Droits des tiers', 'Droits coutumiers, cahier des charges et accords de partage des bénéfices.'],
            ['5', 'Droit du travail', 'Contrats de travail, immatriculation CNSS/CNPS, hygiène & sécurité.'],
            ['6', 'Droits humains internationaux', 'Absence de travail forcé/enfants et résolution des conflits fonciers.'],
            ['7', 'CLIP / FPIC (DNUDPA)', 'Procès-verbaux signés de consultation et consentement des peuples autochtones/locaux.'],
            ['8', 'Fiscalité, anti-corruption, douanes', 'Quittances taxes d’abattage/superficie, lettres de voiture, déclarations douanières, CITES.']
          ],
          rowsEn: [
            ['1', 'Land-use rights', 'Gazetted concession (UFA, CFAD), Vente de Coupe, community forest, or land deed.'],
            ['2', 'Environmental protection', 'Approved ESIA and environmental compliance certificates.'],
            ['3', 'Forest rules & biodiversity', 'Forest Management Plan, AAC felling permit & post-harvest regeneration plan.'],
            ['4', 'Third parties’ rights', 'Customary tenure records and community benefit-sharing (cahier des charges).'],
            ['5', 'Labour rights', 'Written contracts, CNSS/CNPS social security receipts, occupational safety logs.'],
            ['6', 'International human rights', 'No forced/child labor; resolution of community land-rights disputes.'],
            ['7', 'FPIC (incl. UNDRIP)', 'Signed prior consultation and consent minutes with Indigenous & local communities.'],
            ['8', 'Tax, anti-corruption & customs', 'Stumpage/area tax receipts, transport waybills (lettre de voiture), customs docs, CITES.']
          ]
        }
      },
      {
        id: 'm6-ch2',
        shortTitleFr: 'Portails & FLEGT',
        shortTitleEn: 'Portals & FLEGT',
        titleFr: 'Portails nationaux, pont papier-numérique et règle APV ≠ FLEGT',
        titleEn: 'National Portals, Paper-to-Digital Bridge & Why VPA ≠ FLEGT',
        legalCitation: 'TRAFFIC (2023); ATIBT (2025); Council Decision (EU) 2025/1976; Art. 10(3) & Guidance v3',
        paragraphsFr: [
          'Pourquoi les acheteurs européens vérifient-ils aussi minutieusement les papiers même dans les pays classés à Faible Risque ? Parce que nos six pays du Bassin du Congo obtiennent un score bas sur les indices internationaux de gouvernance — un critère explicitement examiné par les douanes européennes. Là où les portails numériques ne sont pas encore actifs (RCA, Guinée équatoriale) ou comportent des points de contrôle hors ligne (Cameroun — conservez toujours les originaux papier en complément de SIGIF 2), les scieries utilisent un Pont Papier-Numérique (PDF propres et classés par pilier). Au Gabon, appuyez-vous sur le système national SNTBG : TRACER-Nkok a été de nouveau suspendu par ses opérateurs en décembre 2025. Bon à savoir au Cameroun : la Loi de Finances 2026 accorde une taxe d’abattage réduite (2,5 % certifié vs 5 % non certifié) et 20 % de rabais sur les droits de sortie pour le bois certifié sans déforestation.',
          'Règle absolue APV vs FLEGT : la République du Congo et la RCA ont un APV actif, tandis que l’APV du Cameroun a pris fin le 30 novembre 2025 (Décision (UE) 2025/1976). AUCUN pays du Bassin du Congo n’émet de licence FLEGT (seuls l’Indonésie et le Ghana — depuis le 8 octobre 2025 — en délivrent). Et même une licence FLEGT ne couvre que la légalité (art. 10(3)), jamais le GeoJSON ni la non-déforestation.'
        ],
        paragraphsEn: [
          'Why do EU buyers inspect paperwork closely even from Low-Risk Congo Basin states? Because all six countries score 30/100 or lower on Transparency International’s Corruption Perceptions Index—a risk signal flagged in EU Guidance. Where national portals are offline (CAR, Equatorial Guinea) or rely on offline checkpoints (Cameroon—always keep signed paper backups alongside SIGIF 2 exports), SMEs use a Paper-to-Digital Bridge: clean PDF scans sorted by pillar. In Gabon, align with the national SNTBG system—do not rely on TRACER-Nkok, which was suspended again by its operators in December 2025. In Cameroon, the 2026 Finance Law rewards certified firms with a 2.5% felling tax (vs. 5% uncertified) and a 20% export-duty rebate.',
          'Voluntary Partnership Agreements (VPAs) are not FLEGT licenses. Republic of Congo and CAR hold active VPAs—while Cameroon’s VPA was formally terminated effective 30 November 2025 (Council Decision (EU) 2025/1976). NO Congo Basin country issues FLEGT licenses today (only Indonesia and Ghana—since 8 Oct 2025—do). Even a FLEGT license covers legality only, never plot GeoJSON or deforestation-free proof.'
        ],
        callout: {
          variant: 'amber',
          titleFr: 'Aucun pays du Bassin du Congo n’émet de licence FLEGT',
          titleEn: 'No Congo Basin Country Issues FLEGT Licenses',
          bodyFr: 'Même avec un APV signé, ne promettez jamais une licence FLEGT à un acheteur. Utilisez les grilles APV comme preuves des 8 piliers et fournissez toujours votre GeoJSON.',
          bodyEn: 'Even with a signed VPA, never promise an EU buyer a FLEGT license. Use VPA checklists to organize your 8 legal pillars, and always attach your plot GeoJSON.'
        },
        voice: {
          roleFr: 'Représentant du commerce européen du bois',
          roleEn: 'European Timber Trade Representative',
          quoteFr:
            'Avec une licence FLEGT, la partie légalité est couverte — mais vous devez toujours collecter les données de géolocalisation et tout saisir dans le système.',
          quoteEn:
            'With a FLEGT license, the legality part is covered, but you still have to collect the geolocation data and enter everything into the system.',
          takeawayFr: 'Réutilisez les grilles de légalité APV comme preuves Art. 2(40), mais ne promettez jamais une licence FLEGT.',
          takeawayEn: 'Reuse national VPA legality grids as Art. 2(40) evidence, but never promise a forthcoming FLEGT license.',
          sourceRef: 'Anonymized Practitioner Compendium, Excerpt 4.3'
        },
        explorable: {
          titleFr: 'Détecteur de pièges : Faible Risque, APV & CITES II',
          titleEn: 'Legality Trap Detector: Low-Risk, VPA & CITES II',
          promptFr: 'Cliquez sur une affirmation courante de fournisseur pour vérifier ce que dit exactement le règlement :',
          promptEn: 'Click a common supplier claim to check what EUDR and CITES actually require:',
          states: [
            {
              id: 'low_risk_no_geo',
              labelFr: '« Le Gabon est à Faible Risque, donc pas besoin de GeoJSON »',
              labelEn: '“Gabon is Low Risk, so plot GeoJSON is waived”',
              outcomeTone: 'danger',
              headlineFr: 'FAUX — L’art. 13 ne dispense JAMAIS du GeoJSON ni des 8 piliers',
              headlineEn: 'FALSE — Art. 13 NEVER Waives GeoJSON or 8-Pillar Legality',
              explanationFr: 'Le statut Faible Risque allège uniquement les articles 10 et 11 (hors alerte Art. 13(2) / Art. 31). L’article 9 (GeoJSON + légalité) reste 100 % obligatoire.',
              explanationEn: 'Low-Risk status eases Arts. 10–11 only (absent Art. 13(2)/Art. 31 concerns). Art. 9 plot GeoJSON and Art. 2(40) legality remain 100% mandatory.'
            },
            {
              id: 'cameroon_vpa_flegt',
              labelFr: '« L’APV du Congo/RCA vaut licence FLEGT »',
              labelEn: '“Congo/CAR VPA (or Cameroon’s past VPA) counts as a FLEGT license”',
              outcomeTone: 'danger',
              headlineFr: 'FAUX — Zéro licence FLEGT dans le Bassin du Congo',
              headlineEn: 'FALSE — Zero Congo Basin Countries Issue FLEGT Licenses',
              explanationFr: 'Seuls l’Indonésie et le Ghana (depuis oct. 2025) délivrent des licences FLEGT, et l’APV du Cameroun a pris fin le 30 nov. 2025. Aucune dispense Art. 10(3).',
              explanationEn: 'Only Indonesia and Ghana (since Oct 2025) issue FLEGT licenses, and Cameroon’s VPA terminated on 30 Nov 2025. Zero Art. 10(3) waiver applies.'
            },
            {
              id: 'cites_doussie_wait',
              labelFr: '« On charge le Doussié (Afzelia) et on attend le permis CITES en mer »',
              labelEn: '“Load Doussié (Afzelia) now; get the EU CITES permit at sea”',
              outcomeTone: 'danger',
              headlineFr: 'SAISIE DOUANIÈRE — Délais CITES UE jusqu’à 26–30 mois !',
              headlineEn: 'CUSTOMS SEIZURE — EU CITES Permits Can Take 26–30 Months!',
              explanationFr: 'Afzelia, Pterocarpus, Khaya et Pericopsis elata sont inscrits à l’Annexe II CITES : exigez permis export + ACNP + permis import UE AVANT chargement.',
              explanationEn: 'Afzelia, Pterocarpus, Khaya, and Pericopsis elata are CITES Appendix II: secure Export Permit + NDF + EU Import Permit BEFORE vessel loading.'
            }
          ]
        }
      },
      {
        id: 'm6-ch3',
        shortTitleFr: 'Délais CITES',
        shortTitleEn: 'CITES Delays',
        visualId: 'm6_cites_gate',
        titleFr: 'Délais CITES en Europe (jusqu’à 30 mois !) & Modèle bilingue de demande de pièces',
        titleEn: 'EU CITES Import Delays (Up to 30 Months!) & Bilingual Gap Request Template',
        legalCitation: 'CITES CoP20 (Samarkand); ATIBT (2025); Art. 13(2) & Art. 31',
        paragraphsFr: [
          'La CITES fonctionne sur une voie juridique totalement distincte du RDUE. Selon le Rapport d’Activité ATIBT 2025, les délais d’obtention des permis d’importation CITES dans l’UE varient de façon extrême : jusqu’à 26 mois en Belgique (et plus de 30 mois sur certains dossiers multi-pays), contre ~4 mois en France et <1 mois en Espagne ! Le Padouk a déjà subi jusqu’à 10 mois de blocage. Bien que la CoP20 ait rejeté le déclassement d’Afzelia et Pterocarpus, elle impose désormais aux pays importateurs une justification écrite pour tout refus.',
          'Ne chargez JAMAIS un conteneur d’essence CITES Annexe II avant d’avoir en main le Permis d’Exportation, l’ACNP et la confirmation du Permis d’Importation UE.'
        ],
        paragraphsEn: [
          'CITES wildlife permits run on a separate legal track from EUDR. Recent industry tracking shows huge EU permit delays: up to 26 months in Belgium (and over 30 months on multi-country files), versus ~4 months in France and under 1 month in Spain. Padouk has faced up to 10-month blocks.',
          'NEVER load a CITES Appendix II container (Doussié, Padouk, Khaya, Assamela, Guibourtia) until you hold the origin Export Permit, Non-Detriment Finding (NDF), and destination EU Import Permit (#15: 10 kg/shipment cap; #17: finished furniture excluded).'
        ],
        quickCheck: {
          personaFr: 'Responsable conformité en scierie',
          personaEn: 'Sawmill Compliance Lead',
          questionFr: 'Un acheteur propose de charger du Doussié (Afzelia) à Douala pendant que le permis d’importation CITES belge est « en cours d’instruction ». Que répondez-vous ?',
          questionEn: 'A buyer suggests loading Doussié (Afzelia) at Douala while the Belgian CITES import permit is "still under review." What is your decision?',
          options: [
            {
              id: 'load_now',
              labelFr: 'Charger le conteneur : le statut Faible Risque ou la DDR suffit à la douane.',
              labelEn: 'Load the container: Low-Risk status or a DDS is enough for EU customs.',
              isCorrect: false
            },
            {
              id: 'hold_loading',
              labelFr: 'Bloquer le chargement : attendre le permis d’exportation, l’ACNP et le permis d’importation UE avant embarquement.',
              labelEn: 'Hold loading: wait for the Export Permit, Non-Detriment Finding (NDF), and EU Import Permit before shipping.',
              isCorrect: true
            },
            {
              id: 'flegt_instead',
              labelFr: 'Joindre une attestation APV-FLEGT pour remplacer le permis CITES.',
              labelEn: 'Attach a VPA-FLEGT letter to replace the CITES permit.',
              isCorrect: false
            }
          ],
          explanationFr: 'La CITES est un verrou douanier indépendant du RDUE et des APV. Les délais en Belgique atteignent 26 à 30 mois : charger sans permis d’importation UE entraîne la saisie au port.',
          explanationEn: 'CITES is a separate customs law from EUDR and VPAs. Belgian import permits can take 26–30 months, so loading without the EU Import Permit risks container seizure.'
        },
        chart: {
          titleFr: 'Délais constatés de traitement des permis d’importation CITES dans l’UE (ATIBT 2025)',
          titleEn: 'Documented EU Member State CITES Import Permit Delays (ATIBT 2025)',
          sourceRef: 'ATIBT Rapport d’Activité 2025',
          bars: [
            { labelFr: 'Espagne', labelEn: 'Spain', valueDisplay: '< 1 mois', percentWidth: 6, tone: 'emerald' },
            { labelFr: 'France', labelEn: 'France', valueDisplay: '~4 mois', percentWidth: 16, tone: 'forest' },
            { labelFr: 'Belgique (cas longs / multi-pays)', labelEn: 'Belgium (extended / multi-country)', valueDisplay: '26–30 mois', percentWidth: 100, tone: 'red', noteFr: 'Risque d’expiration du permis export', noteEn: 'Export permit expiry risk' }
          ]
        },
        deepDive: {
          titleFr: 'Modèle prêt à l’emploi : Demande bilingue FR/EN de pièces manquantes',
          titleEn: 'Ready-to-Use Bilingual (FR/EN) Missing Documents Request Table',
          paragraphsFr: [
            'Utilisez ces formulations précises pour relancer un exploitant, un fournisseur ou un point focal ministériel sans rejeter le contrat :'
          ],
          paragraphsEn: [
            'Use these exact bilingual templates to close legality, CITES, or transit gaps cleanly:'
          ],
          table: {
            headersFr: ['Pièce manquante', 'Demande en Français', 'English Request'],
            headersEn: ['Missing Item', 'French Request', 'English Request'],
            rowsFr: [
              ['Pilier 3 : Régénération', 'Veuillez fournir le plan de régénération post-récolte approuvé confirmant l’absence de dégradation après le {{cutoff}}.', 'Please provide the approved post-harvest regeneration plan confirming no forest degradation after {{cutoff}}.'],
              ['Pilier 7 : CLIP / FPIC', 'Veuillez joindre les procès-verbaux signés de Consentement Libre, Informé et Préalable (CLIP/FPIC).', 'Please attach signed Free, Prior and Informed Consent (FPIC) consultation minutes.'],
              ['CITES Annexe II', 'Merci de transmettre Permis d’Exportation CITES, ACNP et confirmation du Permis d’Importation UE avant embarquement.', 'Please share CITES Export Permit, ACNP, and EU Import Permit confirmation prior to loading.']
            ],
            rowsEn: [
              ['Pillar 3: Regeneration', 'Veuillez fournir le plan de régénération post-récolte approuvé confirmant l’absence de dégradation après le {{cutoff}}.', 'Please provide the approved post-harvest regeneration plan confirming no forest degradation after {{cutoff}}.'],
              ['Pillar 7: Signed FPIC', 'Veuillez joindre les procès-verbaux signés de Consentement Libre, Informé et Préalable (CLIP/FPIC).', 'Please attach signed Free, Prior and Informed Consent (FPIC) consultation minutes.'],
              ['CITES Appendix II', 'Merci de transmettre Permis d’Exportation CITES, ACNP et confirmation du Permis d’Importation UE avant embarquement.', 'Please share CITES Export Permit, NDF, and EU Import Permit confirmation prior to loading.']
            ]
          }
        }
      }
    ],
    takeawaysFr: [
      'Tous les 8 piliers Art. 2(40) sont obligatoires, même pour la RCA, le Gabon et le Congo (Faible Risque).',
      'Aucun pays du Bassin du Congo n’émet de licence FLEGT ; les permis CITES (Doussié, Padouk, Acajou, Assamela) sont un verrou indépendant.',
      'Dans l’Atelier pratique, auditez un dossier et exportez votre demande de pièces bilingue FR/EN.'
    ],
    takeawaysEn: [
      'All 8 Art. 2(40) pillars remain mandatory even for Low-Risk CAR, Gabon, and Republic of Congo.',
      'No Congo Basin state issues FLEGT licenses; CITES Appendix II permits operate on a separate customs track.',
      'In the Interactive Lab, audit a draft legality file and export your FR/EN Missing Documents Request.'
    ],
    references: [
      'ATIBT (2025). Rapport d’Activité 2025 (CITES CoP20 outcomes, EU Member State permit processing times, Cameroon 2026 Finance Law incentives).',
      'European Commission (2023–2026). Regulation (EU) 2023/1115 (Arts. 2(40), 3, 9, 10, 11, 13, 29, 31); Impl. Reg. 2025/1093; Guidance §6; FAQs 1.28, 3.3, 5.1, 7.29.',
      'European Forest Institute (EFI). Unpacking Legality Requirements under the EUDR (Factsheets_Legality_EN.pdf).',
      'Momballa-Mbun, C., et al. / TRAFFIC (2023). Overview of Timber Traceability Systems in the Congo Basin (SIGIF 2, SIVL, SNTBG [formerly STMINEF], SIGEF, CPI 2020).',
      'World Bank (2026). SCBFE Phase 1 PAD (P505923) & Anonymized Practitioner Compendium (Excerpts 3.4, 4.3, 4.4).'
    ]
  },

  7: {
    moduleId: 7,
    subtitleFr:
      'Combler l’écart vers le « risque négligeable » : résultats de l’audit NVWA (4/20), 5 groupes Art. 10(2), mesures Art. 11, alertes Art. 31 et fenêtre BLE de 2 semaines',
    subtitleEn:
      'Closing the "negligible risk" gap: NVWA dry-run audit (4/20), 5 Art. 10(2) risk clusters, targeted Art. 11 mitigation, Art. 31 alerts & BLE 2-week audits',
    executiveSummaryFr:
      'Lors des audits à blanc de l’autorité néerlandaise (NVWA) sur 20 entreprises de la filière bois, 12 ont su déposer une DDR mais seulement 4 sur 20 (20 %) étaient pleinement conformes — la chute brutale survenant aux étapes Art. 10 (3/14 suffisants) et Art. 11 (5/20). Ce module détaille comment répondre de façon ciblée aux alertes Art. 31 (qui annulent le régime Faible Risque sous l’art. 13(2)) sans tomber dans le piège de l’envoi en vrac de 450 Mo.',
    executiveSummaryEn:
      'In dry-run audits of 20 timber firms by the Dutch authority (NVWA), 12 filed a Due Diligence Statement (DDS), yet only 4 of 20 (20%) passed full compliance. Most failed at risk assessment (Article 10) and risk mitigation (Article 11). Learn how to answer third-party alerts (Article 31) with 3 targeted proofs instead of a 450 MB file dump.',
    storyBridgeFr:
      'Chapitre 7 : Vos 8 piliers de légalité sont cartographiés. Mais comment prouver à un auditeur européen (BLE, NVWA) que votre risque résiduel est « négligeable » — y compris lorsqu’une ONG dépose une préoccupation étayée ?',
    storyBridgeEn:
      'Our 22-ton Sapelli batch has all 8 legal proofs ready. Now an NGO flags suspected log mixing on the road to Douala. Learn how to prove "negligible risk" to European inspectors within a 3-working-day border hold.',
    learningGoalsFr: [
      'Analyser l’entonnoir d’échec de l’audit à blanc NVWA (20 entreprises → 4 conformes)',
      'Évaluer un lot selon les 5 groupes de critères Art. 10(2) et la norme « risque négligeable » (art. 2(26))',
      'Associer 3 outils ciblés Art. 11(1) (preuves additionnelles, audit indépendant, cofinancement fournisseur) sans envoi en vrac',
      'Gérer les 3 déclencheurs d’audit (Art. 16, 31, 17), le gel de 3 jours ouvrés et la fenêtre de 2 semaines du portail BLE'
    ],
    learningGoalsEn: [
      'Diagnose why 16 of 20 timber firms failed the Dutch dry-run audit at risk assessment and mitigation',
      'Screen a timber batch across the 5 Article 10(2) risk clusters to verify negligible risk',
      'Select the 3 targeted Article 11 mitigation proofs that clear a border hold without file dumps',
      'Execute the 3-working-day border hold and 2-week German BLE desk-audit response timeline'
    ],
    chapters: [
      {
        id: 'm7-ch1',
        shortTitleFr: 'Audit à blanc 20 %',
        shortTitleEn: '20% Audit Pass Rate',
        titleFr: 'Pourquoi 80 % des entreprises de la filière bois ont échoué à l’audit à blanc européen (NVWA)',
        titleEn: 'Why 80% of Audited Timber Firms Failed the EU Dry-Run Audit (NVWA)',
        legalCitation: 'ATIBT-CIB Roundtable (2026); NVWA Pilot Audits; Art. 10–11 & Art. 25',
        paragraphsFr: [
          'Beaucoup d’entreprises pensent que le plus dur est d’ouvrir TRACES-NT. Les tests réels de l’autorité néerlandaise (NVWA) sur 20 sociétés bois prouvent exactement l’inverse : 60 % (12/20) ont réussi à déposer une DDR, mais seulement 3 entreprises sur 14 ont produit une évaluation des risques (art. 10) jugée suffisante, 5 sur 20 ont atténué les risques correctement (art. 11), et seulement 4 sur 20 (20 %) étaient pleinement conformes !',
          'Écrire « risque faible car nous connaissons bien ce fournisseur » ne passe aucun audit : l’article 10(2) impose une analyse documentée sur 14 critères (regroupés en 5 blocs opérationnels), revue au moins une fois par an.'
        ],
        paragraphsEn: [
          'Many exporters think getting a TRACES-NT login is the hardest step. Dry-run audits of 20 timber companies by the Dutch Competent Authority (NVWA) prove otherwise: 60% (12/20) filed a Due Diligence Statement, yet only 3 of 14 passed risk assessment (Article 10), 5 of 20 passed mitigation (Article 11), and just 4 of 20 (20%) were fully compliant.',
          'Writing "low risk because we know this supplier" fails immediately. Article 10(2) requires written scoring across 14 criteria (grouped into 5 practical checks), updated at least once a year.'
        ],
        callout: {
          variant: 'amber',
          titleFr: 'La confiance ne remplace jamais l’analyse des risques',
          titleEn: 'Trust Is Not a Risk Assessment',
          bodyFr: 'Lors des tests NVWA, 80 % des entreprises ont échoué non pas sur TRACES-NT, mais faute d’une analyse écrite Art. 10 et d’une preuve ciblée Art. 11.',
          bodyEn: 'In NVWA pilot audits, 80% of timber firms failed not on TRACES-NT login, but because they lacked written Article 10 scoring and targeted Article 11 proof.'
        },
        chart: {
          titleFr: 'Entonnoir des résultats de l’audit à blanc NVWA (sur 20 entreprises de la filière bois)',
          titleEn: 'Dutch Competent Authority (NVWA) Dry-Run Audit Results (20 Timber Operators)',
          sourceRef: 'ATIBT-CIB 2026 Roundtable / NVWA Dry-Run Briefing',
          bars: [
            { labelFr: 'Entreprises auditées (total)', labelEn: 'Total Companies Audited', valueDisplay: '20 / 20 (100%)', percentWidth: 100, tone: 'slate' },
            { labelFr: 'Ont tenté une évaluation Art. 10', labelEn: 'Ran an Art. 10 Assessment', valueDisplay: '14 / 20 (70%)', percentWidth: 70, tone: 'forest' },
            { labelFr: 'Ont soumis une DDR dans TRACES-NT', labelEn: 'Submitted DDS in TRACES-NT', valueDisplay: '12 / 20 (60%)', percentWidth: 60, tone: 'forest' },
            { labelFr: 'Info Art. 9 suffisante', labelEn: 'Sufficient Art. 9 Info', valueDisplay: '7 / 20 (35%)', percentWidth: 35, tone: 'amber' },
            { labelFr: 'Atténuation Art. 11 suffisante', labelEn: 'Sufficient Art. 11 Mitigation', valueDisplay: '5 / 20 (25%)', percentWidth: 25, tone: 'amber' },
            { labelFr: 'Évaluation Art. 10 jugée suffisante', labelEn: 'Sufficient Art. 10 Assessment', valueDisplay: '3 / 20 (15%)', percentWidth: 15, tone: 'red' },
            { labelFr: 'PLEINEMENT CONFORMES (Global)', labelEn: 'FULLY COMPLIANT (Overall)', valueDisplay: '4 / 20 (20%)', percentWidth: 20, tone: 'emerald' }
          ]
        }
      },
      {
        id: 'm7-ch2',
        shortTitleFr: 'Alerte 72 h & Preuves',
        shortTitleEn: '72h Hold & Proofs',
        visualId: 'm7_hold_timeline',
        titleFr: 'Preuve ciblée Art. 11 vs envoi en vrac — Cas vécu RCA → Douala sous alerte ONG',
        titleEn: 'Targeted Art. 11 Proof vs. File Dumps — & Defending a CAR-to-Douala Alert',
        legalCitation: 'Art. 11(1)-(2), Art. 12(5), Art. 13(2), Art. 16, Art. 17, Art. 23, Art. 25, Art. 28(1) & Art. 31',
        paragraphsFr: [
          'Les contrôles européens reposent sur 3 déclencheurs : (1) plans annuels (1 % opérateurs Faible, 3 % opérateurs Standard, 9 % opérateurs ET 9 % quantité annuelle Haut risque), (2) préoccupations étayées Art. 31 déposées par des ONG ou journalistes, et (3) alertes douanières immédiates Art. 17 (avec interconnexion du guichet unique douanier de l’UE prévue au 30 juin 2028 sous l’art. 28(1)). Lors d’un contrôle sur pièces (pratique BLE Allemagne), l’opérateur dispose d’un délai strict de 2 semaines pour déposer son dossier sur le portail national ; à la frontière, la douane peut suspendre la mainlevée pendant 3 jours ouvrés (72 h périssables), prolongeables.',
          'Face à une alerte Art. 31 accusant un camion RCA–Douala d’avoir ajouté des grumes camerounaises, envoyer 450 Mo de cartes générales échoue. Trois pièces ciblées lèvent le blocage : (a) lettre de voiture RCA + visas des postes CEMAC (Arrêté 00135), (b) journal continu des scellés, et (c) bilan volumétrique (120 m³ grumes → 48,5 m³ sciages à 40,4 %).'
        ],
        paragraphsEn: [
          'EU inspections start in three ways: (1) annual risk checks (1% Low-risk operators, 3% Standard-risk operators, 9% High-risk operators AND 9% annual quantity), (2) NGO or journalist alerts (Article 31), and (3) immediate border alerts (Article 17; EU Single Window customs interconnection scheduled 30 June 2028 under Art. 28(1)). German inspectors (BLE) give operators just 2 weeks to upload files to their portal; at borders, customs can freeze cargo for 3 working days (72h for perishables).',
          'If an Article 31 alert claims trucks on the CAR–Douala road mixed in Cameroonian logs, sending a 450 MB archive of general maps fails. Three focused proofs clear the hold: (a) CAR waybill plus CEMAC transit stamps (Order 00135), (b) continuous container seal log, and (c) sawmill yield math (120 m³ logs → 48.5 m³ sawnwood at 40.4%).'
        ],
        table: {
          captionFr: 'Réponse audit : dossier ciblé vs envoi en vrac de 450 Mo',
          captionEn: 'Audit Response: Targeted 3-Proof Kit vs. 450 MB File Dump',
          headersFr: ['Approche', 'Taille & structure', 'Décision de l’inspecteur UE'],
          headersEn: ['Response Approach', 'Size & Structure', 'EU Inspector Outcome'],
          rowsFr: [
            ['Envoi en vrac non indexé', '450 Mo de cartes et permis généraux en vrac', 'Prolongation du blocage : ne prouve rien sur ce lot précis'],
            ['Invoquer le « Faible Risque »', 'Lettre citant l’art. 13 pour la RCA', 'Rejet immédiat : une alerte Art. 31 annule l’art. 13(2)'],
            ['Kit ciblé en 3 preuves', '< 6 Mo : lettre voiture + visas CEMAC + scellés/rendement', 'Mainlevée accordée : risque ramené à négligeable (Art. 11)']
          ],
          rowsEn: [
            ['Unindexed file dump', '450 MB ZIP of general concession maps', 'Hold extended: does not tie this specific batch to seals or yield'],
            ['Claim "Low-Risk" waiver', 'Letter citing CAR Art. 13 Low-Risk status', 'Rejected: an Art. 31 concern immediately voids Art. 13(2)'],
            ['Targeted 3-Proof Kit', '< 6 MB: waybill + CEMAC stamps + seal & yield log', 'Hold cleared: residual risk reduced to negligible (Art. 11)']
          ]
        },
        quickCheck: {
          personaFr: 'Directeur export à Douala',
          personaEn: 'Douala Export Manager',
          questionFr: 'Une ONG dépose une alerte Art. 31 sur votre lot de Sapelli venant de RCA (pays Faible Risque). Quelle conséquence immédiate s’applique ?',
          questionEn: 'An NGO files an Article 31 substantiated concern against your CAR Sapelli batch (a Low-Risk country). What changes immediately?',
          options: [
            {
              id: 'skip_art10',
              labelFr: 'Rien : la RCA reste Faible Risque, les art. 10 et 11 restent dispensés.',
              labelEn: 'Nothing: CAR stays Low Risk, so Articles 10 and 11 remain waived.',
              isCorrect: false
            },
            {
              id: 'collapse_art13',
              labelFr: 'La dispense Art. 13 saute : il faut mener une évaluation Art. 10 et fournir des preuves ciblées Art. 11.',
              labelEn: 'The Art. 13 waiver collapses: full Art. 10 risk scoring and targeted Art. 11 proof become mandatory.',
              isCorrect: true
            },
            {
              id: 'dump_450',
              labelFr: 'Envoyer toute la base SIG de 450 Mo pour montrer la bonne foi.',
              labelEn: 'Send the entire 450 MB GIS archive to show good faith.',
              isCorrect: false
            }
          ],
          explanationFr: 'Sous l’art. 13(2), toute préoccupation étayée (art. 31) annule la diligence simplifiée. Répondez par 3 pièces ciblées reliant ce lot exact aux scellés et au rendement.',
          explanationEn: 'Under Article 13(2), a substantiated concern voids Low-Risk simplification immediately. Answer with 3 targeted proofs tying that exact batch to seals and yield.'
        },
        voice: {
          roleFr: 'Représentant d’une Autorité Compétente UE',
          roleEn: 'EU Competent Authority Representative',
          quoteFr:
            'Les entreprises regrettent l’absence de check-list fixe universelle. Mais chaque situation de terrain est trop spécifique : c’est à l’opérateur de démontrer comment sa diligence répond précisément aux risques identifiés.',
          quoteEn:
            'Companies worry they don’t have one fixed checklist. The problem is situations are too specific—it is up to the operator to demonstrate how their due diligence addresses the specific risks.',
          takeawayFr: 'Associez chaque drapeau rouge Art. 10(2) à 1 preuve Art. 11 ciblée, et conservez tout 5 ans (Art. 12(5)).',
          takeawayEn: 'Pair every Art. 10(2) flag with 1 targeted Art. 11 proof, and retain all dossiers for 5 years (Art. 12(5)).',
          sourceRef: 'Anonymized Practitioner Compendium, Excerpt 3.2'
        },
        explorable: {
          titleFr: 'Simulateur d’alerte Art. 31 : Comment réagir sous gel douanier de 3 jours ?',
          titleEn: 'Art. 31 Border Hold Simulator: How to Respond Within 3 Working Days',
          promptFr: 'Une ONG signale un soupçon de mélange sur le corridor RCA → Douala. Quelle réponse envoyez-vous ?',
          promptEn: 'An NGO flags suspected log mixing on the CAR → Douala road. Which response clears the hold?',
          states: [
            {
              id: 'file_dump',
              labelFr: 'Envoyer un ZIP de 450 Mo avec tous les PDFs de la concession',
              labelEn: 'Email a 450 MB ZIP Dump of Every Concession Document',
              outcomeTone: 'danger',
              headlineFr: 'ÉCHEC — Pénalité « envoi en vrac » et prolongation du blocage',
              headlineEn: 'FAILED — File-Dump Penalty & Extended Border Hold',
              explanationFr: 'Les autorités refusent les dossiers non indexés : sans preuve directe liant ce lot précis aux scellés et au rendement, le conteneur reste bloqué.',
              explanationEn: 'Authorities reject unindexed dumps: without targeted proof tying this exact batch to seals and yield, the hold is extended.'
            },
            {
              id: 'low_risk_excuse',
              labelFr: 'Répondre que la RCA est « Faible Risque » (Art. 13)',
              labelEn: 'Reply That CAR Is “Low Risk” Under Article 13',
              outcomeTone: 'danger',
              headlineFr: 'REJETÉ — L’alerte Art. 31 annule immédiatement la simplification !',
              headlineEn: 'REJECTED — An Art. 31 Concern Voids Art. 13 Immediately!',
              explanationFr: 'Dès qu’une préoccupation étayée existe (art. 13(2)), l’opérateur doit exécuter une évaluation Art. 10 et une atténuation Art. 11 complètes.',
              explanationEn: 'Once a substantiated concern arrives (Art. 13(2)), simplified due diligence collapses and full Arts. 10–11 apply.'
            },
            {
              id: 'targeted_3_proofs',
              labelFr: 'Envoyer 3 pièces indexées (< 6 Mo) : Lettre voiture + Visas CEMAC + Scellés/Rendement',
              labelEn: 'Send 3 Indexed Proofs (< 6 MB): Waybill + CEMAC Stamps + Seal/Yield Log',
              outcomeTone: 'success',
              headlineFr: 'MAINLEVÉE ACCORDÉE — Risque ramené à négligeable (Art. 11)',
              headlineEn: 'HOLD CLEARED — Risk Mitigated to Negligible (Art. 11)',
              explanationFr: 'Trois pièces directement liées au risque de transit prouvent l’absence de mélange sur le corridor camerounais en quelques heures.',
              explanationEn: 'Three targeted transit proofs directly rebut the mixing allegation and clear the consignment within hours.'
            }
          ]
        },
        deepDive: {
          titleFr: 'Les 14 critères légaux de l’article 10(2) regroupés en 5 blocs opérationnels',
          titleEn: 'The 14 Statutory Criteria of Article 10(2) Grouped into 5 Operational Clusters',
          paragraphsFr: [
            'Pour éviter d’échouer comme 17 des 20 entreprises de la filière bois lors des audits à blanc NVWA, structurez votre grille Art. 10(2) autour de 5 blocs documentés (révisés au moins une fois par an) :',
            '1. Risque pays & forêts (a–c) : niveau de risque UE, prévalence de déforestation/dégradation dans la région de récolte. 2. Droits & gouvernance (d–f) : consultation CLIP des peuples autochtones, corruption (CPI <= 30), fiabilité des documents officiels. 3. Complexité chaîne (g–j) : nombre d’intermédiaires, risques de mélange en scierie ou en transit (corridor Cameroun). 4. Signaux externes (k–l) : alertes Art. 31 ONG, sanctions ou fraudes antérieures. 5. Vérification croisée (m–n) : cohérence entre permis, volume déclaré, rendement et GeoJSON.'
          ],
          paragraphsEn: [
            'To avoid failing like 17 of 20 timber firms in NVWA dry runs, organize your Art. 10(2) matrix into 5 documented clusters (reviewed at least annually):',
            '1. Country & Forest Risk (a–c): EU risk tier, local deforestation/degradation prevalence. 2. Rights & Governance (d–f): Indigenous FPIC compliance, corruption risk (CPI <= 30), document forgery risk. 3. Supply-Chain Complexity (g–j): Intermediary tiers, mill mixing or transit substitution (Cameroon corridor). 4. External Signals (k–l): Art. 31 NGO concerns, prior sanctions or violations. 5. Cross-Verification (m–n): Consistency across permits, declared weight/volume, conversion yield, and plot GeoJSON.'
          ]
        }
      }
    ],
    takeawaysFr: [
      'Seulement 4/20 entreprises de la filière bois étaient conformes lors des audits à blanc NVWA — la rigueur Art. 10–11 fait la différence.',
      'Trois pièces indexées ciblées valent mieux que 450 Mo de fichiers en vrac lors d’un gel de 3 jours ouvrés.',
      'Dans l’Atelier pratique, débloquez une alerte Art. 31 sans tomber dans le piège de l’envoi en vrac.'
    ],
    takeawaysEn: [
      'Only 4 of 20 timber operators passed NVWA dry runs—rigorous Art. 10–11 mitigation is the #1 differentiator.',
      'Three targeted, indexed proofs clear a 3-working-day hold faster than 450 MB of generic scans.',
      'In the Interactive Lab, resolve an Art. 31 NGO alert without triggering the file-dump penalty.'
    ],
    references: [
      'European Parliament and Council (2023). Regulation (EU) 2023/1115 (Arts. 2(26), 10, 11, 12(5), 13, 16, 17, 23, 25, 29, 31) & Impl. Reg. (EU) 2025/1093.',
      'European Commission (2025). Guidance Document C/2025/3588 & EUDR FAQs (5.1, 9.11).',
      'ATIBT & CIB Roundtable (2026). Dutch Competent Authority (NVWA) 20-company dry-run audit results.',
      'BLE LiveEO Summit & Member State Regulator Consultations (Germany BLE 2-week Service Portal, France, Belgium).'
    ]
  },

  8: {
    moduleId: 8,
    subtitleFr:
      'Transformer permis papier, GeoJSON et lettres de voiture en un dossier acheteur (Data Pack) standardisé en 5 dossiers (< 8 Mo) vérifiable en 5 minutes',
    subtitleEn:
      'Turning paper permits, GeoJSON, and waybills into a standardized 5-folder Buyer-Ready Data Pack (< 8 MB) auditable in 5 minutes',
    executiveSummaryFr:
      'Les entretiens avec de grands importateurs européens montrent que les cargaisons bloquent rarement par absence de lois forestières, mais à cause de formats hétérogènes, de photos floues à l’envers et de zips de 500 Mo. Ce module présente les 8 champs obligatoires Annexe II, l’architecture en 5 dossiers + double fiche de garde (.pdf + .json), la règle < 2 Mo par scan pour connexions 3G, et un modèle d’e-mail de transmission bilingue FR/EN.',
    executiveSummaryEn:
      'Interviews with major EU timber wholesalers show that shipments rarely stall for lack of forest laws. They stall because of messy formats, upside-down phone photos, and 500 MB file dumps. Learn how to pack all 8 Annex II fields into a clean 5-folder ZIP under 8 MB that an EU buyer can verify in 5 minutes.',
    storyBridgeFr:
      'Chapitre 8 : Vous avez rassemblé les preuves spatiales, de ségrégation, de légalité et d’atténuation. Apprenons à les emballer dans le format propre qui fait passer votre dossier en priorité chez les acheteurs européens.',
    storyBridgeEn:
      'Our 22-ton Sapelli batch has clean maps, mill segregation logs, 8 legal proofs, and an audit-ready transit kit. Now let’s package everything into a 5-folder Data Pack under 8 MB that clears buyer compliance in 5 minutes.',
    learningGoalsFr: [
      'Éliminer les 4 causes de rejet rapportées par les importateurs UE',
      'Rassembler les 8 champs obligatoires Annexe II (nom latin, netWeight kg hors palettes, dates de récolte)',
      'Appliquer la structure standardisée en 5 dossiers, noms sans espaces et PDFs < 2 Mo sur 3G',
      'Protéger la confidentialité commerciale (geoLocationConfidential = TRUE) et archiver les écarts de volume 5 ans (FAQ 5.8)'
    ],
    learningGoalsEn: [
      'Fix the 4 common file defects reported by European timber wholesalers',
      'Complete all 8 Annex II fields (Latin species, net weight excluding pallets, and harvest dates)',
      'Assemble the 5-folder ZIP structure with clean filenames and < 2 MB scans for 3G uploads',
      'Protect plot privacy (geoLocationConfidential = TRUE) and log any moisture weight variance for 5 years'
    ],
    chapters: [
      {
        id: 'm8-ch1',
        shortTitleFr: 'Dossier en 5 sous-dossiers',
        shortTitleEn: '5-Folder Data Pack',
        visualId: 'm8_visual_folders',
        titleFr: 'Pourquoi des fichiers désorganisés bloquent du bois parfaitement légal',
        titleEn: 'Why Disorganized Files—Not Missing Laws—Stall Compliant Timber',
        legalCitation: 'World Bank Market Assessment (Anonymized EU Wholesalers); Art. 9 & Annex II; FAQ 7.22',
        paragraphsFr: [
          'Les grands grossistes européens confirment que les permis existent presque toujours sur papier en scierie, mais le manque de standardisation oblige leurs équipes à décoder manuellement des centaines de pièces éparses.',
          'En remplaçant les pièces jointes en vrac par une archive unique EUDR_DataPack_<ISO>_<BatchID>_<YYYYMMDD>.zip avec double fiche de garde (00_Batch_Cover_Sheet.pdf pour l’auditeur humain + .json pour l’ERP acheteur), vous réduisez un dossier chaotique de 500 Mo à moins de 8 Mo vérifiable en 5 minutes.'
        ],
        paragraphsEn: [
          'Major European timber wholesalers confirm that forest permits almost always exist on paper at the sawmill. Shipments stall because suppliers email scattered scans, handwritten sheets, and upside-down phone photos with generic names like scan01.pdf.',
          'When compliance teams must spend hours renaming and decoding loose attachments, slow dossiers go to the back of the queue. Replacing loose emails with one standardized archive—EUDR_DataPack_<ISO>_<BatchID>_<YYYYMMDD>.zip—turns a chaotic 500 MB dump into a sub-8 MB pack your buyer can verify in 5 minutes.',
          'Every Data Pack follows the exact same 5-folder layout plus a dual Batch Cover Sheet (00_Batch_Cover_Sheet.pdf for human review and .json for automated import): Folder 01 holds your 6-decimal GeoJSON (< 25 MB); Folder 02 holds indexed 8-pillar legality PDFs; Folder 03 holds mill conversion and transit seals; Folder 04 holds any Article 10/11 risk proof; and Folder 05 holds CITES or FSC/PEFC certificates.'
        ],
        callout: {
          variant: 'sky',
          titleFr: 'La règle des 5 minutes chez l’acheteur',
          titleEn: 'The 5-Minute Buyer Rule',
          bodyFr: 'Un acheteur européen reçoit des dizaines de lots par semaine. Un ZIP < 8 Mo avec double fiche de garde (.pdf + .json) et noms sans espaces passe en priorité.',
          bodyEn: 'EU buyers review dozens of timber batches every week. A < 8 MB ZIP with a dual Cover Sheet (.pdf + .json) and space-free filenames moves straight to the front of the queue.'
        },
        voice: {
          roleFr: 'Représentant d’un grossiste européen en bois',
          roleEn: 'European Timber Wholesaler Representative',
          quoteFr:
            'Les fournisseurs envoient leurs informations dans des formats très disparates — scans, formulaires manuscrits, tableurs, fichiers SIG. Ce manque de standardisation crée une charge énorme pour les importateurs.',
          quoteEn:
            'Suppliers provide information in different formats—scanned documents, handwritten forms, spreadsheets, GIS files. This lack of standardization creates significant burdens for importers.',
          takeawayFr: 'Standardiser en 5 dossiers indexés sans espaces vous démarque immédiatement auprès des acheteurs UE.',
          takeawayEn: 'A clean 5-folder indexed pack with space-free filenames immediately sets your mill apart.',
          sourceRef: 'World Bank Market Assessment / Excerpt 8.2'
        }
      },
      {
        id: 'm8-ch2',
        shortTitleFr: 'Cas RCA → Anvers',
        shortTitleEn: 'CAR → Antwerp Fix',
        titleFr: 'Réparer un dossier RCA → Anvers en 48 h & Modèle de transmission FR/EN',
        titleEn: 'Fixing a Broken CAR-to-Antwerp Pack in 48h & Bilingual Transmittal Email',
        legalCitation: 'EUDR FAQ 3.6, 5.8; Operator API v1.2; Art. 5(3), 9, 10(4), 11(3)',
        paragraphsFr: [
          'Attention à deux détails souvent oubliés après l’envoi : (1) la case « geoLocationConfidential = TRUE » sur votre fiche de garde instruit l’acheteur UE de masquer vos parcelles aux concurrents en aval (FAQ 3.6) ; (2) sous la FAQ 5.8, si la masse finale livrée diffère de la masse déclarée (séchage au séchoir, rabotage, casse), vous devez documenter et archiver cette explication d’écart pendant 5 ans.'
        ],
        paragraphsEn: [
          'Keep every scanned PDF under 2 MB so it uploads cleanly over a 3G mill connection, and strip all spaces and accents from filenames (use underscores instead). Use only net timber weight in kg (netWeight)—always subtract wooden pallets and steel strapping.',
          'Watch two post-dispatch rules before closing your folder: (1) mark "geoLocationConfidential = TRUE" on your Cover Sheet so the EU buyer hides your exact concession plots from downstream competitors, and (2) if final delivered mass shifts due to kiln drying or trimming, save a signed variance note in your 5-year archive.'
        ],
        quickCheck: {
          personaFr: 'Assistante export en scierie',
          personaEn: 'Sawmill Export Coordinator',
          questionFr: 'Votre conteneur pèse 24 100 kg brut, dont 1 700 kg de palettes et sangles. Quel poids (netWeight) déclarez-vous sur la fiche de garde Annexe II ?',
          questionEn: 'Your container weighs 24,100 kg gross, including 1,700 kg of wooden pallets and straps. Which netWeight do you enter on the Annex II Cover Sheet?',
          options: [
            {
              id: 'gross_24100',
              labelFr: '24 100 kg (poids brut du connaissement)',
              labelEn: '24,100 kg (full Bill of Lading gross weight)',
              isCorrect: false
            },
            {
              id: 'net_22400',
              labelFr: '22 400 kg (poids net du bois hors palettes et sangles)',
              labelEn: '22,400 kg (net timber mass excluding pallets and straps)',
              isCorrect: true
            },
            {
              id: 'round_25000',
              labelFr: '25 000 kg par marge de sécurité',
              labelEn: '25,000 kg as a safety buffer',
              isCorrect: false
            }
          ],
          explanationFr: 'TRACES-NT exige le poids net réel du bois (netWeight) hors emballage. En cas de perte d’humidité au séchoir, conservez une note explicative pendant 5 ans (FAQ 5.8).',
          explanationEn: 'TRACES-NT requires net timber mass (netWeight) excluding packaging. If kiln drying reduces weight slightly, keep a signed variance note for 5 years (FAQ 5.8).'
        },
        table: {
          captionFr: 'Cas vécu : 5 défauts corrigés avant clôture navire (500 Mo → < 8 Mo)',
          captionEn: 'Worked Case: 5 Defects Repaired Before Cutoff (500 MB → < 8 MB)',
          headersFr: ['Défaut du brouillon', 'Correction exacte dans le dossier acheteur'],
          headersEn: ['Draft Submission Defect', 'Exact Fix in Buyer-Ready Data Pack'],
          rowsFr: [
            ['1. IMG_4921.jpg (photo à l’envers)', 'Redresser, compresser en PDF (< 2 Mo) → CAR_2026_01_Waybill_Segregation.pdf (Dossier 03).'],
            ['2. Concession_500MB.zip', 'Extraire uniquement les parcelles récoltées → CAR_2026_01_CF_plots.geojson (1,42 Mo, Dossier 01).'],
            ['3. Poids brut 24 100 kg (avec palettes)', 'Soustraire 1 700 kg de palettes → 22 400 kg netWeight + 28,0 MTQ (Fiche 00).'],
            ['4. Essence « Sapelli » seule', 'Ajouter le nom latin complet : Entandrophragma cylindricum.'],
            ['5. scan01.pdf non indexé + transit absent', 'Renommer CAR_2026_01_Pillar03_HarvestPermit.pdf (Dossier 02) + scellés Douala (Dossier 03).']
          ],
          rowsEn: [
            ['1. IMG_4921.jpg (upside-down scan)', 'Rotate upright, compress PDF (< 2 MB) → CAR_2026_01_Waybill_Segregation.pdf (Folder 03).'],
            ['2. Concession_500MB.zip', 'Extract actual harvest plots only → CAR_2026_01_CF_plots.geojson (1.42 MB, Folder 01).'],
            ['3. Gross weight 24,100 kg (incl. pallets)', 'Subtract 1,700 kg pallets → 22,400 kg netWeight + 28.0 MTQ (Cover Sheet 00).'],
            ['4. Species listed only as "Sapelli"', 'Add full scientific name: Entandrophragma cylindricum.'],
            ['5. Unindexed scan01.pdf + no transit log', 'Rename CAR_2026_01_Pillar03_HarvestPermit.pdf (Folder 02) + Douala seals (Folder 03).']
          ]
        },
        explorable: {
          titleFr: 'Contrôleur du dossier acheteur : Ce fichier bloque-t-il l’acheteur ?',
          titleEn: 'Data Pack Inspector: Will This File Stall Your EU Buyer?',
          promptFr: 'Testez 3 erreurs fréquentes de préparation de fichiers avant l’envoi du ZIP :',
          promptEn: 'Test 3 common file-packaging mistakes before zipping your buyer dossier:',
          states: [
            {
              id: 'gross_weight',
              labelFr: 'Déclarer 24 100 kg brut (palettes et sangles incluses)',
              labelEn: 'Declare 24,100 kg Gross Weight (Including Pallets & Straps)',
              outcomeTone: 'danger',
              headlineFr: 'ERREUR DE MASSE — TRACES-NT exige netWeight hors emballage',
              headlineEn: 'WEIGHT ERROR — TRACES-NT Requires Net Mass Excluding Packaging',
              explanationFr: 'Soustrayez toujours la tare des palettes/cerclages et archivez toute variation liée au séchage (FAQ 5.8).',
              explanationEn: 'Always deduct pallet and strapping tare weight, and archive any kiln-drying moisture variance note (FAQ 5.8).'
            },
            {
              id: 'oversized_scan',
              labelFr: 'Joindre un scan photo 14 Mo nommé « permis été n°1.jpg »',
              labelEn: 'Attach a 14 MB Photo Named “permis été n°1.jpg”',
              outcomeTone: 'warning',
              headlineFr: 'ALERTE PORTAIL — Dépasse 2 Mo et contient accents/espaces',
              headlineEn: 'PORTAL WARNING — Exceeds 2 MB & Contains Spaces/Accents',
              explanationFr: 'Convertissez en PDF compressé <= 2 Mo et renommez en ASCII propre : CAR_2026_01_Pillar03_HarvestPermit.pdf.',
              explanationEn: 'Compress into a <= 2 MB PDF and sanitize to clean ASCII: CAR_2026_01_Pillar03_HarvestPermit.pdf.'
            },
            {
              id: 'clean_zip',
              labelFr: 'ZIP < 8 Mo · 5 dossiers · Double fiche 00 (.pdf + .json) · Confidentialité TRUE',
              labelEn: 'ZIP < 8 MB · 5 Folders · Dual Cover Sheet (.pdf + .json) · Privacy TRUE',
              outcomeTone: 'success',
              headlineFr: 'PRÊT ACHETEUR UE — Ingestion directe sans aller-retour',
              headlineEn: 'BUYER-READY — Zero-Friction Ingestion by EU Importer',
              explanationFr: 'L’importateur importe directement le GeoJSON (< 25 Mo), active geoLocationConfidential = TRUE et vous renvoie le N° de Référence.',
              explanationEn: 'The EU importer uploads your GeoJSON (< 25 MB), flags geoLocationConfidential = TRUE, and returns the DDS Reference Number.'
            }
          ]
        },
        deepDive: {
          titleFr: 'E-mail bilingue prêt à envoyer (FR/EN) + Demande geoLocationConfidential',
          titleEn: 'Ready-to-Send Bilingual (FR/EN) Buyer Transmittal & Privacy Request',
          paragraphsFr: [
            'FR — « Veuillez trouver ci-joint notre dossier EUDR standardisé (.zip) pour le lot [BatchID] ([PoidsNet] kg / [Volume] m³), comprenant la fiche Annexe II, le GeoJSON WGS84 à 6 décimales (< 25 Mo), les preuves indexées des 8 piliers Art. 2(40) et les registres de rendement/transit. Conformément à la FAQ EUDR 3.6, nous vous prions d’activer geoLocationConfidential = TRUE dans TRACES-NT et de nous communiquer le N° de référence DDS pour notre archivage de 5 ans. »',
            'EN — "Please find attached our standardized EUDR Data Pack (.zip) for Batch [BatchID] ([NetWeight] kg / [Volume] m³), with Annex II Cover Sheet, validated 6-decimal WGS84 GeoJSON (< 25 MB), indexed Art. 2(40) legality files, and volumetric/transit logs. Per EUDR FAQ 3.6, please set geoLocationConfidential = TRUE in TRACES-NT and share the DDS Reference Number for our 5-year archive."'
          ],
          paragraphsEn: [
            'EN — "Please find attached our standardized EUDR Data Pack (.zip) for Batch [BatchID] ([NetWeight] kg / [Volume] m³), with Annex II Cover Sheet, validated 6-decimal WGS84 GeoJSON (< 25 MB), indexed Art. 2(40) legality files, and volumetric/transit logs. Per EUDR FAQ 3.6, please set geoLocationConfidential = TRUE in TRACES-NT and share the DDS Reference Number for our 5-year archive."',
            'FR — « Veuillez trouver ci-joint notre dossier EUDR standardisé (.zip) pour le lot [BatchID] ([PoidsNet] kg / [Volume] m³), comprenant la fiche Annexe II, le GeoJSON WGS84 à 6 décimales (< 25 Mo), les preuves indexées des 8 piliers Art. 2(40) et les registres de rendement/transit. Conformément à la FAQ EUDR 3.6, nous vous prions d’activer geoLocationConfidential = TRUE dans TRACES-NT et de nous communiquer le N° de référence DDS pour notre archivage de 5 ans. »'
          ]
        }
      }
    ],
    takeawaysFr: [
      '5 dossiers + double fiche de garde (.pdf + .json) + noms de fichiers sans espaces ni accents.',
      'Excluez toujours les palettes du netWeight (kg) et gardez chaque scan PDF sous 2 Mo.',
      'Dans l’Atelier pratique, corrigez les défauts et générez votre archive .ZIP hors ligne.'
    ],
    takeawaysEn: [
      '5 indexed folders + dual Cover Sheet (.pdf + .json) + space-free sanitized filenames.',
      'Always exclude pallets from netWeight (kg) and target < 2 MB per scanned PDF.',
      'In the Interactive Lab, fix all 5 defects and generate your offline .ZIP Data Pack.'
    ],
    references: [
      'European Union (2023). Regulation (EU) 2023/1115 (Arts. 2(24), 5(3), 9, 10(4), 11(3), 13(1), Annex II).',
      'European Commission (2025/2026). EUDR FAQs (3.4, 3.6, 5.8, 7.22); Operator API Reference v1.2; GeoJSON Spec; User Guide.',
      'World Bank Market & Regulator Assessment (2025–2026). Anonymized European Timber Trade Consultations (Excerpts 8.1–8.3).',
      'FAO & TRAFFIC (2023). Conversion Factor Coherence & Central African Transit Controls.'
    ]
  }
};
