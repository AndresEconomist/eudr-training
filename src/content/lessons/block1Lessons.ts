import type { ModuleLesson } from './lessonTypes';

export const BLOCK_1_LESSONS: Record<number, ModuleLesson> = {
  1: {
    moduleId: 1,
    subtitleFr:
      'Guide opérationnel complet : éligibilité Annexe I, échéances 2026, interdiction CEMAC 2028, CITES et niveaux de risque pays',
    subtitleEn:
      'Plain-language operational guide: Annex I eligibility, 2026 deadlines, CEMAC 2028 log ban, CITES screening, and country risk tiers',
    executiveSummaryFr:
      'Les importations européennes de bois en provenance des six pays du Bassin du Congo ont atteint 772,6 millions USD en 2023. Ce module explique pourquoi les PME bois n’ont aucun délai de grâce au-delà du {{deadline_eutr}} pour les bois couverts par le RBUE, comment fonctionnent les 3 piliers cumulatifs de l’article 3 et les 8 domaines de légalité (art. 2(40)), et comment éviter le « piège du faible risque ».',
    executiveSummaryEn:
      'European Union wood imports from the six Congo Basin countries reached US$772.6 million in 2023. For timber already covered by the former EU Timber Regulation (EUTR), micro and small exporters receive zero grace period beyond {{deadline_eutr}}. This module shows how the three cumulative Article 3 locks, eight national legality checks, and CITES species rules govern your shipment.',
    storyBridgeFr:
      'Chapitre 1 : Avant d’ouvrir un formulaire ou une carte GPS, comprenons pourquoi le marché européen impose le RDUE aujourd’hui et ce que cela change concrètement pour votre entreprise dans le Bassin du Congo.',
    storyBridgeEn:
      'Hero Shipment — Stop 1 (Before Harvest): Follow a 22-ton Sapelli sawnwood batch from a Congo Basin cutting block to Antwerp customs. Before touching any map or form, check if your wood, origin country, and harvest date pass the EUDR entry gate.',
    learningGoalsFr: [
      'Comprendre l’exposition économique du Bassin du Congo (772,6 M USD) et la règle sans délai de grâce PME ({{deadline_eutr}})',
      'Maîtriser les 3 piliers cumulatifs (art. 3) et distinguer déforestation, dégradation forestière et légalité',
      'Couvrir les 8 domaines légaux (art. 2(40)), le champ Annexe I (vs SH 49 / recyclé) et les permis CITES',
      'Appliquer la feuille de route en 5 étapes et éviter le piège du Faible Risque (RCA, Gabon, Congo)'
    ],
    learningGoalsEn: [
      'Screen any wood product for Annex I scope, CITES Appendix II permits, and the binding {{deadline_eutr}} cutoff',
      'Distinguish deforestation, forest degradation, and national legality under the 3 cumulative Article 3 locks',
      'Map all 8 Article 2(40) national legality areas to concrete Congo Basin mill and forest records',
      'Apply the 5-step readiness roadmap while avoiding the Low-Risk Trap (CAR, Gabon, Republic of Congo)'
    ],
    chapters: [
      {
        id: 'm1-ch1',
        shortTitleFr: 'Urgence 2026',
        shortTitleEn: '2026 Urgency',
        titleFr: 'Pourquoi les PME du Bassin du Congo ne peuvent pas attendre 2027',
        titleEn: 'Why Congo Basin Timber SMEs Cannot Wait Until 2027',
        visualId: 'm1_timeline_locks',
        legalCitation: 'Reg. (EU) 2025/2650 Art. 38(3); CEMAC Decision 06/24; EU_Wood_Imports.csv (2023); Sikora et al. (2026)',
        paragraphsFr: [
          'Pour les scieries et exportateurs du Cameroun, de la RCA, du Congo, du Gabon, de la RDC et de la Guinée équatoriale, le RDUE est déjà un filtre commercial immédiat. En 2023, l’Europe a importé pour 772,6 millions USD de bois de la région. Si le Cameroun (306,7 M USD) et le Gabon (268,0 M USD) concentrent près des trois quarts du volume, la vulnérabilité est maximale en RCA : 19,8 M USD seulement, mais 63,55 % de toutes les exportations centrafricaines vers l’UE.',
          'Attention à la rumeur du report à mi-2027 : si vous exportez des grumes, sciages, placages ou contreplaqués déjà couverts par l’ancien régime européen (RBUE), vous n’avez AUCUN délai de grâce PME — la date limite ferme est le {{deadline_eutr}}. Parallèlement, la CEMAC interdit l’exportation de grumes brutes dès le {{cemac_ban}}, poussant les scieries vers les sciages et placages.'
        ],
        paragraphsEn: [
          'For timber SMEs in Cameroon, CAR, Republic of Congo, Gabon, DRC, and Equatorial Guinea, EUDR is already a live market gate. EU wood imports from our six countries reached US$772.6 million in 2023. In CAR alone, timber accounts for 63.55% of all goods exported to Europe.',
          'Do not rely on the mid-2027 delay rumor. Logs, sawnwood, veneer, plywood, and wooden furniture (HS 9403) were already covered by the former EUTR, so micro and small exporters get NO extra grace period past {{deadline_eutr}}. Meanwhile, CEMAC Decision 06/24 bans raw round-log exports by {{cemac_ban}}, pushing mills toward sawnwood and veneer.'
        ],
        callout: {
          variant: 'amber',
          titleFr: 'Règle ferme : Aucun report PME 2027 pour le bois ex-RBUE',
          titleEn: 'Hard Deadline: Zero 2027 SME Grace Period for Timber',
          bodyFr: 'Les grumes, sciages, placages, contreplaqués et meubles 9403 sont soumis au RDUE dès le {{deadline_eutr}}, quelle que soit la taille de votre entreprise.',
          bodyEn: 'Logs, sawnwood, veneer, plywood, and furniture (HS 9403) face the {{deadline_eutr}} deadline regardless of mill headcount. Only newly added products like HS 4402 charcoal and CN 9401 seats have a micro/small deferral to {{deadline_non_eutr}}.'
        },
        chart: {
          titleFr: 'Importations UE de bois par pays du Bassin du Congo (2023, millions USD)',
          titleEn: '2023 EU Wood Imports Across the Six Congo Basin Countries (US$ Millions)',
          sourceRef: 'EU_Wood_Imports.csv (2023 WITS/EU Mirror Data); Sikora et al. (2026)',
          bars: [
            { labelFr: 'Cameroun (Risque Standard)', labelEn: 'Cameroon (Standard Risk)', valueDisplay: 'US$306.7M', percentWidth: 100, tone: 'forest', noteFr: '39,7 % du total régional', noteEn: '39.7% of regional total' },
            { labelFr: 'Gabon (Faible Risque)', labelEn: 'Gabon (Low Risk)', valueDisplay: 'US$268.0M', percentWidth: 87, tone: 'emerald', noteFr: 'Interdiction grumes active', noteEn: 'Log ban active' },
            { labelFr: 'Rép. du Congo (Faible Risque)', labelEn: 'Republic of Congo (Low Risk)', valueDisplay: 'US$144.2M', percentWidth: 47, tone: 'emerald', noteFr: '3,3 M ha PAFC', noteEn: '3.3M ha PAFC' },
            { labelFr: 'RDC (Risque Standard)', labelEn: 'DR Congo (Standard Risk)', valueDisplay: 'US$29.3M', percentWidth: 10, tone: 'slate' },
            { labelFr: 'RCA (Faible Risque)', labelEn: 'CAR (Low Risk)', valueDisplay: 'US$19.8M', percentWidth: 7, tone: 'amber', noteFr: '63,55 % des exports UE de la RCA !', noteEn: '63.55% of CAR EU exports!' },
            { labelFr: 'Guinée équatoriale (Risque Standard)', labelEn: 'Equatorial Guinea (Standard Risk)', valueDisplay: 'US$4.5M', percentWidth: 4, tone: 'slate' }
          ]
        },
        voice: {
          roleFr: 'Représentant de producteurs de bois tropicaux',
          roleEn: 'Tropical Timber Producer Representative',
          quoteFr:
            'Le bois aujourd’hui n’est plus une matière première neutre comme il y a quelques décennies ; c’est un produit réglementé. Un lot de bois sans documentation n’a plus du tout la même valeur qu’un lot accompagné de preuves de récolte légale. Ce sont désormais deux produits complètement différents sur le marché.',
          quoteEn:
            'Wood today is no longer a neutral commodity as it was a few decades ago; it is a regulated product. A parcel without documents and a parcel with a full dossier are two completely different products on the market.',
          takeawayFr: 'Sans dossier de traçabilité, votre bois perd sa valeur commerciale en Europe.',
          takeawayEn: 'Without a complete compliance dossier, timber loses European market access and value.',
          sourceRef: 'World Bank / EUDR CIB Compendium (2026)'
        }
      },
      {
        id: 'm1-ch2',
        shortTitleFr: 'Les 3 Verrous',
        shortTitleEn: 'The 3 Locks',
        visualId: 'm1_forest_vs_degradation',
        titleFr: 'Les 3 verrous cumulatifs (Art. 3) et la limite entre déforestation et dégradation',
        titleEn: 'The 3 Cumulative Locks (Art. 3) & Deforestation vs. Wood Degradation',
        legalCitation: 'Regulation (EU) 2023/1115 Art. 2(3), 2(4), 2(7), 3 & FAQ 4.7',
        paragraphsFr: [
          'Imaginez l’accès au marché européen comme une porte munie de trois serrures qui doivent s’ouvrir ENSEMBLE : (1) Zéro déforestation et zéro dégradation forestière après le {{cutoff}} (art. 3(a)) ; (2) Production légale dans le pays de récolte (art. 3(b)) ; (3) Couverture par une Déclaration de Diligence Raisonnée électronique dans TRACES-NT (art. 3(c)).',
          'Le bois subit un test plus strict que le cacao ou le soja : il doit prouver l’absence de déforestation (conversion vers l’agriculture) ET l’absence de dégradation forestière (conversion d’une forêt primaire ou naturellement régénérée en plantation ou autre terre boisée). L’exploitation sélective durable sous plan d’aménagement approuvé reste parfaitement conforme.'
        ],
        paragraphsEn: [
          'Think of EU customs entry as a door with three locks that must open together: (1) zero deforestation AND zero forest degradation since {{cutoff}}; (2) legal production in the harvest country; and (3) an electronic Due Diligence Statement (DDS) filed in TRACES-NT.',
          'Wood faces a stricter test than cocoa or soy. Beyond zero deforestation (clearing forest for farms), timber must show zero forest degradation—meaning no conversion of primary or naturally regenerating forest into plantation forest or other wooded land. Selective logging under an approved management plan remains 100% compliant.'
        ],
        explorable: {
          titleFr: 'Simulateur interactif : Testez les 3 verrous de l’Article 3',
          titleEn: 'Interactive Sandbox: Poke the 3 Article 3 Locks',
          promptFr: 'Cliquez sur un scénario terrain pour voir si la porte du marché européen s’ouvre ou se verrouille :',
          promptEn: 'Toggle a real field scenario to see whether the EU market door opens or slams shut:',
          states: [
            {
              id: 'legal_clearing',
              labelFr: 'Permis légal de défrichement agricole (2022)',
              labelEn: 'Legal National Clearing Permit for Cocoa (2022)',
              outcomeTone: 'danger',
              headlineFr: 'BLOQUÉ — Échec au Verrou 1 (Déforestation post-2020)',
              headlineEn: 'BLOCKED — Fails Lock 1 (Post-2020 Deforestation)',
              explanationFr: 'Même 100 % légal selon la loi nationale, du bois récupéré sur une forêt convertie à l’agriculture après le {{cutoff}} est définitivement interdit en UE. Ne fusionnez jamais légalité et non-déforestation.',
              explanationEn: 'Even 100% legal under national law, salvaged timber from forest converted to agriculture after {{cutoff}} is permanently barred from the EU. Never merge legality and deforestation-free status.'
            },
            {
              id: 'monoculture',
              labelFr: 'Forêt naturelle replantée en monoculture (2023)',
              labelEn: 'Natural Forest Converted to Monoculture Plantation (2023)',
              outcomeTone: 'danger',
              headlineFr: 'BLOQUÉ — Échec au Verrou 1 (Dégradation Art. 2(7))',
              headlineEn: 'BLOCKED — Fails Lock 1 (Forest Degradation Art. 2(7))',
              explanationFr: 'Remplacer une forêt primaire ou naturellement régénérée par une plantation après le {{cutoff}} constitue une dégradation forestière prohibée.',
              explanationEn: 'Converting primary or naturally regenerating forest into plantation forest after {{cutoff}} is prohibited wood degradation.'
            },
            {
              id: 'selective_logging',
              labelFr: 'Coupe sélective UFA + plan régénération + 8 piliers',
              labelEn: 'Selective Logging (AAC) + Regeneration Plan + 8 Pillars',
              outcomeTone: 'success',
              headlineFr: 'AUTORISÉ — Les 3 verrous s’ouvrent (avec GeoJSON + DDR)',
              headlineEn: 'OPEN — All 3 Locks Pass (with GeoJSON + DDS)',
              explanationFr: 'L’exploitation sélective respectant le plan d’aménagement et la régénération naturelle ne crée ni déforestation ni dégradation. Avec des preuves légales et un GeoJSON propre, le bois accède à l’UE.',
              explanationEn: 'Selective logging under an approved management and regeneration plan induces neither deforestation nor degradation. Backed by legality proof and plot GeoJSON, it qualifies for EU entry.'
            }
          ]
        },
        table: {
          headersFr: ['Notion (Article)', 'Définition légale exacte', 'Impact terrain Bassin du Congo'],
          headersEn: ['Term (Article)', 'Exact EUDR Threshold', 'Ground Reality in Congo Basin'],
          rowsFr: [
            ['Forêt (Art. 2(4))', '> 0,5 ha, arbres > 5 m, couvert > 10 % (hors agriculture/urbain)', 'Couvre concessions UFA/CFAD, forêts communautaires et plantations forestières.'],
            ['Déforestation (Art. 2(3))', 'Conversion de forêt en terre agricole après {{cutoff}}', 'Aucune exception même avec permis gouvernemental de défrichement.'],
            ['Dégradation (Art. 2(7))', 'Forêt primaire/naturelle → plantation ou autre terre boisée', 'La coupe sélective durable est permise ; la conversion en monoculture est interdite.'],
            ['Perturbation naturelle (FAQ 4.7)', 'Feu, climat ou maladie non liés à la récolte', 'Reste conforme si l’exploitation elle-même n’induit pas de dégradation.']
          ],
          rowsEn: [
            ['Forest (Art. 2(4))', '> 0.5 ha, trees > 5 m, canopy > 10% (excl. agriculture/urban)', 'Covers concessions (UFA/CFAD), community forests, and forest plantations.'],
            ['Deforestation (Art. 2(3))', 'Conversion of forest to agricultural use after {{cutoff}}', 'No exception even with a legal national clearing permit.'],
            ['Forest Degradation (Art. 2(7))', 'Primary/natural forest → plantation or other wooded land', 'Sustainable selective logging is compliant; monoculture conversion is barred.'],
            ['Natural Disturbance (FAQ 4.7)', 'Wildfire, climate, or disease unrelated to harvesting', 'Remains compliant only if harvesting itself does not induce degradation.']
          ]
        }
      },
      {
        id: 'm1-ch3',
        shortTitleFr: 'Produits & CITES',
        shortTitleEn: 'Scope & CITES',
        titleFr: 'Les 8 domaines de légalité (Art. 2(40)), Annexe I et contrôle CITES',
        titleEn: 'The 8 Article 2(40) Legal Areas, Annex I Scope & CITES Permits',
        legalCitation: 'Art. 2(40), Art. 9(1)(a), Annex I, Reg. 2025/2650 & FAQ 7.29',
        paragraphsFr: [
          'Le RDUE élargit la légalité bien au-delà des simples permis de coupe forestière : l’article 2(40) exige des preuves couvrant 8 domaines dans le pays de récolte (foncier, environnement, règles forestières/régénération, droits des tiers, travail, droits humains, CLIP/FPIC et fiscalité/douanes).',
          'En parallèle, vérifiez deux filtres immédiats sur votre produit : (1) le code SH (tous les bois du chapitre 44 y compris le charbon 4402, le bois profilé 4409, les panneaux 4410–4411, les cadres 4414, la menuiserie 4418, les constructions préfabriquées en bois 9406 10, la pâte/papier 47–48, les sièges ex 9401 et meubles 9403 sont INCLUS ; les livres imprimés du chapitre 49, les emballages utilisés exclusivement comme matériel d’emballage ex 4415 et le bois 100 % recyclé sont EXCLUS), et (2) la désignation commerciale et l’essence botanique avec son nom latin complet validé EPPO (art. 9(1)(a) & FAQ 7.29) pour repérer les essences CITES Annexe II (#15 : plafond de 10 kg par envoi ; #17 : exclusion des meubles finis).'
        ],
        paragraphsEn: [
          'EUDR expands legality far beyond forestry permits: Article 2(40) requires verifiable evidence across 8 legal domains in the country of harvest (land use, environment, forest management/regeneration, third-party rights, labor, human rights, FPIC/UNDRIP, and tax/customs).',
          'In parallel, run two immediate product screens: (1) HS code (Chapter 44 including charcoal 4402, shaped wood 4409, particleboard/fibreboard 4410–4411, frames 4414, joinery 4418, prefabricated timber buildings 9406 10, pulp/paper 47–48, wooden seats ex 9401, and furniture 9403 are IN; Chapter 49 printed books, packaging used exclusively to support/carry another product ex 4415, and 100% recycled wood are EXCLUDED), and (2) common/trade name plus full Latin species name validated against EPPO (Art. 9(1)(a) & FAQ 7.29) to catch CITES Appendix II species (Annotation #15 10 kg/shipment cap; Annotation #17 finished-furniture carve-out; note African ebony Diospyros crassiflora is non-CITES).'
        ],
        table: {
          headersFr: ['Catégorie', 'Codes SH / Essences exacts', 'Conséquence opérationnelle'],
          headersEn: ['Category', 'Exact HS Codes / Species', 'Operational Consequence'],
          rowsFr: [
            ['Bois inclus (Annexe I)', 'SH 44 (grumes 4403, sciages 4407, placages, contreplaqué, charbon 4402), SH 47–48, NC 9401, SH 9403', 'Garder le SH 44 distinct des SH 47–48. Charbon 4402 et chaises 9401 ajoutés par le RDUE.'],
            ['Exclusions (2025/2650)', 'SH 49 (livres, journaux, imprimés) & bois/papier 100 % recyclés (considérant 40)', 'Hors RDUE. Si mélange vierge + recyclé, la part vierge exige une DDR.'],
            ['CITES Annexe II', 'Afzelia (Doussié), Pterocarpus (Padouk), Khaya (Acajou), Pericopsis elata (Assamela), Guibourtia spp.', 'Permis Export CITES + Permis Import UE + ACNP obligatoires (#15 : 10 kg max/envoi ; #17 : meubles finis exclus).'],
            ['Liste de veille / Hors CITES', 'Entandrophragma spp. (Sapelli, Sipo, Tiama, Kosipo), Okoumé, Ébène d’Afrique (Diospyros crassiflora)', 'Ébène d’Afrique non inscrit CITES mais couvert par RDUE ; veille ATIBT/CoP21 sur Entandrophragma.']
          ],
          rowsEn: [
            ['In-Scope Wood (Annex I)', 'HS 44 (4402–4418 incl. 4409, 4410–4411, 4414, 4418), HS 47–48, ex CN 9401, HS 9403, 9406 10', 'Keep Ch. 44 separate from Ch. 47–48. Prefab timber buildings (9406 10), charcoal (4402), and wooden seats (ex 9401) are covered.'],
            ['Exclusions (2025/2650)', 'HS 49 (printed books), packaging used solely to carry other goods (ex 4415), 100% recycled (Recital 40)', 'Out of EUDR scope. Virgin fraction in mixed recycled goods still needs a DDS.'],
            ['CITES Appendix II', 'Afzelia (Doussié), Pterocarpus (Padouk), Khaya (Mahogany), Pericopsis elata (Assamela), Guibourtia spp.', 'Valid CITES Export + EU Import permits & NDF mandatory (#15: 10 kg/shipment cap; #17: finished furniture excluded).'],
            ['Non-CITES / Watchlist', 'Entandrophragma spp. (Sapelli, Sipo, Tiama, Kosipo), Okoumé, African ebony (Diospyros crassiflora)', 'African ebony is non-CITES (EUDR still applies); active ATIBT / CoP21 monitoring on Entandrophragma.']
          ]
        },
        voice: {
          roleFr: 'Haut fonctionnaire forestier, Ministère d’un pays producteur',
          roleEn: 'Senior Forestry Official, Producer-Country Ministry',
          quoteFr:
            'Dans notre région, nos opérateurs sont concessionnaires, mais la terre appartient toujours à l’État. Et qu’en est-il de nos petits producteurs qui n’ont pas les mêmes systèmes de gestion que les grands exportateurs — ne risquent-ils pas d’être laissés pour compte ?',
          quoteEn:
            'In our region, our operators are concessionaires, but the land still belongs to the State. And what about our small producers who do not have the same management systems as big exporters—won’t they be left behind?',
          takeawayFr: 'Comprendre les 8 piliers et la gouvernance nationale aide les PME à ne pas être exclues du marché UE.',
          takeawayEn: 'Mastering the 8 pillars and national bridge tools protects small producers from EU market exclusion.',
          sourceRef: 'World Bank / EUDR CIB Compendium (2026)'
        }
      },
      {
        id: 'm1-ch4',
        shortTitleFr: 'Risque & Quiz',
        shortTitleEn: 'Risk & Check',
        titleFr: 'Niveaux de risque pays, piège « Faible Risque » et feuille de route en 5 étapes',
        titleEn: 'Country Risk Tiers, The "Low-Risk Trap" & 5-Step Readiness Roadmap',
        legalCitation: 'Implementing Reg. (EU) 2025/1093, SWD(2025) 129 final & Art. 13, 16',
        paragraphsFr: [
          'Sous le Règlement d’exécution (UE) 2025/1093 et la méthodologie SWD(2025) 129 final, trois pays du Bassin du Congo sont classés à Faible Risque (RCA, Gabon, Congo — 1 % contrôles/an), trois à Risque Standard (Cameroun, RDC, Guinée équatoriale — 3 % contrôles/an) et le seuil Haut Risque impose 9 % d’opérateurs ET 9 % de quantité annuelle contrôlés (art. 16). Attention au « piège du faible risque » : l’article 13 dispense uniquement l’acheteur UE des formalités Art. 10–11 lorsqu’aucun drapeau rouge n’existe, mais JAMAIS du GeoJSON parcellaire, des 8 piliers légaux ni des contrôles de transit (ex. RCA → Cameroun → Douala).',
          'Même les grandes concessions échouent souvent par manque de méthode : comme le souligne une fédération européenne du bois, recevoir un fichier brut de 500 Mo et 100 documents non triés paralyse l’importateur.'
        ],
        paragraphsEn: [
          'Under Implementing Regulation (EU) 2025/1093 and SWD(2025) 129 final, three Congo Basin countries are Low Risk (CAR, Gabon, Republic of Congo — 1% annual checks), three are Standard Risk (Cameroon, DRC, Equatorial Guinea — 3% checks), and High-Risk countries require 9% of operators AND 9% of annual quantity checked (Art. 16).',
          'Watch out for the "Low-Risk Trap": Article 13 waives only Articles 10–11 risk paperwork when zero red flags exist. It NEVER waives plot GPS coordinates, the 8 legality pillars, or cross-border transit checks (such as CAR wood transiting Cameroon to Douala).'
        ],
        callout: {
          variant: 'forest',
          titleFr: 'Piège du Faible Risque : Le GPS et les 8 piliers restent obligatoires',
          titleEn: 'Low-Risk Trap: Plot GeoJSON & 8-Pillar Legality Are Never Waived',
          bodyFr: 'Même pour la RCA, le Gabon ou le Congo, chaque conteneur doit inclure les polygones GeoJSON parcellaires et les 8 preuves légales.',
          bodyEn: 'Even for CAR, Gabon, or Republic of Congo, every EU shipment still requires 6-decimal plot GeoJSON and all 8 Article 2(40) legality records.'
        },
        deepDive: {
          titleFr: 'Feuille de route immédiate en 5 étapes & Deux cas concrets (Cameroun & RCA)',
          titleEn: 'Your Immediate 5-Step Readiness Roadmap & Two Contrasting Worked Cases',
          paragraphsFr: [
            'Cas A — Scierie camerounaise (Sapelli SH 4407 FOB Douala) : Cameroun = Risque Standard. L’importateur belge dépose la DDR dans TRACES-NT ; la scierie camerounaise n’ouvre PAS de compte TRACES-NT mais livre SIGIF 2 + GeoJSON 6 décimales + 8 piliers.',
            'Cas B — Exportateur RCA (Padouk via Douala) : Même si la RCA est Faible Risque, le Padouk déclenche CITES Annexe II (Export + Import UE + ACNP) et le transit via le Cameroun exige des scellés CEMAC (art. 13(1)).'
          ],
          paragraphsEn: [
            'Case A — Cameroonian Sawmill (Sapelli HS 4407 FOB Douala): Cameroon = Standard Risk. The Belgian importer files the DDS; the Cameroonian mill does NOT open a TRACES-NT account, but supplies SIGIF 2 records + 6-decimal GeoJSON + 8 legality pillars.',
            'Case B — CAR Exporter (Padouk via Douala): Even though CAR is Low Risk, Padouk triggers CITES Appendix II (Export + EU Import + NDF) and transiting Standard-Risk Cameroon requires corridor transit seals under Art. 13(1).'
          ],
          table: {
            headersFr: ['Étape', 'Action concrète dès aujourd’hui'],
            headersEn: ['Step', 'Concrete Action Today'],
            rowsFr: [
              ['1. Rôle', 'Identifier FOB/CIF (fournisseur du dossier acheteur) vs DDP (EORI + TRACES-NT).'],
              ['2. GPS', 'Capturer WGS84 6 décimales (<=4 ha point, >4 ha polygone fermé).'],
              ['3. Légalité', 'Indexer les 8 piliers Art. 2(40) + permis CITES éventuels.'],
              ['4. Parc à grumes', 'Séparer physiquement bois UE et bois local (zéro bilan massique).'],
              ['5. Dossier acheteur', 'Compresser les PDF (< 2 Mo) et le GeoJSON (< 25 Mo) avant embarquement.']
            ],
            rowsEn: [
              ['1. Role', 'Confirm FOB/CIF (Data Pack supplier) vs. DDP (EU EORI + TRACES-NT).'],
              ['2. GPS', 'Capture 6-decimal WGS84 (<=4 ha point, >4 ha closed polygon).'],
              ['3. Legality', 'Index all 8 Art. 2(40) pillars + CITES permits where required.'],
              ['4. Mill Yard', 'Physically segregate EU-bound vs. domestic wood (zero mass balance).'],
              ['5. Data Pack', 'Compress PDFs (<2 MB) and GeoJSON (<25 MB) before vessel loading.']
            ]
          }
        },
        quickCheck: {
          personaFr: 'Message de votre transitaire à Douala',
          personaEn: 'Message from your Douala Freight Forwarder',
          questionFr:
            '« Bonne nouvelle ! La RCA est classée Faible Risque par l’UE. On peut donc expédier votre conteneur de Padouk sans polygones GPS ni permis d’importation CITES UE, exact ? »',
          questionEn:
            '"Good news! CAR is classified Low Risk by the EU. So we can ship your Padouk container without GPS polygons or an EU CITES import permit, right?"',
          options: [
            { id: 'A', labelFr: 'Oui, Faible Risque dispense du GPS et simplifie tout.', labelEn: 'Yes—Low Risk waives GPS and clears customs.', isCorrect: false },
            { id: 'B', labelFr: 'Non ! Faible Risque ne dispense JAMAIS du GeoJSON, ni des 8 piliers, ni des permis CITES Annexe II, ni des scellés de transit Cameroun.', labelEn: 'No! Low Risk NEVER waives GeoJSON, 8 legality pillars, CITES Appendix II permits, or Cameroon transit seals.', isCorrect: true }
          ],
          explanationFr:
            'Vous venez d’éviter un blocage certain à Anvers. La classification Faible Risque (art. 13) allège uniquement les étapes Art. 10–11 en l’absence d’alerte.',
          explanationEn:
            'You just prevented a guaranteed Antwerp port hold. Low-Risk status (Art. 13) eases only Art. 10–11 paperwork when no red flags exist.'
        }
      }
    ],
    takeawaysFr: [
      '772,6 M USD d’exportations de bois du Bassin du Congo vers l’UE sont concernés dès le {{deadline_eutr}} (aucun report PME en 2027 pour les bois couverts par l’ancien RBUE).',
      'Trois verrous cumulatifs : zéro déforestation ni dégradation après le {{cutoff}}, 8 piliers légaux (art. 2(40)) et DDR déposée avant la douane.',
      'Lancez maintenant l’Atelier pratique pour initialiser votre profil de lot unique en 60 secondes.'
    ],
    takeawaysEn: [
      'US$772.6M in Congo Basin EU timber exports face the binding {{deadline_eutr}} cutoff (no 2027 SME grace period for EUTR wood).',
      'Three cumulative locks: zero post-{{cutoff}} deforestation/degradation, 8 legality pillars (Art. 2(40)), and pre-border DDS.',
      'Launch the Interactive Lab now to initialize your shared shipment profile in 60 seconds.'
    ],
    references: [
      'European Commission (2023). Regulation (EU) 2023/1115 (EUDR), Official Journal L 150.',
      'European Commission (2025a). Implementing Regulation (EU) 2025/1093 (Country Benchmarking List).',
      'European Commission (2025b). Regulation (EU) 2025/2650 amending Regulation (EU) 2023/1115 (dates & Ch. 49 removal).',
      'European Commission (2026a/b/c). EUDR Guidance Document §3; EUDR FAQs (3.3, 4.7, 7.29, 8.1, 9.2); Supply Chain Infographics 4th Ed.',
      'CEMAC (2024). Decision No. 06/24 (UEAC-225-CU-41) on Regional Round-Log Export Ban by January 2028.',
      'EU_Wood_Imports.csv (2023 WITS/EU Trade Data) & Sikora, I., Garcia, A., & Serrano, O. (2026). Mapping EUDR Exposure: Timber Exports in the Congo Basin (World Bank P180639).',
      'Köthke, M., Lippe, M., & Elsasser, P. (2023). Comparing the former EUTR and upcoming EUDR. Forest Policy and Economics, 157, 103079.',
      'ATIBT (2025) Rapport d’Activité 2025; TRAFFIC (2023) Congo Basin Timber Traceability; World Bank (2025) SCBFE Phase 1 PAD (P505923).'
    ]
  },

  2: {
    moduleId: 2,
    subtitleFr:
      'Démanteler les habitudes héritées du RBUE : couverture multipliée par 6,5, stocks transitoires (99EU9999999999) et 5 pièges frontaliers',
    subtitleEn:
      'Dismantling legacy EUTR habits: 6.5x trade volume expansion, transitional stocks (99EU9999999999), and 5 border-breaking traps',
    executiveSummaryFr:
      'Environ la moitié du travail accompli sous le RBUE (2013–2023) reste réutilisable, mais le RDUE multiplie par 6,5 les volumes de bois contrôlés (de 132 M à >860 M m³ équivalent bois rond/an ; Köthke et al., 2023) et remplace les contrôles papier rétrospectifs par des DDR électroniques préalables reliées au Code des Douanes de l’Union (CDU).',
    executiveSummaryEn:
      'Roughly half of former EUTR legality work carries forward, yet EUDR expands regulated wood volume more than 6.5-fold (from 132M to >860M m³ per year) and replaces retrospective paper files with pre-border electronic Due Diligence Statements (DDS) linked to EU customs.',
    storyBridgeFr:
      'Chapitre 2 : Votre profil de lot est prêt. Les exportateurs expérimentés risquent paradoxalement le plus de pièges en pensant que leurs vieux réflexes RBUE ou FSC suffiront encore. Séparons ce qui survit de ce qui casse.',
    storyBridgeEn:
      'Hero Shipment — Stop 2 (Checking Old Habits): Your 22-ton Sapelli batch passed the scope check. Now test which legacy EUTR habits still work—and which 5 old habits will stop your container at the EU border.',
    learningGoalsFr: [
      'Distinguer les 3 fondations RBUE réutilisables des 7 ruptures structurelles du RDUE',
      'Comprendre l’explosion des volumes soumis à diligence (132 M → 860 M m³ RWE, 87 % → 93 %)',
      'Maîtriser les stocks transitoires (récolte pré-29 juin 2023, code {{transitional_ref}}, règles de mélange)',
      'Anticiper l’approche « pédagogie » initiale des autorités et les 5 pièges qui bloquent en douane'
    ],
    learningGoalsEn: [
      'Separate the 3 reusable EUTR foundations from the 7 structural EUDR shifts',
      'Explain why regulated EU wood volume jumps 6.5x (132M to 860M+ m³) across imports and intra-EU trade',
      'Classify transitional timber stock (harvested before 29 June 2023, code {{transitional_ref}}, zero-mixing rule)',
      'Diagnose and retire the 5 legacy EUTR customs habits that trigger border rejections'
    ],
    chapters: [
      {
        id: 'm2-ch1',
        shortTitleFr: 'Changement ×6,5',
        shortTitleEn: '6.5x Scale Shift',
        visualId: 'm2_eutr_vs_eudr',
        titleFr: 'La moitié du travail est conservée — l’autre moitié change d’échelle',
        titleEn: 'Half the Work Carries Forward — The Other Half Changes Scale 6.5x',
        legalCitation: 'Köthke, Lippe & Elsasser (2023); DG Environment Briefing (2026)',
        paragraphsFr: [
          'Bonne nouvelle pour les entreprises déjà familières de l’ancien règlement bois (RBUE) : environ la moitié de vos efforts de conformité restent utiles (interdiction du bois illégal, vérification du pays de récolte, archivage des permis).',
          'Mais le volume contrôlé change totalement d’échelle : en intégrant le commerce interne européen, les exportations depuis l’UE et de nouveaux produits (charbon de bois 4402, sièges 9401), le RDUE multiplie par plus de 6,5 le bois surveillé — passant de 132 millions à plus de 860 millions de m³ par an !'
        ],
        paragraphsEn: [
          'Good news for companies already familiar with the former EU Timber Regulation (EUTR): roughly half of your existing legality files carry forward (prohibition of illegal wood, harvest-country checks, permit archives).',
          'Yet the scale changes dramatically: by adding intra-EU wood, EU exports, charcoal (4402), and seats (9401), EUDR expands regulated wood trade more than 6.5-fold—from 132 million to over 860 million RWE m³ per year!'
        ],
        chart: {
          titleFr: 'Volume annuel de bois soumis à diligence raisonnée (Millions m³ RWE)',
          titleEn: 'Annual Wood Trade Subject to Due Diligence (Million RWE m³)',
          sourceRef: 'Köthke, Lippe & Elsasser (2023), Forest Policy and Economics 157',
          bars: [
            { labelFr: 'Ancien RBUE (Imports tiers — 87 % couverture)', labelEn: 'Former EUTR (Third-country imports — 87% share)', valueDisplay: '132M m³ RWE', percentWidth: 16, tone: 'slate' },
            { labelFr: 'Nouveau RDUE (Imports + Intra-UE + Exports — 93 %)', labelEn: 'New EUDR (Imports + Intra-EU + Exports — 93%)', valueDisplay: '860M+ m³ RWE', percentWidth: 100, tone: 'forest', noteFr: 'Volume × 6,5', noteEn: '6.5x expansion' }
          ]
        },
        voice: {
          roleFr: 'Représentant d’importateurs européens de bois',
          roleEn: 'European Timber Importer Representative',
          quoteFr:
            'Dans un État membre, la diligence pour un fournisseur de bois tropical représentait 700 à 750 pages. Dans un autre État membre, pour le même fournisseur et le même produit, un simple papier douanier suffisait. Une application inégale détourne les flux commerciaux.',
          quoteEn:
            'In one EU Member State, due diligence for one tropical supplier ran 700 to 750 pages. In another Member State, for the exact same supplier and product, a single customs paper was enough. Uneven enforcement diverts trade flows.',
          takeawayFr: 'Le RDUE remplace ce patchwork par un guichet numérique unique (TRACES-NT) et des quotas de contrôle harmonisés.',
          takeawayEn: 'EUDR replaces uneven EUTR enforcement with a single digital gate (TRACES-NT) and harmonized check quotas.',
          sourceRef: 'Anonymized Practitioner Compendium, Excerpt 1.1'
        }
      },
      {
        id: 'm2-ch2',
        shortTitleFr: '7 Ruptures',
        shortTitleEn: '7 Key Shifts',
        titleFr: 'Les 7 ruptures structurelles & le nouveau champ des produits bois',
        titleEn: 'The 7 Structural Shifts & Updated Timber Scope (2025/2650)',
        legalCitation: 'Köthke et al. (2023); EUDR Art. 2(40), Art. 3, Annex I, FAQ 2.5 & Reg. (EU) 2025/2650',
        paragraphsFr: [
          'Le retrait des livres imprimés (Chapitre 49) par le Règlement 2025/2650 a évité d’alourdir ~772 000 PME d’édition. Note pratique pour vos envois : les palettes et caisses en bois qui servent uniquement à transporter ou protéger d’autres marchandises sont exclues, sauf si elles sont vendues neuves comme produit autonome.'
        ],
        paragraphsEn: [
          'Removing printed books and newspapers (Chapter 49) under Reg. 2025/2650 spared ~772,000 mostly SME publishing businesses. Practical shipping note: wooden pallets or crates used solely to carry other goods are excluded unless sold as standalone timber products.'
        ],
        table: {
          headersFr: ['Dimension', 'Ancien RBUE (995/2010)', 'Nouveau RDUE (2023/1115 + 2025/2650)'],
          headersEn: ['Dimension', 'Former EUTR (995/2010)', 'New EUDR (2023/1115 + 2025/2650)'],
          rowsFr: [
            ['Test de fond', 'Légalité uniquement', 'Double test : zéro déforestation/dégradation (31 déc. 2020) + légalité'],
            ['Traçabilité', 'Nom du fournisseur / région', 'GeoJSON parcellaire WGS84 à 6 décimales (<=4 ha point / >4 ha polygone)'],
            ['Légalité', '5 domaines centrés forêt/taxes', '8 piliers Art. 2(40) incl. environnement, travail, droits humains, CLIP/FPIC'],
            ['Produits SH', 'Hors charbon (4402) et sièges (9401)', 'Inclut tout SH 44 (dont 4402), 47–48, ex 9401, 9403, 9406 10 ; exclut SH 49 & recyclé'],
            ['Douanes UE', 'Dossiers papier contrôlés a posteriori', 'N° référence DDR préalable (CDU / TARIC) — jamais de N° vérification en douane, plus de case 44']
          ],
          rowsEn: [
            ['Core Test', 'Legality only', 'Dual test: zero post-2020 deforestation/degradation + legality'],
            ['Traceability', 'Supplier name / concession', 'Plot-level 6-decimal WGS84 GeoJSON (<=4 ha point / >4 ha polygon)'],
            ['Legality', '5 forestry/tax domains', '8 Art. 2(40) pillars adding environment, labor, human rights & FPIC'],
            ['Product Scope', 'Excluded charcoal (4402) & seats (9401)', 'Covers HS 44 (incl. 4402), 47–48, ex 9401, 9403, 9406 10; excludes Ch. 49 & recycled'],
            ['EU Customs', 'Retrospective paper dossiers', 'Pre-border DDS Reference No. in UCC/TARIC (Verification No. never required at customs; no SAD Box 44)']
          ]
        }
      },
      {
        id: 'm2-ch3',
        shortTitleFr: 'Stocks anciens',
        shortTitleEn: 'Legacy Stock',
        titleFr: 'Stocks transitoires : comment gérer les grumes coupées avant le 29 juin 2023',
        titleEn: 'Transitional Timber Stock: Managing Pre-29 June 2023 Harvests',
        legalCitation: 'Art. 37, Art. 38, Guidance §3 & FAQs 9.1–9.4',
        paragraphsFr: [
          'Deux dates commandent le régime de tout stock ancien : la date de récolte et la date de mise sur le marché UE. L’opérateur porte la charge de la preuve (tickets d’abattage, connaissements, CMR, déclarations douanières). En cas de réexportation de stock transitoire exempté, utilisez la référence conventionnelle {{transitional_ref}} (FAQ 9.2).',
          'Piège du mélange (FAQ 9.3–9.4) : mélanger des grumes 2022 non géolocalisées avec des grumes 2027 sans preuve stricte par lot invalide l’exemption transitoire pour tout le conteneur.'
        ],
        paragraphsEn: [
          'Two dates govern every legacy batch: the harvest date and the EU market placement date. As the supplier or importer, you carry the burden of proof (dated felling tickets, bills of lading, or customs records). When re-exporting exempt transitional stock, use the conventional reference {{transitional_ref}}.',
          'Never mix old and new logs without strict batch separation: blending un-geolocated 2022 logs with new 2027 logs voids the transitional exemption for the entire container.'
        ],
        callout: {
          variant: 'amber',
          titleFr: 'Zéro mélange sur les stocks anciens pré-29 juin 2023',
          titleEn: 'Never Blend Pre-2023 Legacy Logs with New Harvests',
          bodyFr: 'Mélanger des grumes coupées avant le 29 juin 2023 avec du bois récent sans séparation vérifiable annule l’exemption transitoire pour tout le lot.',
          bodyEn: 'Mixing pre-29 June 2023 logs without plot GPS into post-2026 EU batches cancels the transitional exemption for the entire consignment.'
        },
        explorable: {
          titleFr: 'Simulateur de stock transitoire : Quel régime s’applique à votre lot ?',
          titleEn: 'Transitional Stock Explorer: Which Law Governs Your Batch?',
          promptFr: 'Sélectionnez la date de récolte et la date d’entrée en UE d’un lot de sciages (SH 4407) :',
          promptEn: 'Pick harvest date and EU market placement date for a sawnwood (HS 4407) batch:',
          states: [
            {
              id: 'pre2023_in_2027',
              labelFr: 'Récolté avant 29 juin 2023 → Placé en 2027',
              labelEn: 'Harvested Pre-29 Jun 2023 → Placed in 2027',
              outcomeTone: 'success',
              headlineFr: 'Régime RBUE (exempté de DDR jusqu’au {{transitional_end}})',
              headlineEn: 'EUTR Applies (Exempt from DDS until {{transitional_end}})',
              explanationFr: 'Conservez les preuves datées (tickets d’abattage / connaissement). Pour réexportation : utilisez le code conventionnel {{transitional_ref}}.',
              explanationEn: 'Retain dated proof (felling tickets / bill of lading). On re-export, declare conventional code {{transitional_ref}}.'
            },
            {
              id: '2024_in_2027',
              labelFr: 'Récolté en 2024 → Placé en février 2027',
              labelEn: 'Harvested in 2024 → Placed in Feb 2027',
              outcomeTone: 'danger',
              headlineFr: 'RDUE COMPLET OBLIGATOIRE (aucun report PME)',
              headlineEn: 'FULL EUDR MANDATORY (Zero SME Grace Period)',
              explanationFr: 'Tout bois récolté dès le 29 juin 2023 et mis sur le marché UE à partir du {{deadline_eutr}} exige une DDR électronique, un GeoJSON parcellaire et les 8 piliers légaux.',
              explanationEn: 'Wood harvested from 29 June 2023 onwards and placed on the EU market from {{deadline_eutr}} requires a full DDS, plot GeoJSON, and 8-pillar legality.'
            },
            {
              id: 'mixed_yard',
              labelFr: 'Mélange non tracé : grumes 2022 + grumes 2027',
              labelEn: 'Unsegregated Mix: 2022 Logs + 2027 Logs',
              outcomeTone: 'danger',
              headlineFr: 'EXEMPTION ANNULÉE — Lot bloqué (FAQ 9.3–9.4)',
              headlineEn: 'EXEMPTION VOIDED — Batch Blocked (FAQ 9.3–9.4)',
              explanationFr: 'Impossible de prouver quelle planche vient de 2022 : le mélange sans séparation vérifiable fait perdre le statut transitoire.',
              explanationEn: 'Without verifiable batch separation, mixing pre-2023 and post-2026 logs invalidates the transitional exemption for the whole lot.'
            }
          ]
        },
        voice: {
          roleFr: 'Représentant d’une Autorité Compétente d’un État membre UE',
          roleEn: 'EU Member State Competent Authority Representative',
          quoteFr:
            'Nous adopterons une attitude de « pédagogie » lors de nos premiers contrôles. Notre objectif n’est pas de punir celui qui fait des efforts de bonne foi, mais d’accompagner les filières afin qu’à moyen terme les contrôles deviennent plus stricts et efficaces.',
          quoteEn:
            'We will adopt an attitude of "pédagogie" in our initial controls. Our goal is not to punish someone struggling in good faith, but to accompany all sectors so controls become stricter and effective over the medium term.',
          takeawayFr: 'Les autorités accompagnent la transition, mais les dossiers inexistants ou falsifiés restent bloqués.',
          takeawayEn: 'Authorities emphasize early guidance ("pédagogie"), yet missing GeoJSON or false claims still fail clearance.',
          sourceRef: 'Anonymized Practitioner Compendium, Excerpt 3.1'
        },
        deepDive: {
          titleFr: 'Matrice de continuité RBUE → RDUE : ce que vous réutilisez vs ce que vous créez',
          titleEn: 'EUTR → EUDR Continuity Matrix: What Carries Over vs. What You Must Build New',
          paragraphsFr: [
            'L’analyse comparative de Köthke et al. (2023) et le Guide UE §3 montrent qu’environ 50 % des procédures RBUE restent utiles : registres d’essences, preuves d’abattage légal, grilles d’évaluation du risque pays et archives sur 5 ans.',
            'En revanche, 5 éléments sont entièrement nouveaux sous le RDUE : (1) la date butoir de non-déforestation/non-dégradation au {{cutoff}}, (2) le GeoJSON parcellaire à 6 décimales (Polygone > 4 ha ; Point <= 4 ha), (3) le dépôt électronique pré-douane dans TRACES-NT (N° de référence DDR dans le CDU, suppression de la case 44 DAU), (4) la fin du bilan massique en scierie, et (5) les contrôles quantitatifs obligatoires (1 % opérateurs / 3 % opérateurs / 9 % opérateurs et 9 % quantité).'
          ],
          paragraphsEn: [
            'Roughly 50% of former EUTR systems carry forward: species registries, legal harvest permits, country-risk screening files, and 5-year archiving routines.',
            'Five elements must be built new under EUDR: (1) zero post-{{cutoff}} deforestation and forest degradation proof, (2) 6-decimal plot-level GeoJSON (polygons > 4 ha; point <= 4 ha), (3) pre-customs TRACES-NT filing (DDS Reference No. in UCC data, replacing paper Box 44; Verification No. never required at customs), (4) zero mass-balance mixing at the sawmill, and (5) mandatory EU inspection quotas (1% / 3% / 9% operators + 9% quantity).'
          ]
        },
        quickCheck: {
          personaFr: 'Appel du chef de parc de la scierie',
          personaEn: 'Call from your Sawmill Yard Supervisor',
          questionFr:
            '« Nous avons 30 m³ de grumes coupées en 2022 (sans coordonnées GPS) et 70 m³ coupées en 2026. Puis-je les scier ensemble et déclarer tout le conteneur en stock transitoire ? »',
          questionEn:
            '"We have 30 m³ of 2022 logs (no GPS polygons) and 70 m³ cut in 2026. Can I saw them together and claim transitional stock for the whole container?"',
          options: [
            { id: 'A', labelFr: 'Oui, tant que les tickets de 2022 sont joints.', labelEn: 'Yes, as long as the 2022 felling tickets are attached.', isCorrect: false },
            { id: 'B', labelFr: 'Non ! Mélanger les deux annule l’exemption transitoire pour tout le conteneur — il faut scier en lots séparés.', labelEn: 'No! Mixing them voids the transitional exemption for the whole container—mill them in separate segregated batches.', isCorrect: true }
          ],
          explanationFr: 'Le mélange inséparable fait perdre le statut transitoire à 100 % du lot (FAQ 9.3–9.4).',
          explanationEn: 'Inseparable mixing invalidates the transitional exemption for 100% of the container (FAQ 9.3–9.4). Saw the 2022 logs in a separate shift with dated proof.'
        }
      }
    ],
    takeawaysFr: [
      'Environ 50 % du travail RBUE est réutilisable, mais le volume contrôlé est multiplié par 6,5 (860 M+ m³ RWE).',
      'Retirez 5 réflexes obsolètes : report PME 2027 pour bois RBUE, carte CFAD globale, DAU case 44, couloir vert et mélange de stocks anciens.',
      'Dans l’Atelier pratique, testez vos réflexes sur les 5 cartes pièges et le calculateur de stocks transitoires.'
    ],
    takeawaysEn: [
      'Roughly 50% of EUTR systems carry forward, while regulated wood volume expands 6.5x (860M+ RWE m³).',
      'Retire 5 outdated habits: 2027 SME deferral for EUTR wood, concession-wide maps, SAD Box 44, green channels, and mixing legacy stock.',
      'In the Interactive Lab, test yourself against 5 legacy-trap scenarios and the transitional stock helper.'
    ],
    references: [
      'European Commission (2023/2025). Regulation (EU) 2023/1115 (EUDR), Regulation (EU) 2025/2650, and Implementing Regulation (EU) 2025/1093.',
      'European Commission (2026). EUDR Guidance Document (§3); EUDR FAQs (§1, 2.5, 3, 7, 9.1–9.4); Supply Chain Infographics 4th Ed. (Text Boxes 1–8).',
      'Köthke, M., Lippe, M., & Elsasser, P. (2023). Comparing the former EUTR and upcoming EUDR. Forest Policy and Economics, 157, 103079.',
      'EUDR CIB Training Compendium (2024–2026). Anonymized Practitioner Excerpts 1.1, 1.2, 3.1, and 3.5.',
      'DG Environment & BLE Consultations (2026) on EUTR-to-EUDR continuity and no SME grace period for timber.'
    ]
  },

  3: {
    moduleId: 3,
    subtitleFr:
      'Qui dépose quoi, qui porte la responsabilité légale, les 3 acteurs post-2025/2650, Incoterms FOB vs DDP et modèle d’e-mail bilingue',
    subtitleEn:
      'Who files what, who holds legal liability, the 3 post-2025/2650 statutory actors, FOB vs. DDP Incoterms, and bilingual buyer reply template',
    executiveSummaryFr:
      'La confusion la plus coûteuse au port consiste à croire que toute scierie du Bassin du Congo doit ouvrir un compte TRACES-NT. En lisant la chaîne à rebours depuis la douane UE (art. 26), on voit que les exportateurs FOB/CIF hors UE n’ont ni EORI ni accès TRACES-NT : l’importateur UE est l’Opérateur Amont. Ce module couvre aussi la règle Double Opérateur DDP (art. 7), les Mandataires UE (art. 6), les 4 critères cumulatifs MPPO (art. 2(15a)) et le piège des hubs asiatiques.',
    executiveSummaryEn:
      'The costliest port mistake is assuming every Congo Basin sawmill must open a TRACES-NT account. Tracing liability backward from EU customs (Article 26) shows that non-EU exporters selling FOB or CIF need neither an EORI number nor TRACES-NT access—the EU importer is the Upstream Operator who files the DDS.',
    storyBridgeFr:
      'Chapitre 3 : Vous connaissez les règles et les délais. Maintenant, clarifions les responsabilités : qui ouvre un compte TRACES-NT, qui a besoin d’un numéro EORI et comment répondre à un acheteur UE qui vous demande l’impossible ?',
    storyBridgeEn:
      'Hero Shipment — Stop 3 (Who Files What?): Before our 22-ton Sapelli container leaves port under FOB terms, draw the exact legal boundary: does your sawmill open a TRACES-NT account, or does your Antwerp buyer file it?',
    learningGoalsFr: [
      'Comprendre pourquoi la pression légale remonte de la douane UE vers la parcelle (5 nœuds)',
      'Maîtriser les 3 acteurs du Règlement 2025/2650 (Opérateur Amont, MPPO, Opérateur en Aval/Négociant)',
      'Distinguer FOB/CIF, DDP (art. 7), Mandataire établi en UE (art. 6) et double casquette (FAQ 3.8)',
      'Déjouer les 2 pièges (Déclaration Simplifiée MPPO et transformation Chine/Inde) avec un modèle d’e-mail FR/EN'
    ],
    learningGoalsEn: [
      'Trace filing liability backward from EU customs across 5 supply-chain nodes to the forest plot',
      'Classify any firm into the 3 statutory roles (Upstream Operator, MSPO, Downstream/Trader)',
      'Determine EORI and TRACES-NT duties across FOB/CIF, DDP (Art. 7), Authorised Reps, and Dual Roles',
      'Refute misinformed buyer TRACES-NT requests using a ready-made bilingual template'
    ],
    chapters: [
      {
        id: 'm3-ch1',
        shortTitleFr: 'Qui dépose ?',
        shortTitleEn: 'Who Files?',
        visualId: 'm3_supply_chain_flow',
        titleFr: 'Lire la chaîne à rebours : les 3 acteurs post-décembre 2025',
        titleEn: 'Reading Liability Backward: The 3 Post-December 2025 Actors',
        legalCitation: 'Reg. (EU) 2025/2650 Art. 2(15)-(17), Art. 4a, Art. 5 & API v1.2',
        paragraphsFr: [
          'En vertu de l’article 26, les douanes européennes bloquent tout conteneur dont la déclaration ne porte pas de Numéro de Référence DDR valide. La responsabilité pèse donc d’abord sur l’Opérateur Amont qui met le bois pour la première fois sur le marché UE — souvent une PME importatrice européenne.',
          'Le Règlement (UE) 2025/2650 (23 décembre 2025) a supprimé l’ancienne distinction complexe entre PME et non-PME négociants ainsi que les rôles TRADER et TRADE dans l’API V3, ne laissant que trois catégories claires (Tableau ci-dessous). Les simples transitaires ou commissionnaires en douane qui ne détiennent pas la propriété du bois ne sont ni opérateurs ni négociants (Guidance §3).'
        ],
        paragraphsEn: [
          'Under Article 26, EU customs stops any container whose declaration lacks a valid DDS Reference Number. Liability therefore anchors on the Upstream Operator who first places the timber on the EU market—often a small European family-owned importer.',
          'Regulation (EU) 2025/2650 (23 Dec 2025) eliminated the old SME vs. non-SME trader split and removed TRADER and TRADE from API V3, leaving three clear categories. Pure logistics providers (freight forwarders, customs brokers without ownership rights) are neither operators nor traders (Guidance §3).'
        ],
        table: {
          headersFr: ['Acteur statutaire', 'Rôle & dépôt', 'Inscription TRACES-NT'],
          headersEn: ['Statutory Actor', 'Core Duty & Filing', 'TRACES-NT Registration'],
          rowsFr: [
            ['1. Opérateur Amont (Art. 4)', '1er metteur sur le marché UE ou exportateur UE. Diligence complète + DDR avant douane + transmet le N° DDR au 1er client aval.', 'Obligatoire (EORI UE ou « XI » requis).'],
            ['2. MPPO (Art. 2(15a) & 4a)', 'Micro/petit producteur primaire en pays Faible Risque mettant LUI-MÊME sa propre récolte sur le marché UE (4 critères cumulatifs).', 'Déclaration Simplifiée (DS) unique ; adresse postale admise.'],
            ['3. Opérateur en Aval / Négociant (Art. 5)', 'Utilise/revend du bois déjà couvert par une DDR/DS. Aucune nouvelle DDR. Le 1er acteur aval collecte et garde le N° DDR 5 ans.', 'Obligatoire pour non-PME uniquement (optionnel pour PME).']
          ],
          rowsEn: [
            ['1. Upstream Operator (Art. 4)', 'First EU market placer or EU exporter. Full due diligence + pre-customs DDS + passes DDS Ref to first downstream buyer.', 'Mandatory (valid EU or Northern Ireland "XI" EORI required).'],
            ['2. MSPO (Art. 2(15a) & 4a)', 'Micro/small primary producer in Low-Risk country directly placing self-harvested goods (all 4 cumulative criteria).', 'One-time Simplified Declaration (SD); postal address allowed.'],
            ['3. Downstream Operator / Trader (Art. 5)', 'Uses/resells DDS-covered wood. Zero new DDS filing. First downstream actor collects & keeps incoming DDS Ref for 5 years.', 'Mandatory ONLY for non-SMEs (Art. 5(2)); optional for SMEs.']
          ]
        },
        voice: {
          roleFr: 'Représentant du commerce européen du bois',
          roleEn: 'European Timber Trade Representative',
          quoteFr:
            'Avec les simplifications du RDUE, les seuls qui portent désormais toute la responsabilité sont les importateurs — et nos membres importateurs sont presque tous de petites entreprises, pas des géants multinationaux.',
          quoteEn:
            'With the EUDR simplifications, the only ones who now bear all the responsibility are the importers—and our importer members are almost all small businesses, not huge multinationals.',
          takeawayFr: 'Voilà pourquoi vos acheteurs européens exigent des dossiers acheteur irréprochables : leur PME porte tout le risque légal.',
          takeawayEn: 'This explains why EU buyers insist on spotless Data Packs: their small trading firm carries 100% of filing liability.',
          sourceRef: 'Anonymized Training Compendium, Excerpt 1.6'
        }
      },
      {
        id: 'm3-ch2',
        shortTitleFr: 'FOB vs DDP',
        shortTitleEn: 'FOB vs. DDP',
        titleFr: 'Incoterms (FOB/CIF vs DDP), porte EORI et « deux casquettes »',
        titleEn: 'Incoterms (FOB/CIF vs. DDP), The EORI Gate & Wearing "Two Hats"',
        legalCitation: 'Art. 6, Art. 7, FAQ 3.7, 3.8 & 5.2',
        paragraphsFr: [
          'Un exportateur hors UE ne peut accéder à TRACES-NT que s’il détient un numéro EORI délivré par un État membre de l’UE (ou préfixe « XI » pour l’Irlande du Nord), ce qui n’arrive que lorsqu’il dédouane lui-même en UE — typiquement en vente DDP (Rendu Droits Acquittés).',
          'En DDP, la règle du Double Opérateur (art. 7) s’applique : non seulement l’exportateur non-UE dépose la DDR avec son EORI, mais le premier client établi en UE qui revend le bois (sauf s’il fabrique un produit hors Annexe I) est également réputé Opérateur. Par ailleurs, un Mandataire (art. 6) peut déposer pour votre compte mais doit être établi dans l’UE — et le mandant garde l’entière responsabilité légale.'
        ],
        paragraphsEn: [
          'A non-EU company can only enter TRACES-NT if it holds an EU (or Northern Ireland "XI") customs registration number called an EORI. You only receive an EORI when your company clears EU customs itself—typically under DDP (Delivered Duty Paid) contracts.',
          'Under DDP, the Article 7 Dual Operator rule applies: you file the DDS with your EORI, AND your first EU-established buyer who resells the wood is also treated as an Operator. Note that Authorised Representatives (Art. 6) must be established inside the EU, and the mandating firm keeps full legal liability.'
        ],
        callout: {
          variant: 'sky',
          titleFr: 'Règle Incoterm : FOB/CIF = dossier acheteur ; DDP = EORI + DDR',
          titleEn: 'Incoterm Rule: FOB/CIF = Data Pack Only; DDP = EORI + DDS',
          bodyFr: 'En vente FOB ou CIF, l’exportateur africain ne s’inscrit pas dans TRACES-NT : il remet un dossier acheteur complet à son acheteur européen.',
          bodyEn: 'Under FOB or CIF, Congo Basin exporters never register in TRACES-NT—your duty is delivering a complete Buyer-Ready Data Pack to your EU importer.'
        },
        explorable: {
          titleFr: 'Routeur interactif : Changez d’Incoterm ou de pays de transformation',
          titleEn: 'Interactive Role Router: Flip the Incoterm or Processing Hub',
          promptFr: 'Observez comment votre statut EORI et TRACES-NT bascule instantanément :',
          promptEn: 'Watch how EORI and TRACES-NT filing obligations flip immediately:',
          states: [
            {
              id: 'fob',
              labelFr: 'Scierie CEMAC → Vente FOB Douala / CIF Anvers',
              labelEn: 'CEMAC Sawmill → FOB Douala / CIF Antwerp',
              outcomeTone: 'success',
              headlineFr: 'Aucun compte TRACES-NT ni EORI requis pour vous',
              headlineEn: 'Zero TRACES-NT Account or EORI Needed by You',
              explanationFr: 'Votre acheteur européen est l’Opérateur Amont. Votre mission : livrer un dossier acheteur complet (GeoJSON < 25 Mo, nom latin, netWeight kg, légalité 8 piliers et transit).',
              explanationEn: 'Your EU buyer is the Upstream Operator. Your job: deliver a complete Buyer-Ready Data Pack (GeoJSON < 25 MB, Latin species, netWeight kg, 8-pillar legality & transit).'
            },
            {
              id: 'ddp',
              labelFr: 'Exportateur CEMAC dédouanant en UE (DDP)',
              labelEn: 'CEMAC Exporter Clearing EU Customs (DDP)',
              outcomeTone: 'warning',
              headlineFr: 'Opérateur Non-UE (Art. 7) : EORI UE/XI + DDR obligatoires',
              headlineEn: 'Non-EU Operator (Art. 7): EU/XI EORI + DDS Mandatory',
              explanationFr: 'Vous devez déposer la DDR dans TRACES-NT avant la douane. De plus, votre premier client UE qui revend du bois Annexe I est aussi considéré Opérateur.',
              explanationEn: 'You must file the DDS in TRACES-NT before customs. Furthermore, your first EU buyer reselling Annex I wood is also deemed an Operator.'
            },
            {
              id: 'third_country',
              labelFr: 'Grumes Gabon → Usine en Chine → Meubles à Rotterdam',
              labelEn: 'Gabon Logs → Factory in China → Furniture in Rotterdam',
              outcomeTone: 'danger',
              headlineFr: 'Piège 2 : L’importateur UE est Opérateur AMONT (pas aval !)',
              headlineEn: 'Trap 2: EU Buyer Is an UPSTREAM Operator (Not Downstream!)',
              explanationFr: 'Aucune DDR UE ne couvre encore ces meubles : l’importateur européen doit collecter les polygones GeoJSON et preuves de légalité du Gabon à travers la frontière.',
              explanationEn: 'No prior EU DDS covers third-country manufactured furniture: the EU importer must obtain original Gabon plot GeoJSON and legality proof across borders.'
            }
          ]
        },
        voice: {
          roleFr: 'Concessionnaire & exportateur de bois tropicaux (groupe intégré)',
          roleEn: 'Tropical Timber Concessionaire & Exporter (Integrated Group)',
          quoteFr:
            'Nous portons deux casquettes. Nos sociétés dans les pays producteurs sont hors UE — elles fournissent les données au client. Ensuite, notre petite unité commerciale dans un État membre UE importe auprès de nos propres sociétés et porte donc la casquette d’Opérateur UE.',
          quoteEn:
            'We have two hats. Our companies in producing countries are outside the EU—they are only delivering data. Then our small trading unit in an EU Member State imports from our own companies and wears the hat of an EU Operator.',
          takeawayFr: 'Séparez clairement le rôle fournisseur de la scierie africaine du rôle déposant de la filiale européenne.',
          takeawayEn: 'Keep African mill data preparation cleanly separated from EU trading subsidiary TRACES-NT filing.',
          sourceRef: 'Anonymized Training Compendium, Excerpt 2.4'
        }
      },
      {
        id: 'm3-ch3',
        shortTitleFr: 'Réponse acheteur',
        shortTitleEn: 'Buyer Reply',
        titleFr: 'Règles en aval (Art. 5), Dual Role (FAQ 3.8) & Modèle d’e-mail FR/EN',
        titleEn: 'Downstream Rules (Art. 5), Dual Roles (FAQ 3.8) & FR/EN Email Template',
        legalCitation: 'Art. 5, Art. 5(6), Art. 11(2), Art. 12(3), Art. 26(4) & FAQs 3.1.1–3.21',
        paragraphsFr: [
          'En Europe, un opérateur en aval (ex. menuisier transformant du sciage 4407 déjà couvert par une DDR en meubles 9403) collecte et archive le N° de référence DDR reçu pendant 5 ans lié aux flux entrants. Attention : les opérateurs/négociants non-PME restent tenus de vérifier que la diligence raisonnée a bien été exercée en amont (art. 5(6), art. 11(2), art. 12(3)), tandis que la réexportation de stock transitoire utilise le code TARIC conventionnel (art. 26(4)). Sous la règle Dual Role (FAQ 3.8), une entité UE important des grumes (4403) et les sciant en interne (4407) ne transmet pas son N° DDR plus loin.',
          'Quant aux 4 critères cumulatifs du MPPO (art. 2(15a) : micro/petite entreprise + pays Faible Risque + mise directe sur le marché UE avec EORI + bois récolté par soi-même), ils excluent de fait les exportateurs FOB africains ET les importateurs PME européens.'
        ],
        paragraphsEn: [
          'Inside the EU, a downstream operator (e.g., turning DDS-covered 4407 sawnwood into 9403 furniture) collects and retains the incoming DDS Reference Number for 5 years. Note: non-SME buyers must still verify that upstream due diligence was exercised (Art. 5(6), Art. 11(2), Art. 12(3)), and re-exports of exempt transitional stock declare the conventional TARIC code (Art. 26(4)). Under the Dual-Role rule (FAQ 3.8), an EU company importing logs (4403) and milling sawnwood (4407) within the same legal entity does not pass its import DDS Reference Number onward.',
          'Meanwhile, the 4 cumulative MSPO criteria (Art. 2(15a): micro/small size + Low-Risk country + direct EU market placement with EORI + self-harvested timber) exclude non-EU FOB exporters AND EU SME importers.'
        ],
        deepDive: {
          titleFr: 'Modèle de réponse bilingue (FR/EN) à un acheteur UE demandant votre compte TRACES-NT',
          titleEn: 'Ready-to-Use Bilingual (FR/EN) Reply to a Misinformed EU Buyer',
          paragraphsFr: [
            'Copiez ou téléchargez en PDF ce texte prêt à l’emploi si un acheteur européen vous réclame un identifiant de Déclaration Simplifiée ou un compte TRACES-NT sur un contrat FOB/CIF :'
          ],
          paragraphsEn: [
            'Use or download this ready-made response whenever an EU buyer mistakenly demands a TRACES-NT login or Simplified Declaration ID on an FOB/CIF contract:'
          ],
          table: {
            headersFr: ['Étape', 'Modèle Français (Exportateur FOB/CIF)', 'English Model (FOB/CIF Exporter)'],
            headersEn: ['Step', 'French Model (FOB/CIF Exporter)', 'English Model (FOB/CIF Exporter)'],
            rowsFr: [
              ['1. Statut', 'En tant qu’exportateur hors UE vendant FOB/CIF, nous ne disposons pas d’EORI UE et ne pouvons ni ouvrir de compte TRACES-NT ni déposer de Déclaration Simplifiée (Art. 2(15a) & FAQ 3.7).', 'As a non-EU exporter shipping FOB/CIF, we hold no EU EORI and cannot open a TRACES-NT Operator account or file a Simplified Declaration (Art. 2(15a) & FAQ 3.7).'],
              ['2. Rôle UE', 'Votre société, premier metteur sur le marché UE, est l’Opérateur Amont chargé de soumettre la DDR avant dédouanement (Art. 2(15)).', 'Your company, as first placer on the EU market, is the Upstream Operator responsible for submitting the DDS prior to customs (Art. 2(15)).'],
              ['3. Dossier acheteur', 'Ci-joint notre dossier acheteur complet : GeoJSON WGS84 (< 25 Mo), nom latin & CITES, masse nette (netWeight en kg) et preuves indexées des 8 piliers Art. 2(40).', 'Attached is our complete Buyer-Ready Data Pack: validated WGS84 GeoJSON (<25 MB), Latin species & CITES, netWeight (kg), and indexed 8-pillar legality & transit proofs.']
            ],
            rowsEn: [
              ['1. Role', 'En tant qu’exportateur hors UE vendant FOB/CIF, nous ne disposons pas d’EORI UE et ne pouvons ni ouvrir de compte TRACES-NT ni déposer de Déclaration Simplifiée (Art. 2(15a) & FAQ 3.7).', 'As a non-EU exporter shipping FOB/CIF, we hold no EU EORI and cannot open a TRACES-NT Operator account or file a Simplified Declaration (Art. 2(15a) & FAQ 3.7).'],
              ['2. EU Duty', 'Votre société, premier metteur sur le marché UE, est l’Opérateur Amont chargé de soumettre la DDR avant dédouanement (Art. 2(15)).', 'Your company, as first placer on the EU market, is the Upstream Operator responsible for submitting the DDS prior to customs (Art. 2(15)).'],
              ['3. Dossier acheteur', 'Ci-joint notre dossier acheteur complet : GeoJSON WGS84 (< 25 Mo), nom latin & CITES, masse nette (netWeight en kg) et preuves indexées des 8 piliers Art. 2(40).', 'Attached is our complete Buyer-Ready Data Pack: validated WGS84 GeoJSON (<25 MB), Latin species & CITES, netWeight (kg), and indexed 8-pillar legality & transit proofs.']
            ]
          }
        },
        quickCheck: {
          personaFr: 'E-mail d’un acheteur à Hambourg',
          personaEn: 'Email from your Hamburg Buyer',
          questionFr:
            '« Nous achetons vos sciages en FOB Douala. Merci de créer votre compte TRACES-NT et de nous envoyer votre n° de Déclaration Simplifiée avant l’embarquement. » Que répondez-vous ?',
          questionEn:
            '"We buy your sawnwood FOB Douala. Please create a TRACES-NT account and send us your Simplified Declaration (SD) ID before loading." How do you reply?',
          options: [
            { id: 'A', labelFr: 'Ouvrir un compte TRACES-NT avec notre numéro fiscal local.', labelEn: 'Register a TRACES-NT account using our national tax ID.', isCorrect: false },
            { id: 'B', labelFr: 'Expliquer poliment qu’en FOB hors UE (sans EORI), l’acheteur UE est l’Opérateur Amont — et joindre notre dossier acheteur complet.', labelEn: 'Politely clarify that non-EU FOB sellers have no EU EORI, so the EU importer is the Upstream Operator—and attach our complete Data Pack.', isCorrect: true }
          ],
          explanationFr: 'Sans EORI UE/XI, impossible d’ouvrir TRACES-NT, et la Déclaration Simplifiée (MPPO) est réservée aux micro-producteurs établis dans l’UE ou vendant directement avec EORI.',
          explanationEn: 'Without an EU/XI EORI, non-EU FOB mills cannot open TRACES-NT, and Simplified Declarations apply only to eligible micro/small primary producers placing goods directly on the EU market.'
        }
      }
    ],
    takeawaysFr: [
      'La conformité remonte de la douane UE (N° DDR) jusqu’à la parcelle forestière.',
      'FOB/CIF = aucun compte TRACES-NT ni EORI ; DDP = Opérateur non-UE (art. 7) avec EORI obligatoire.',
      'Dans l’Atelier pratique, répondez à l’e-mail de l’acheteur et verrouillez votre profil de rôle.'
    ],
    takeawaysEn: [
      'Compliance flows backward from EU customs (DDS Ref No.) to the forest plot.',
      'FOB/CIF = no TRACES-NT account or EORI; DDP = Non-EU Operator (Art. 7) requiring EU/XI EORI.',
      'In the Interactive Lab, respond to the misinformed buyer email and lock in your shared role.'
    ],
    references: [
      'European Parliament and Council (2023/2025). Regulation (EU) 2023/1115 & Regulation (EU) 2025/2650 (Articles 2, 3, 4, 4a, 5, 6, 7, 26, 29).',
      'European Commission (2026). EUDR FAQs (3.1, 3.1.1, 3.4–3.8, 3.20–3.21, 5.2, 5.20) & Supply Chain Infographics 4th Edition (KH0126040ENN).',
      'European Commission (2026). EUDR Guidance Document (§3) & Operator API Reference v1.2 (TRADER/TRADE removal in V3).',
      'Training Resource Compendium (2026). Anonymized Practitioner Interview Excerpts (Excerpts 1.6, 1.7, and 2.4).'
    ]
  }
};
