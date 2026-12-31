import type { ModuleLesson } from './lessonTypes';

export const BLOCK_2_LESSONS: Record<number, ModuleLesson> = {
  4: {
    moduleId: 4,
    subtitleFr:
      'Cartographie GPS parcellaire, règle des 4 ha, 8 erreurs GeoJSON TRACES-NT, déclaration en excès et Observatoire forestier de l’UE',
    subtitleEn:
      'Plot-level GPS mapping, the 4-ha threshold, 8 TRACES-NT GeoJSON errors, declaration in excess, and EU Forest Observatory boundaries',
    executiveSummaryFr:
      'La confusion autour de la géolocalisation provoque deux erreurs inverses coûteuses : les petits producteurs croient devoir taguer chaque arbre, tandis que les concessions envoient des shapefiles de 500 Mo rejetés immédiatement. Ce module détaille le format WGS84 à 6 décimales, les 8 causes de rejet TRACES-NT, le piège de troncature, la confidentialité (geoLocationConfidential) et le statut strictement indicatif des cartes satellites de l’Observatoire UE.',
    executiveSummaryEn:
      'Geolocation confusion causes two opposite failures: smallholders fear tagging every felled tree, while large concessions email 500 MB boundary files that TRACES-NT rejects immediately. This module teaches 6-decimal WGS84 formatting, all 8 TRACES-NT rejection rules, commercial privacy, and why EU Observatory satellite layers carry zero legal force.',
    storyBridgeFr:
      'Bloc 2 · Chapitre 4 : Suivons maintenant le bois physiquement depuis la forêt. Avant l’abattage ou l’évacuation des grumes, voyons comment capturer des coordonnées parcellaires propres sans réseau mobile ni géomètre coûteux.',
    storyBridgeEn:
      'Hero Shipment — Stop 4 (At the Forest Cutting Block): Now step onto the forest floor where our 22-ton Sapelli batch was felled. Learn how to capture clean plot coordinates offline without cell signal or expensive surveyors.',
    learningGoalsFr: [
      'Relier la géolocalisation aux 2 vérifications (non-déforestation post-2020 & plausibilité des volumes)',
      'Appliquer la règle des 4 hectares (Point <= 4 ha, Polygone fermé > 4 ha, cercles interdits) et déconstruire 5 mythes',
      'Corriger les 8 erreurs techniques GeoJSON (croisements, trous, troncature 6 décimales, Area en texte, >25 Mo)',
      'Distinguer OpenStreetMap dans TRACES-NT des cartes indicatives GFC/GFT 2020 de l’Observatoire UE (FAQ 9.10)'
    ],
    learningGoalsEn: [
      'Connect plot coordinates to EUDR’s dual checks (post-2020 deforestation screen and harvest-volume plausibility)',
      'Apply the 4-hectare threshold (<=4 ha Point vs. >4 ha closed Polygon, zero circles) and debunk 5 field myths',
      'Diagnose and repair all 8 TRACES-NT GeoJSON errors (figure-8 kinks, holes, 6-decimal truncation, string Area)',
      'Separate TRACES-NT’s OpenStreetMap base view from non-binding EU Observatory satellite layers'
    ],
    chapters: [
      {
        id: 'm4-ch1',
        shortTitleFr: 'Règle 4 ha & Mythes',
        shortTitleEn: '4-ha Rule & Myths',
        visualId: 'm4_point_vs_polygon',
        titleFr: 'Pourquoi les coordonnées remplacent le nom de la concession — et les 5 mythes de terrain',
        titleEn: 'Why Plot Coordinates Replaced Concession Names — & 5 Field Myths',
        legalCitation: 'Art. 2(27)-(28), Art. 9(1)(d) & FAQs 1.1, 1.6, 1.10, 1.16',
        paragraphsFr: [
          'Les coordonnées géographiques servent à deux contrôles précis : vérifier par satellite qu’aucune déforestation ou dégradation n’a eu lieu après le {{cutoff}}, et croiser la surface déclarée avec le volume de bois facturé pour repérer d’éventuels rendements suspects.',
          'Point rassurant pour les forêts communautaires et zones rurales : l’absence de titre foncier enregistré n’empêche pas de déclarer la parcelle de récolte si l’exploitation est légale localement (FAQ 1.6 & 1.10), et aucune pièce d’identité personnelle de petit producteur n’est requise sauf s’il est fournisseur direct de l’opérateur UE.'
        ],
        paragraphsEn: [
          'Plot coordinates serve two concrete checks: satellite verification of zero post-{{cutoff}} deforestation or degradation, and harvest-volume plausibility cross-checking hectares against invoiced cubic meters.',
          'Crucial reassurance for rural and community forests: missing land titles or registries do not block geolocation where harvesting is legal de facto under national law (FAQ 1.6 & 1.10), and no personal farmer IDs are required unless they are direct suppliers.'
        ],
        table: {
          headersFr: ['Mythe courant', 'Réalité vérifiée RDUE', 'Base légale'],
          headersEn: ['Common Field Myth', 'Verified EUDR Reality', 'Legal Basis'],
          rowsFr: [
            ['1. Taguer chaque arbre abattu', 'Faux : uniquement la parcelle de récolte (assiette de coupe).', 'Art. 2(28) ; FAQ 1.1'],
            ['2. Un point GPS ou un cercle suffit toujours', 'Faux : point valable uniquement <= 4 ha ; > 4 ha exige un Polygone fermé (les forêts communautaires > 4 ha exigent un Polygone) ; cercles interdits.', 'FAQ 1.8, 1.16'],
            ['3. Réseau 4G requis en forêt profonde', 'Faux : smartphones et GPS portables captent Galileo/GPS hors ligne.', 'FAQ 1.1'],
            ['4. Envoyer le shapefile de 500 Mo de toute la concession', 'Faux : plafond 25 Mo par DDR + risque de « déclaration en excès ».', 'FAQ 1.18, 7.16'],
            ['5. Partager les GPS expose nos fournisseurs', 'Faux : geoLocationConfidential = true masque les parcelles aux clients en aval.', 'FAQ 7.15 ; API v1.2']
          ],
          rowsEn: [
            ['1. GPS-tag every felled tree', 'False: map only the harvest plot (assiette de coupe).', 'Art. 2(28); FAQ 1.1'],
            ['2. One GPS pin or circle works for any size', 'False: Point valid only <=4 ha; >4 ha (incl. community forests) needs closed Polygon; circles banned.', 'FAQ 1.8, 1.16'],
            ['3. Cell signal needed in deep forest', 'False: standard smartphones/handheld GNSS record offline via satellites.', 'FAQ 1.1'],
            ['4. Email a 500 MB whole-concession file', 'False: 25 MB DDS cap + declaration-in-excess disqualification risk.', 'FAQ 1.18, 7.16'],
            ['5. Coordinates expose suppliers to rivals', 'False: geoLocationConfidential = true hides coordinates downstream.', 'FAQ 7.15; API v1.2']
          ]
        },
        voice: {
          roleFr: 'Représentant d’une fédération européenne du commerce du bois',
          roleEn: 'European National Timber Trade Federation Representative',
          quoteFr:
            'Les concessions tropicales ont toutes les informations et un SIG avec leurs coordonnées. Tout est disponible immédiatement, mais elles ne savent pas exactement quoi fournir — alors elles envoient 500 mégaoctets et 100 documents qui submergent les équipes européennes.',
          quoteEn:
            'Tropical concessions have all the information and a GIS system with their coordinates. It is all there, yet they send out a file with 500 megabytes and 100 documents, and employees at the European importer are overwhelmed.',
          takeawayFr: 'Extrayez uniquement les parcelles récoltées actives, jamais toute la concession.',
          takeawayEn: 'Export only active harvest blocks (assiettes de coupe), never entire concession shapefiles.',
          sourceRef: 'Industry Consultation Compendium, Excerpt 1.2'
        }
      },
      {
        id: 'm4-ch2',
        shortTitleFr: '8 Erreurs GeoJSON',
        shortTitleEn: '8 GeoJSON Traps',
        titleFr: 'Les 8 erreurs GeoJSON rejetées par TRACES-NT & le piège de troncature',
        titleEn: 'The 8 GeoJSON Errors Rejected by TRACES-NT & The Truncation Trap',
        legalCitation: 'GeoJSON File Description §9.3–9.5; User Guide §2.2; FAQ 7.16–7.17',
        paragraphsFr: [
          'TRACES-NT exige strictement le format RFC 7946 GeoJSON en WGS84 (EPSG:4326), ordre [longitude, latitude] avec 6 décimales (~10 cm). Pour le Cameroun (8°–16° E, 2°–13° N), inverser [latitude, longitude] déplace votre forêt dans l’océan Indien au large de la Somalie !',
          'Piège subtil de troncature (§9.5) : TRACES-NT tronque tout chiffre au-delà de la 6e décimale. Deux points trop proches (-5.8227391234 et -5.8227394567) fusionnent en un point unique (-5.822739) et peuvent créer une auto-intersection fatale. De même, sur une bordure droite, 7 sommets suffisent au lieu de 168 points espacés de 50 cm (FAQ 7.16) pour rester largement sous 25 Mo (max 1 000 producteurs / 10 000 parcelles par DDR).'
        ],
        paragraphsEn: [
          'TRACES-NT requires RFC 7946 GeoJSON in WGS84 coordinates, ordered [longitude, latitude] with 6 decimal places (~10 cm). In Cameroon (8°–16° E, 2°–13° N), swapping to [latitude, longitude] drops your forest into the Indian Ocean off Somalia.',
          'Watch the 6-decimal truncation trap: TRACES-NT cuts off digits beyond the 6th decimal place. Two vertices spaced centimeters apart (-5.8227391234 and -5.8227394567) collapse into one point (-5.822739), creating a figure-8 crossing. On straight borders, 7 corner vertices beat 168 redundant points and keep files well under 25 MB.'
        ],
        callout: {
          variant: 'sky',
          titleFr: 'Ordre exact : [longitude, latitude] à 6 décimales',
          titleEn: 'Exact Coordinate Rule: [longitude, latitude] at 6 Decimals',
          bodyFr: 'Vérifiez toujours que la longitude est en premier et que Area est un nombre pur (jamais du texte), sinon TRACES-NT lit Area = 0.',
          bodyEn: 'Always verify longitude comes first and that "Area" is a pure number (never quoted text like "3"), otherwise TRACES-NT reads Area = 0.'
        },
        table: {
          headersFr: ['Erreur TRACES-NT', 'Cause technique', 'Réparation client'],
          headersEn: ['TRACES-NT Rejection', 'Technical Cause', 'Client-Side Fix'],
          rowsFr: [
            ['1. Auto-intersection (en huit)', 'Segments qui se croisent ou fusion après troncature à 6 déc.', 'Détecter via turf.kinks() et démêler les sommets.'],
            ['2. Trou intérieur (beignet)', 'Enclave ou anneau intérieur non supporté par TRACES-NT.', 'Scinder le beignet en deux demi-lunes adjacentes sans trou.'],
            ['3. Contour non fermé', '1er sommet != dernier sommet ou < 4 paires.', 'Fermer automatiquement sur le sommet initial.'],
            ['4. LineString interdit', 'Trace GPS de route/rivière au lieu de parcelle fermée.', 'Rejeter LineString ; convertir en Polygone ou Point (<4 ha).'],
            ['5. Précision < 6 déc. ou > 6 déc.', '4 décimales ≈ 11 m d’erreur ; >6 déc. tronquées.', 'Normaliser proprement à 6 décimales.'],
            ['6. Casse / Type Area', '"Area": "3" (texte) vaut 0 dans TRACES-NT !', 'Imposer PascalCase (ProductionPlace, Area) et nombre pur.']
          ],
          rowsEn: [
            ['1. Self-intersection (figure-8)', 'Boundary lines cross or collapse after 6-decimal truncation.', 'Detect via turf.kinks() and untangle vertices.'],
            ['2. Interior polygon hole', 'Doughnut enclave inside a polygon is unsupported.', 'Split the doughnut into two adjacent half-moon polygons.'],
            ['3. Unclosed ring', 'First coordinate pair != last pair, or <4 pairs.', 'Append opening [lon, lat] as closing vertex.'],
            ['4. Forbidden LineString', 'GPS track exported as a line instead of enclosed area.', 'Reject LineString; use closed Polygon or Point (<4 ha).'],
            ['5. Precision <6 or >6 decimals', '4 decimals ≈ 11m error; >6 truncated on upload.', 'Recapture or snap/deduplicate cleanly to 6 decimals.'],
            ['6. Property casing / string Area', '"Area": "3" (string) evaluates to Area = 0 in TRACES-NT!', 'Enforce PascalCase keys and numeric Area.']
          ]
        },
        explorable: {
          titleFr: 'Testeur de géométrie TRACES-NT : Ce fichier passe-t-il le filtre ?',
          titleEn: 'TRACES-NT Geometry Tester: Does This File Pass Upload?',
          promptFr: 'Cliquez sur une géométrie courante au Bassin du Congo pour observer la décision du validateur client :',
          promptEn: 'Click a common Congo Basin plot geometry to see the client-side validator verdict:',
          states: [
            {
              id: 'point_5ha',
              labelFr: 'Point GPS unique sur une parcelle de 5,2 ha',
              labelEn: 'Single GPS Point for a 5.2 ha Harvest Plot',
              outcomeTone: 'danger',
              headlineFr: 'REJETÉ — Polygone fermé obligatoire au-delà de 4,0 ha',
              headlineEn: 'REJECTED — Closed Polygon Mandatory Above 4.0 ha',
              explanationFr: 'Le seuil est <= 4 ha pour un Point (art. 2(28)). Une parcelle de 5,2 ha (> 4 ha) exige un polygone fermé WGS84 à 6 décimales.',
              explanationEn: 'Single GPS points are allowed up to 4.0 ha (Art. 2(28)). A 5.2 ha plot (> 4 ha) requires a closed 6-decimal WGS84 polygon.'
            },
            {
              id: 'swapped_latlon',
              labelFr: 'Polygone 6 décimales avec ordre [latitude, longitude]',
              labelEn: '6-Decimal Polygon Ordered [latitude, longitude]',
              outcomeTone: 'danger',
              headlineFr: 'REJETÉ — Forêt déplacée dans l’océan Indien !',
              headlineEn: 'REJECTED — Forest Dropped in the Indian Ocean!',
              explanationFr: 'RFC 7946 impose [longitude, latitude]. Inverser les axes en Afrique centrale place vos coordonnées hors zone forestière.',
              explanationEn: 'RFC 7946 strictly mandates [longitude, latitude]. Swapping axes in Central Africa places your plot offshore in the ocean.'
            },
            {
              id: 'clean_aac_poly',
              labelFr: 'Polygone AAC fermé · [lon, lat] · 6 déc. · Area numérique',
              labelEn: 'Closed AAC Polygon · [lon, lat] · 6 Decimals · Numeric Area',
              outcomeTone: 'success',
              headlineFr: 'VALIDÉ — Prêt pour TRACES-NT (< 25 Mo)',
              headlineEn: 'VALIDATED — Ready for TRACES-NT Upload (< 25 MB)',
              explanationFr: 'Aucun croisement (turf.kinks = 0), anneau fermé, 6 décimales propres et propriété Area numérique : le fichier passe sans blocage.',
              explanationEn: 'Zero kinks, closed exterior ring, clean 6-decimal precision, and numeric Area: ready for immediate DDS attachment.'
            }
          ]
        }
      },
      {
        id: 'm4-ch3',
        shortTitleFr: 'Observatoire UE',
        shortTitleEn: 'EU Observatory',
        titleFr: 'Observatoire forestier de l’UE : une boussole utile, jamais un verdict juridique',
        titleEn: 'EU Forest Observatory: Useful Compass, Zero Legal Verdict',
        legalCitation: 'EUDR FAQs 7.5 & 9.10–9.10.5; JRC GFC/GFT 2020',
        paragraphsFr: [
          'Surprise fréquente : TRACES-NT affiche uniquement des cartes OpenStreetMap (OSM), sans aucune image satellite (FAQ 7.5). Pour le pré-filtrage visuel au {{cutoff}}, le Centre commun de recherche (JRC) propose les couches gratuites à 10 m de résolution Global Forest Cover 2020 (GFC 2020 v3, précision globale >92 %) et Global Forest Types 2020 (GFT 2020, distinguant forêts primaires, naturelles et plantations).',
          'Règle impérative (FAQ 9.10) : les cartes de l’Observatoire UE sont non obligatoires, non exclusives et dépourvues de toute valeur juridique. En concession naturelle, une coupe sélective légale sous plan d’aménagement crée des ouvertures localisées visibles sur les cartes de perte de couvert : expliquez-les par votre plan d’aménagement et vos permis AAC (zéro conversion forestière). Un écran satellite « vert » ne dispense jamais des 8 piliers.'
        ],
        paragraphsEn: [
          'Common surprise: TRACES-NT displays OpenStreetMap (OSM) base maps with NO satellite imagery (FAQ 7.5). For pre-upload screening against {{cutoff}}, the JRC hosts free 10-meter layers: Global Forest Cover 2020 (GFC 2020 v3, >92% global accuracy) and Global Forest Types 2020 (GFT 2020, distinguishing primary, naturally regenerating, and planted forests).',
          'Mandatory rule (FAQ 9.10): EU Observatory maps are non-mandatory, non-exclusive, and carry zero legal value. In natural concessions, legal selective logging under an approved Annual Cutting Block (AAC) creates localized canopy openings on tree-cover-loss maps—document these with your Management Plan and AAC permits to prove zero forest conversion. A "clean" satellite screen can never declare statutory "Negligible Risk" (Art. 2(26)) or waive legality proof.'
        ],
        chart: {
          titleFr: 'Précision globale indicative des produits cartographiques (FAQ 9.10)',
          titleEn: 'Indicative Overall Accuracy of Spatial Forest Maps (FAQ 9.10)',
          sourceRef: 'European Commission EUDR FAQ 9.10–9.10.3 (JRC)',
          bars: [
            { labelFr: 'Produits mondiaux génériques', labelEn: 'General Global Forest Maps', valueDisplay: '~85%', percentWidth: 85, tone: 'slate' },
            { labelFr: 'Cartes forestières nationales', labelEn: 'National Forest Maps', valueDisplay: '~90%', percentWidth: 90, tone: 'emerald' },
            { labelFr: 'Observatoire UE — GFC 2020 v3 (10 m)', labelEn: 'EU Observatory — GFC 2020 v3 (10m)', valueDisplay: '>92%', percentWidth: 93, tone: 'forest', noteFr: 'Non contraignant juridiquement', noteEn: 'Non-legally binding' }
          ]
        },
        deepDive: {
          titleFr: 'Procédure terrain en 5 étapes (SOP du bloc de coupe jusqu’à l’acheteur UE)',
          titleEn: '5-Step Field-to-Buyer Geolocation SOP',
          paragraphsFr: [
            'Appliquez cette routine terrain 100 % hors ligne pour chaque assiette annuelle de coupe active :'
          ],
          paragraphsEn: [
            'Follow this 100% offline field SOP for every active annual cutting block (assiette de coupe):'
          ],
          table: {
            headersFr: ['Étape', 'Action terrain / scierie', 'Cible de vérification'],
            headersEn: ['Step', 'Field / Mill Action', 'Verification Target'],
            rowsFr: [
              ['1. Capture', 'Relever le périmètre hors ligne (smartphone / GNSS Galileo).', 'WGS84, >= 6 décimales.'],
              ['2. Seuil 4 ha', 'Point <= 4 ha ; Polygone fermé > 4 ha (zéro cercle).', 'Parcelles non contiguës séparées.'],
              ['3. Nettoyage', 'Fermer l’anneau, ôter trous/croisements, simplifier les droites.', 'Area numérique, PascalCase, <= 25 Mo.'],
              ['4. Périmètre', 'Inclure uniquement les parcelles du lot (zéro concession entière).', '1 fichier GeoJSON par pays.'],
              ['5. Confidentialité', 'Demander geoLocationConfidential = true + archiver 5 ans.', 'Preuves terrain + plan d’aménagement.']
            ],
            rowsEn: [
              ['1. Capture', 'Walk active cutting block offline (smartphone / GNSS).', 'WGS84, >= 6 decimal places.'],
              ['2. 4-ha Rule', 'Point <=4 ha; closed Polygon >4 ha (no circles).', 'Unconnected parcels mapped separately.'],
              ['3. Clean', 'Close ring, fix kinks/holes, drop redundant vertices.', 'Numeric Area, PascalCase, <= 25 MB.'],
              ['4. Scope', 'Include only plots contributing to the batch.', 'Separate GeoJSON per harvest country.'],
              ['5. Privacy', 'Request geoLocationConfidential = true + archive 5 years.', 'Pair with management plan & photos.']
            ]
          }
        },
        quickCheck: {
          personaFr: 'Message de votre responsable SIG',
          personaEn: 'Message from your GIS Technician',
          questionFr:
            '« Pour gagner du temps, j’ai exporté le shapefile complet de notre concession UFA (180 000 ha, 420 Mo) et j’ai mis les points GPS des 12 arbres abattus. On envoie ça ? »',
          questionEn:
            '"To save time, I exported our entire UFA concession boundary (180,000 ha, 420 MB) with pins on 12 felled trees. Should we send this?"',
          options: [
            { id: 'A', labelFr: 'Oui, plus il y a de données, mieux c’est.', labelEn: 'Yes—more data proves thoroughness.', isCorrect: false },
            { id: 'B', labelFr: 'Non ! Exportez uniquement les assiettes de coupe actives (< 25 Mo), en polygones fermés (> 4 ha) à 6 décimales.', labelEn: 'No! Export only the active harvest plots (< 25 MB) as closed 6-decimal polygons (> 4 ha)—never the whole concession.', isCorrect: true }
          ],
          explanationFr: 'Un fichier > 25 Mo est rejeté par TRACES-NT et déclarer toute la concession déclenche le risque de « déclaration en excès ».',
          explanationEn: 'TRACES-NT rejects payloads over 25 MB, and declaring unharvested concession blocks creates unnecessary "declaration in excess" disqualification risk.'
        }
      }
    ],
    takeawaysFr: [
      'Cartographiez la parcelle active (pas chaque arbre, pas toute la concession) en WGS84 à 6 décimales.',
      '<= 4 ha = Point ou Polygone ; > 4 ha = Polygone fermé sans trou ni croisement, <= 25 Mo.',
      'Dans l’Atelier pratique, corrigez un GeoJSON défectueux sur notre canevas schématique hors ligne.'
    ],
    takeawaysEn: [
      'Map only active harvest plots (not individual trees, not whole concessions) in 6-decimal WGS84.',
      '<=4 ha = Point or Polygon; >4 ha = closed Polygon with zero holes or kinks, <=25 MB.',
      'In the Interactive Lab, repair a broken Congo Basin GeoJSON offline on the Schematic Canvas.'
    ],
    references: [
      'European Parliament and Council (2023). Regulation (EU) 2023/1115 (EUDR), Articles 2(4), 2(7)–(11), 2(27)–(28), 8, 9(1)(d), 16, and 18.',
      'European Commission (2025–2026). EUDR FAQs (1.1, 1.6, 1.8, 1.10, 1.16, 1.18, 1.19, 4.2, 7.5, 7.13, 7.15–7.17, 9.10–9.10.5).',
      'European Commission (2024–2025). GeoJSON File Description (Operator API Reference §9) & User Guide (§2.2).',
      'European Forest Institute (EFI, 2024). Unpacking Geolocation Requirements under the EUDR (Geolocation_FactSheet.pdf).',
      'BLE LiveEO Summit (2025) & JRC EU Observatory on Deforestation and Forest Degradation (GFC 2020 v3 & GFT 2020).'
    ]
  },

  5: {
    moduleId: 5,
    subtitleFr:
      'Ségrégation physique en scierie, déclaration en excès (FIFO 200 %), rendements anti-blanchiment, hubs tiers et corridor RCA–Cameroun–Douala',
    subtitleEn:
      'Physical yard segregation, declaration in excess (200% FIFO), anti-laundering conversion yields, third-country hubs & CAR–Cameroon–Douala corridor',
    executiveSummaryFr:
      'Des polygones GeoJSON impeccables deviennent inutilisables dès que des grumes sans GPS sont mélangées dans le parc à bois. Ce module explique pourquoi le RDUE interdit strictement le bilan massique (y compris FSC Mix Credit), comment la « déclaration en excès » résout le sciage industriel sans tracer chaque planche à un arbre unique, comment la tolérance FAO de ±15 % détecte le blanchiment, et comment sécuriser les 5 postes CEMAC du corridor RCA–Douala.',
    executiveSummaryEn:
      'Spotless forest GeoJSON fails the instant un-geolocated logs mix at the sawmill gate. This module explains why EUDR bans mass balance (including FSC Mix Credit), how "declaration in excess" lets mills saw batches without tagging individual boards, how the ±15% FAO yield ceiling spots timber laundering, and how to document the CAR–Cameroon–Douala corridor.',
    storyBridgeFr:
      'Chapitre 5 : Vos parcelles forestières sont validées. Les grumes entrent maintenant dans le parc de la scierie et roulent vers le port. Voyons comment empêcher qu’un seul camion non vérifié ne ruine toute votre expédition.',
    storyBridgeEn:
      'Hero Shipment — Stop 5 (At the Sawmill & Transit Corridor): Our mapped Sapelli logs now enter the mill yard and travel toward Douala port. See how to keep one unverified truck from disqualifying the entire 22-ton shipment.',
    learningGoalsFr: [
      'Comprendre pourquoi le sciage industriel utilise la ségrégation par lots (et non le suivi planche-par-arbre)',
      'Appliquer l’interdiction du bilan massique et les règles de « déclaration en excès » (FIFO 200 %)',
      'Réconcilier les volumes grumes → sciages (rendement de 42 %, tolérance FAO de ±15 %, masse nette netWeight en kg)',
      'Préserver l’origine dans les hubs asiatiques et documenter le corridor RCA → Cameroun → Douala (Arrêté 00135)'
    ],
    learningGoalsEn: [
      'Design physical log-yard segregation shifts that replace banned mass-balance credits',
      'Apply bounded "declaration in excess" (200% FIFO) without cherry-picking plot coordinates',
      'Reconcile log-to-sawnwood yields (42% baseline, +15% FAO ceiling) and weighed netWeight (kg)',
      'Preserve harvest origin through third-country hubs and document CAR-to-Douala transit seals'
    ],
    chapters: [
      {
        id: 'm5-ch1',
        shortTitleFr: 'Tri en scierie',
        shortTitleEn: 'Yard Segregation',
        visualId: 'm5_yard_and_douala',
        titleFr: 'Ségrégation physique, interdiction du bilan massique et « déclaration en excès »',
        titleEn: 'Physical Segregation, Zero Mass Balance & "Declaration in Excess"',
        legalCitation: 'EUDR FAQs 1.5, 1.17–1.18; Infographics Text Box 8; Guidance Footnote 17',
        paragraphsFr: [
          'Le RDUE n’exige pas d’imprimer les coordonnées d’un arbre précis sur chaque planche — mais il interdit formellement le bilan massique (mélanger du bois vérifié et non vérifié même sous couvert de crédits FSC/PEFC Mix). Dès que du bois sans GPS se mélange à un lot UE de manière inséparable, 100 % du lot est disqualifié (FAQ 1.5).',
          'Pour les scieries industrielles, la solution légale est la ségrégation physique par poste/parc couplée à la « déclaration en excès » (FAQ 1.17–1.18) : déclarez TOUTES les parcelles 100 % vérifiées entrées dans le parc depuis le dernier vidage complet (ou jusqu’à 200 % de la capacité en FIFO continu). Attention : choisir « x parcelles pour x volume » est illégal, et une seule parcelle non conforme disqualifie tout le lot.'
        ],
        paragraphsEn: [
          'EUDR does not force you to stamp one tree’s GPS onto every board. However, it strictly BANS mass balance—meaning you cannot blend verified and unverified logs, even under FSC or PEFC Mix Credit. Once un-geolocated wood enters an EU run inseparably, 100% of the batch is disqualified.',
          'The legal solution for sawmills is physical yard and shift segregation paired with "declaration in excess." Declare ALL 100%-verified plots that entered the yard since it was last emptied (up to 200% storage capacity under FIFO). Never cherry-pick "x plots for x output," and remember one bad plot disqualifies the entire batch.'
        ],
        callout: {
          variant: 'forest',
          titleFr: 'Zéro bilan massique : Quarantaine immédiate hors Parc UE',
          titleEn: 'Zero Mass Balance: Quarantine Any Unverified Truck Immediately',
          bodyFr: 'Même 5 % de grumes sans GPS mélangées à un lot export UE invalident 100 % du conteneur.',
          bodyEn: 'Even 5% un-geolocated logs blended into an EU-bound mill run disqualifies 100% of the exported container.'
        },
        voice: {
          roleFr: 'Concessionnaire & exportateur de bois tropicaux',
          roleEn: 'Tropical Timber Concessionaire & Exporter',
          quoteFr:
            'Un colis de bois comporte 40 pièces qui peuvent venir de 40 arbres différents. Nous pouvons vous dire quels arbres ont été sciés entre 8h00 et 12h00 aujourd’hui, mais nous ne pouvons pas dire de quel arbre précis vient cette planche précise.',
          quoteEn:
            'A wood package has maybe 40 pieces, and those 40 pieces might come from 40 different trees. We can tell you which trees were sawn between 8:00 and 12:00 today, but we cannot tell you this specific board came from that specific tree.',
          takeawayFr: 'La ségrégation par créneau de sciage + déclaration en excès de tous les lots conformes répond exactement à cette réalité.',
          takeawayEn: 'Dedicated EU milling shifts + declaring all verified plots in excess solves industrial reality cleanly.',
          sourceRef: 'World Bank / EUDR CIB Compendium, Excerpt 2.1'
        }
      },
      {
        id: 'm5-ch2',
        shortTitleFr: 'Rendement ±15 %',
        shortTitleEn: '±15% Yield Check',
        titleFr: 'Réconciliation volumétrique (FAO ±15 %) : déjouer le blanchiment par la porte latérale',
        titleEn: 'Volumetric Reconciliation (FAO ±15%): Catching "Side-Door" Timber Laundering',
        legalCitation: 'FAO Timber Traceability (2023, Box 3) & Operator API v1.2',
        paragraphsFr: [
          'Pour détecter les grumes illégales glissées en scierie (« side-door laundering »), les autorités comparent les m³ de grumes vérifiées entrantes aux sciages exportés. Pour le bois dur tropical (ex. Sapelli, densité ~650 kg/m³), un rendement typique est de 42 % (plage 35–48 %). Les systèmes nationaux (ex. SEINEF) admettent ~±15 % de tolérance de mesure (écorce, courbure), soit 48,3 m³ max pour 100 m³ de grumes. Déclarer 60 m³ déclenche une alerte rouge.',
          'N’oubliez pas : TRACES-NT (API v1.2) a rendu obsolète le champ volume seul et exige le netWeight en kilogrammes pesés (hors palettes) + unité supplémentaire (m³).'
        ],
        paragraphsEn: [
          'To detect illegal logs slipped through a mill’s "side door", authorities compare verified input log m³ against exported sawnwood. For tropical hardwood (e.g., Sapelli ~650 kg/m³), typical recovery is 42% (35–48% band). National tracking systems allow roughly ±15% measurement tolerance (bark, bow, kerf), capping 100 m³ of logs at ~48.3 m³ sawnwood. Declaring 60 m³ triggers a timber-laundering red flag.',
          'Remember: TRACES-NT (API v1.2) deprecated standalone volume in favor of weighed netWeight (kg, excluding pallets) plus supplementaryUnit (m³).'
        ],
        chart: {
          titleFr: 'Exemple sur 100 m³ de grumes Sapelli vérifiées (Rendement & seuil d’alerte)',
          titleEn: 'Illustrative 100 m³ Verified Sapelli Lot (Yield & Laundering Alert Zone)',
          sourceRef: 'FAO Timber Traceability (2023, Box 3)',
          bars: [
            { labelFr: 'Sciages attendus (42 % rendement)', labelEn: 'Expected Sawnwood (42% yield)', valueDisplay: '42.0 m³ (~27 300 kg)', percentWidth: 70, tone: 'emerald' },
            { labelFr: 'Plafond tolérance FAO (+15 %)', labelEn: 'Upper FAO Tolerance (+15%)', valueDisplay: '48.3 m³ (~31 395 kg)', percentWidth: 80, tone: 'amber', noteFr: 'Bordereaux requis', noteEn: 'Tally backup needed' },
            { labelFr: 'Excédent inexpliqué (60 % rendement)', labelEn: 'Unexplained Excess (60% yield)', valueDisplay: '60.0 m³ (~39 000 kg)', percentWidth: 100, tone: 'red', noteFr: 'ALERTE BLANCHIMENT', noteEn: 'LAUNDERING RED FLAG' }
          ]
        },
        explorable: {
          titleFr: 'Testeur Chaîne de Contrôle : Mélange & Rendement Scierie',
          titleEn: 'Chain-of-Custody Stress Tester: Mixing & Mill Yield',
          promptFr: 'Choisissez un scénario de scierie pour voir si le conteneur passe l’inspection :',
          promptEn: 'Select a mill scenario to inspect whether the container survives customs audit:',
          states: [
            {
              id: 'mix_20pct',
              labelFr: '80 % grumes GPS + 20 % grumes sans GPS (bilan massique)',
              labelEn: '80% GPS Logs + 20% Non-GPS Logs (Mass Balance)',
              outcomeTone: 'danger',
              headlineFr: 'CONTENEUR ENTIER DISQUALIFIÉ (Zéro bilan massique)',
              headlineEn: 'ENTIRE CONTAINER DISQUALIFIED (Zero Mass Balance)',
              explanationFr: 'Sous le Guide UE Note 17, le crédit de bilan massique est interdit : les 20 % sans GPS contaminent 100 % du lot.',
              explanationEn: 'Under EU Guidance Footnote 17, mass-balance credits are banned: the 20% un-geolocated wood invalidates 100% of the lot.'
            },
            {
              id: 'yield_44pct',
              labelFr: '100 % grumes GPS · 100 m³ grumes → 44 m³ sciages',
              labelEn: '100% GPS Logs · 100 m³ Logs → 44 m³ Sawnwood',
              outcomeTone: 'success',
              headlineFr: 'CONFORME — Rendement 44 % dans la norme tropicale',
              headlineEn: 'COMPLIANT — 44% Recovery Within Hardwood Band',
              explanationFr: 'Ségrégation physique respectée et rendement dans la bande 35–48 % (sous le plafond FAO +15 %).',
              explanationEn: 'Physical segregation maintained and recovery sits cleanly inside the 35–48% tropical hardwood range.'
            },
            {
              id: 'yield_62pct',
              labelFr: '100 m³ grumes GPS → 62 m³ sciages exportés',
              labelEn: '100 m³ GPS Logs → 62 m³ Exported Sawnwood',
              outcomeTone: 'danger',
              headlineFr: 'ALERTE BLANCHIMENT — Excédent au-delà de +15 % FAO',
              headlineEn: 'LAUNDERING ALERT — Exceeds FAO +15% Cap',
              explanationFr: 'Un rendement de 62 % sur bois dur tropical signale l’introduction probable de grumes non tracées par la porte latérale.',
              explanationEn: 'A 62% hardwood yield triggers an immediate side-door timber laundering investigation.'
            }
          ]
        }
      },
      {
        id: 'm5-ch3',
        shortTitleFr: 'Transit Douala',
        shortTitleEn: 'Douala Transit',
        titleFr: 'Hubs de transformation (Chine/Inde) & Corridor RCA → Cameroun → Douala',
        titleEn: 'Third-Country Hubs (China/India) & The CAR → Cameroon → Douala Corridor',
        legalCitation: 'Art. 2(24), Art. 13(1), FAQ 1.28 & Cameroon Order N° 00135/MINFOF/CAB',
        paragraphsFr: [
          'Les données WITS 2024 montrent d’importants flux de bois du Gabon, du Cameroun et du Congo transformés en Chine et en Inde puis réexportés vers la Belgique, la Tchéquie et l’Autriche. Règle absolue : le niveau de risque suit toujours le pays de RÉCOLTE (ex. Gabon Faible Risque), jamais l’usine asiatique, et le GeoJSON doit survivre jusqu’à l’importateur UE.',
          'En RCA (où la forêt représente ~11 % du PIB et ~13 % des exportations ; TRAFFIC, 2023), le bois transite par le Cameroun (Risque Standard) vers Douala. Sous l’Arrêté camerounais n° 00135/MINFOF/CAB (22 oct. 2020), 5 des 19 postes de contrôle nationaux sont dédiés exclusivement au transit CEMAC. Pour satisfaire l’article 13(1), conservez lettre de voiture RCA, visas des 5 postes CEMAC, registre continu des scellés et manifeste du port de Douala.'
        ],
        paragraphsEn: [
          'Large volumes of Congo Basin timber are milled in China or India before reaching Belgium, Czechia, or Austria. Country risk tiering always follows the HARVEST country (such as Low-Risk Gabon), never the third-country factory, and plot GeoJSON must survive intact to the EU buyer.',
          'For landlocked CAR, timber crosses Standard-Risk Cameroon to Douala port. Cameroon reserves 5 of its 19 checkpoints exclusively for CEMAC transit. To satisfy Article 13(1) non-substitution rules, bundle the CAR waybill, CEMAC post stamps, intact container seal logs, and the Douala port manifest.'
        ],
        table: {
          headersFr: ['Étape corridor RCA–Douala', 'Exigence réglementaire', 'Pièce pour le dossier acheteur'],
          headersEn: ['CAR–Douala Corridor Stage', 'Regulatory Rule', 'Evidence for Buyer Data Pack'],
          rowsFr: [
            ['1. Scierie RCA', 'Ségrégation physique + lettre de voiture LAS/APV', 'Lettre de voiture signée, identifiant du lot, n° de scellé initial'],
            ['2. Postes CEMAC Cameroun', 'Arrêté 00135 : 5 postes exclusifs sur 19 + codes-barres SIGIF 2', 'Visa d’entrée frontière + scan POS / registre CEMAC'],
            ['3. Corridor route/rail', 'Preuve anti-mélange avec bois camerounais (Art. 13(1))', 'Registre continu d’intégrité des scellés + horodatage'],
            ['4. Port de Douala', 'Empotage et réconciliation volume départ = export', 'Manifeste portuaire, connaissement (B/L), netWeight kg']
          ],
          rowsEn: [
            ['1. CAR Loading Point', 'Physical segregation + CAR LAS/VPA paper waybill', 'Signed waybill, batch ID, initial truck/container seal'],
            ['2. Cameroon CEMAC Posts', 'Order 00135: 5 exclusive transit posts of 19 + SIGIF 2 barcodes', 'Border entry stamp + CEMAC post log / POS scan'],
            ['3. Road / Rail Corridor', 'Anti-substitution & non-mixing proof (Art. 13(1))', 'Continuous intact seal log + dispatch timestamps'],
            ['4. Port of Douala Export', 'Containerization & departure-to-port volume match', 'Port export manifest, Bill of Lading, netWeight kg']
          ]
        },
        voice: {
          roleFr: 'Négociant international de bois',
          roleEn: 'International Timber Trader',
          quoteFr:
            'Dans certains grands hubs de transformation tiers, si vous demandez quelle diligence a été faite sur le bois africain, on vous répond : « Quelle case voulez-vous qu’on coche ? ». C’est pourquoi nous préférons acheter directement dans des pays dotés de systèmes vérifiables.',
          quoteEn:
            'In some major third-country hubs, when you ask what due diligence was done on African wood, they reply: "What box do you want ticked?" So we prefer buying from origins with authentic, verifiable digital trails.',
          takeawayFr: 'Les exportateurs du Bassin du Congo dotés de dossiers vérifiables prennent l’avantage sur les intermédiaires opaques.',
          takeawayEn: 'Congo Basin mills delivering tamper-evident origin packs win direct European contracts over opaque hubs.',
          sourceRef: 'World Bank / EUDR CIB Compendium, Excerpt 1.7'
        },
        deepDive: {
          titleFr: 'Protocole de terrain en 4 étapes : Ségrégation physique en scierie PME',
          titleEn: '4-Step Shop-Floor Protocol: Physical Segregation in a Congo Basin Mill',
          paragraphsFr: [
            '1. Parc à grumes séparé : matérialisez une zone physique « LOT UE — GPS VÉRIFIÉ » distincte par marquage couleur sur les billes et numéros d’abattage SIGIF/SIVL.',
            '2. Campagne de sciage dédiée : nettoyez la ligne avant de lancer un lot UE ; consignez heure début/fin, volume entrant (m³), sciages sortants (m³) et masse nette pesée hors palettes (netWeight kg).',
            '3. Quarantaine immédiate : tout camion arrivé sans polygone validé ou avec un scellé brisé est garé en zone « NON-UE » — jamais mélangé à un lot export UE.',
            '4. Dossier transit RCA → Douala : agrafez et numérisez lettre de voiture RCA, visas des 5 postes CEMAC (Arrêté 00135), journal de scellés et connaissement portuaire.'
          ],
          paragraphsEn: [
            '1. Dedicated Log Yard Bay: Physically mark an "EU LOT — GPS VERIFIED" zone with distinct paint codes linked to SIGIF/SIVL felling numbers.',
            '2. Dedicated Sawing Shift: Clear the line before cutting an EU batch; record start/end timestamps, verified log input (m³), sawnwood output (m³), and weighed netWeight (kg, excluding pallets).',
            '3. Instant Quarantine Gate: Any truck arriving without validated plot polygons or with a broken transit seal is routed to the "NON-EU" yard—never blended.',
            '4. CAR → Douala Transit Pack: Scan and bundle the CAR waybill, stamps from Cameroon’s 5 exclusive CEMAC posts (Order 00135), continuous seal register, and Douala Bill of Lading.'
          ]
        },
        quickCheck: {
          personaFr: 'Question de votre directeur de production',
          personaEn: 'Question from your Production Manager',
          questionFr:
            '« Nous avons scié 100 m³ de grumes de Sapelli conformes (rendement habituel 42 %). Mais un client demande 58 m³ et il nous reste 16 m³ de sciages non géolocalisés d’un autre lot. On complète ? »',
          questionEn:
            '"We milled 100 m³ of verified Sapelli logs (42% typical yield). A buyer wants 58 m³, and we have 16 m³ of un-geolocated sawnwood from another batch. Can we top up the container?"',
          options: [
            { id: 'A', labelFr: 'Oui, tant que le total reste sous 60 %.', labelEn: 'Yes, as long as total yield stays under 60%.', isCorrect: false },
            { id: 'B', labelFr: 'Non ! Ce mélange + un rendement de 58 % dépassent la tolérance FAO (+15 %) et déclenchent une alerte de blanchiment.', labelEn: 'No! Mixing unverified wood and claiming 58% yield exceeds the +15% FAO ceiling (48.3 m³ max) and triggers a laundering alert.', isCorrect: true }
          ],
          explanationFr: 'Le plafond FAO (+15 % sur 42 %) est de 48,3 m³ max pour 100 m³ de grumes. Tout mélange sans GPS disqualifie le lot entier.',
          explanationEn: 'For 100 m³ of logs at 42% baseline, the +15% FAO tolerance caps output at 48.3 m³. Topping up with un-geolocated wood disqualifies the entire container.'
        }
      }
    ],
    takeawaysFr: [
      'Zéro bilan massique : mettez immédiatement en quarantaine tout camion contenant du bois sans GPS.',
      'Vérifiez la cohérence des rendements (35–48 %, plafond FAO +15 %) et la masse nette pesée (netWeight kg).',
      'Dans l’Atelier pratique, relevez le défi des 72 h en scierie et exportez votre fiche de preuve FR/EN.'
    ],
    takeawaysEn: [
      'Zero mass balance: quarantine any truck carrying un-geolocated wood immediately.',
      'Reconcile conversion yields (35–48%, FAO +15% cap) and weighed netWeight (kg).',
      'In the Interactive Lab, survive the 72h Mill & Transit simulation and export your Proof Sheet.'
    ],
    references: [
      'European Commission (2023–2026). Regulation (EU) 2023/1115; Guidance v3 (C(2026) 3896); EUDR FAQs (5th Ed., May 2026); Supply Chain Infographics 4th Ed.',
      'FAO (2023). Timber Traceability: A Management Tool for Governments (Box 3: Conversion Factors & Measurement Tolerances).',
      'TRAFFIC (2023). Overview of Timber Traceability Systems in the Six Congo Basin Countries (Cameroon Order N° 00135/MINFOF/CAB; CAR forestry GDP/export share).',
      'Cosimo, L. H. E., et al. (2024). Voluntary sustainability standards and the EUDR. Forest Policy and Economics, 164, 103235.',
      'World Bank (2026). Mapping EUDR Exposure (P180639; WITS 2024) & Anonymized Practitioner Compendium (Excerpts 1.7, 2.1, 3.4).'
    ]
  }
};
