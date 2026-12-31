import type { ModuleLesson } from './lessonTypes';

export const BLOCK_4_LESSONS: Record<number, ModuleLesson> = {
  9: {
    moduleId: 9,
    subtitleFr:
      'Engagement légal Art. 4(3), 7 blocs Annexe II, DDR Multi-lots (1 an) vs déclaration mère (Group Head > 25 Mo), machine à 7 états et 4 verrous des 72 heures',
    subtitleEn:
      'Binding Art. 4(3) promise, 7 Annex II blocks, Multi-Batch (1-yr) vs. Group Head (>25 MB), 7-state lifecycle, and 4 hard 72-hour locks',
    executiveSummaryFr:
      'Une DDR n’est pas un simple formulaire douanier : c’est une promesse juridique contraignante (art. 4(3)) dont le Numéro de Référence doit être obtenu AVANT le dépôt de la déclaration en douane UE (art. 26(4)). Ce module distingue DDR unique, DDR Multi-lots (max 12 mois) et Group Head (>25 Mo — verrouillant les membres en GROUPED sans addition automatique des masses), et détaille les 4 verrous qui bloquent toute modification dans les 72 heures.',
    executiveSummaryEn:
      'A Due Diligence Statement (DDS) is not routine customs paperwork—it is a binding legal promise (Article 4(3)) whose Reference Number must be ready BEFORE filing the EU customs declaration. Learn when to use a Single DDS, a Multi-Batch DDS (up to 12 months), or a Group Head (> 25 MB), and avoid the 4 hard locks inside the 72-hour edit window.',
    storyBridgeFr:
      'Bloc 4 · Chapitre 9 : Votre dossier acheteur arrive chez l’importateur européen (ou vous dédouanez en DDP). Avant d’ouvrir TRACES-NT, maîtrisons les règles juridiques et le cycle de vie d’une Déclaration de Diligence Raisonnée (DDR).',
    storyBridgeEn:
      'Our 22-ton Sapelli Data Pack has arrived at the EU buyer (or your DDP customs broker). Before logging into TRACES-NT, let’s master how a Due Diligence Statement works and when a Reference Number locks.',
    learningGoalsFr: [
      'Comprendre la promesse en 3 parties de l’article 4(3) et les fenêtres de dépôt (avant douane / après récolte)',
      'Vérifier les 7 blocs obligatoires Annexe II et l’absence de cumul de DDR sur un même lot (FAQ 5.19)',
      'Choisir entre DDR Unique, Multi-lots (12 mois) et déclaration mère (Group Head > 25 Mo) sans tomber dans le verrou GROUPED',
      'Maîtriser les 7 états (NEW → ARCHIVED), les 4 verrous des 72 h et la différence Référence vs Vérification'
    ],
    learningGoalsEn: [
      'Verify the 3-part legal promise and strict filing window (after harvest, before EU customs)',
      'Check all 7 mandatory Annex II fields and prevent duplicate statements on the same batch',
      'Choose between Single, Multi-Batch (12 months), and Group Head (> 25 MB) without triggering locks',
      'Manage the 72-hour edit window, 4 hard locks, and Reference vs. Verification numbers'
    ],
    chapters: [
      {
        id: 'm9-ch1',
        shortTitleFr: 'Promesse Art. 4(3)',
        shortTitleEn: 'Art. 4(3) Promise',
        visualId: 'm9_dds_tree',
        titleFr: 'Une promesse légale contraignante (Art. 4(3)) & les 7 blocs Annexe II',
        titleEn: 'A Binding Legal Promise (Art. 4(3)) & The 7 Mandatory Annex II Blocks',
        legalCitation: 'Art. 4(1)-(3), Art. 26(4), Annex II & FAQs 5.19–5.21',
        paragraphsFr: [
          'Soumettre une DDR engage légalement l’opérateur sur 3 points : diligence exercée (art. 8), risque nul ou négligeable (art. 3a & 3b), et responsabilité juridique complète. Timing strict : impossible de déposer avant la récolte des arbres (FAQ 5.21 — même si un meuble n’est pas encore fabriqué), et obligatoire AVANT le dépôt de la déclaration en douane UE (FAQ 5.20).',
          'Attention (FAQ 5.19) : un même opérateur ne peut pas couvrir le même lot physique par plusieurs DDR, et les 7 blocs Annexe II (EORI, Activité IMPORT/EXPORT/DOMESTIC sans TRADE, Code SH, Nom commun + latin EPPO, netWeight kg hors palettes + unité sup., GeoJSON <= 25 Mo, geoLocationConfidential) doivent concorder avec la douane.'
        ],
        paragraphsEn: [
          'Filing a Due Diligence Statement (DDS) binds the operator to 3 legal promises: due diligence was done, deforestation and legality risk is zero or negligible, and the operator accepts full legal liability. Timing is strict: trees must already be cut before filing, and you must hold the Reference Number BEFORE lodging the EU customs declaration.',
          'Never file two statements for the same physical timber batch. Every statement must match customs across 7 blocks: EORI number, Activity (IMPORT, EXPORT, or DOMESTIC—never TRADE), HS code, Common + Latin species name, net weight in kg (excluding pallets), GeoJSON <= 25 MB, and plot privacy toggle.'
        ],
        voice: {
          roleFr: 'Responsable conformité d’un importateur UE à Anvers',
          roleEn: 'EU Importer Compliance Officer (Antwerp)',
          quoteFr:
            'Beaucoup d’exportateurs pensent que le N° de Référence DDR s’obtient après le dédouanement. En réalité, notre déclarant en douane ne peut même pas valider l’entrée sans ce numéro en Case 44.',
          quoteEn:
            'Many exporters think the DDS Reference Number can be added after customs arrival. In reality, our customs broker cannot even submit the import declaration without that number upfront.',
          takeawayFr: 'Transmettez votre dossier acheteur 5 à 7 jours avant embarquement pour que l’acheteur génère le N° de Référence à temps.',
          takeawayEn: 'Send your Data Pack 5–7 days before vessel loading so the EU buyer can generate the Reference Number in time.',
          sourceRef: 'World Bank / EU Importer Consultations (2026)'
        },
      },
      {
        id: 'm9-ch2',
        shortTitleFr: 'Groupage & 72 h',
        shortTitleEn: 'Grouping & 72h',
        titleFr: 'Multi-lots (1 an) vs déclaration mère (> 25 Mo) & les 4 verrous de la fenêtre 72 h',
        titleEn: 'Multi-Batch (1-Yr) vs. Group Head (>25 MB) & The 4 Hard 72-Hour Locks',
        legalCitation: 'User Guide §3 & §7; Operator API v1.2 §4.1.3; FAQ 3.6 & 5.19',
        paragraphsFr: [
          'Ne confondez pas : (1) la DDR Multi-lots couvre plusieurs conteneurs jusqu’à 12 mois, mais une mesure officielle sur cette DDR bloque tous les lots associés ; (2) le Group Head combine jusqu’à 1 000 déclarations AVAILABLE (2 000 API V3) quand les polygones dépassent 25 Mo — mais les déclarations membres passent au statut GROUPED (immuables) et TRACES-NT N’ADDITIONNE PAS les masses nettes sur le Group Head !',
          'Cycle de vie : NEW → DRAFT → SUBMITTED → AVAILABLE (archivé auto après 6 mois). Après obtention du statut AVAILABLE, l’opérateur a 72 heures pour modifier ou retirer la DDR — mais 4 verrous bloquent immédiatement même avant 72h.'
        ],
        paragraphsEn: [
          'Choose the right filing structure: (1) a Single DDS covers one container cleanly; (2) a Multi-Batch DDS covers repeat shipments up to 12 months, yet one official alert freezes every linked batch; (3) a Group Head links up to 1,000 statements (2,000 in API V3) when GeoJSON exceeds 25 MB—but member statements lock as GROUPED and TRACES-NT does NOT auto-sum net weights onto the Group Head!',
          'Lifecycle flow: NEW → DRAFT → SUBMITTED → AVAILABLE (auto-archived after 6 months). Once AVAILABLE, operators have 72 hours to amend or withdraw—unless one of 4 hard locks triggers first (customs declaration lodged, referenced downstream, Group Head member, or Authority check).'
        ],
        callout: {
          variant: 'amber',
          titleFr: 'La déclaration mère (Group Head) n’additionne jamais les poids automatiquement',
          titleEn: 'Group Head Never Auto-Sums Member Weights',
          bodyFr: 'Si vous regroupez 3 DDR membres dans une déclaration mère (> 25 Mo), saisissez toujours manuellement le poids net total (netWeight en kg) sur la déclaration mère, et sachez que les membres deviennent immuables (GROUPED).',
          bodyEn: 'When linking 3 member statements into a Group Head (> 25 MB), you must type the combined netWeight (kg) manually on the Group Head—and member statements lock permanently as GROUPED.'
        },
        table: {
          captionFr: 'Comparatif : DDR Unique vs Multi-lots (12 mois) vs déclaration mère (> 25 Mo)',
          captionEn: 'Comparison: Single DDS vs. Multi-Batch (12-Mo) vs. Group Head (> 25 MB)',
          headersFr: ['Option', 'Quand l’utiliser', 'Piège principal'],
          headersEn: ['Structure', 'When to Use It', 'Key Trap to Avoid'],
          rowsFr: [
            ['DDR Unique', '1 lot ou 1 connaissement (< 25 Mo GeoJSON)', 'Ne jamais créer 2 DDR pour le même lot physique'],
            ['DDR Multi-lots', 'Flux réguliers même origine/essence (max 12 mois)', 'Une alerte sur 1 conteneur gèle toute la DDR'],
            ['Déclaration mère (Group Head)', 'Polygones > 25 Mo scindés en DDR membres', 'Les membres passent à GROUPED ; poids total à saisir à la main']
          ],
          rowsEn: [
            ['Single DDS', '1 consignment or Bill of Lading (< 25 MB GeoJSON)', 'Never file 2 separate DDSs for the same physical wood'],
            ['Multi-Batch DDS', 'Repeat batches from same origin/species (max 12 mo)', 'An official alert on 1 container freezes the entire batch'],
            ['Group Head', 'Plot polygons > 25 MB split into member files', 'Members lock as GROUPED; total netWeight must be typed manually']
          ]
        },
        quickCheck: {
          personaFr: 'Importateur PME à Rotterdam',
          personaEn: 'Rotterdam SME Importer',
          questionFr: 'Vous avez déposé une DDR il y a 29 heures (dans la fenêtre de 72 h), mais votre transitaire a déjà inscrit son N° de Référence sur la déclaration en douane. Pouvez-vous encore corriger le poids net ?',
          questionEn: 'You filed a DDS 29 hours ago (inside the 72h window), but your customs broker already entered its Reference Number on the import declaration. Can you still edit the net weight?',
          options: [
            {
              id: 'yes_72h',
              labelFr: 'Oui, tant que les 72 heures ne sont pas écoulées.',
              labelEn: 'Yes, because 29 hours is still inside the 72-hour edit window.',
              isCorrect: false
            },
            {
              id: 'no_customs_lock',
              labelFr: 'Non : l’inscription en douane déclenche un verrou douanier permanent (Customs Lock).',
              labelEn: 'No: lodging the Reference Number in customs triggers a permanent Customs Lock.',
              isCorrect: true
            },
            {
              id: 'create_second',
              labelFr: 'Oui, en créant une deuxième DDR identique sur le même lot.',
              labelEn: 'Yes, by filing a second duplicate DDS for the exact same timber.',
              isCorrect: false
            }
          ],
          explanationFr: 'Le verrou douanier (Customs Lock) bloque toute modification immédiatement, même avant 72 heures. Vérifiez toujours les masses nettes avec le fournisseur avant le dépôt en douane.',
          explanationEn: 'Entering the Reference Number on an EU customs declaration triggers an immediate Customs Lock, overriding the 72-hour window. Always verify net weights before customs.'
        },
        explorable: {
          titleFr: 'Testeur de cycle de vie DDR : Pouvez-vous encore corriger cette erreur ?',
          titleEn: 'DDS Lifecycle Sandbox: Can You Still Fix This Typo?',
          promptFr: 'Cliquez sur une situation réelle post-dépôt pour voir la réaction immédiate de TRACES-NT :',
          promptEn: 'Click a post-submission scenario to see TRACES-NT’s exact system response:',
          states: [
            {
              id: 'pre_customs_24h',
              labelFr: '24 h après dépôt · Avant passage en douane',
              labelEn: '24h Post-Filing · Pre-Customs Clearance',
              outcomeTone: 'success',
              headlineFr: 'MODIFICATION AUTORISÉE (même N° de Référence conservé)',
              headlineEn: 'AMEND ALLOWED (Retains Same Reference Number)',
              explanationFr: '24 h <= 72 h, statut AVAILABLE, aucun verrou douanier : vous corrigez le netWeight en place.',
              explanationEn: '24h <= 72h, status AVAILABLE, no customs lock: netWeight updates cleanly in place.'
            },
            {
              id: 'customs_lock_29h',
              labelFr: '29 h après dépôt · Déjà déclaré en douane',
              labelEn: '29h Post-Filing · Already Lodged in Customs',
              outcomeTone: 'danger',
              headlineFr: 'BLOQUÉ — Verrou douanier permanent (Customs Lock)',
              headlineEn: 'BLOCKED — Permanent Customs Lock',
              explanationFr: 'Même à 29 h (< 72 h), l’inscription du N° de Référence sur la déclaration en douane verrouille définitivement la DDR.',
              explanationEn: 'Even at 29h (< 72h), entering the Reference Number in an EU customs declaration triggers an irrevocable Customs Lock.'
            },
            {
              id: 'grouped_member',
              labelFr: '40 h après dépôt · DDR membre d’une déclaration mère',
              labelEn: '40h Post-Filing · Member Inside a Group Head',
              outcomeTone: 'danger',
              headlineFr: 'BLOQUÉ — EUDR-GROUPING-NOT-ALLOWED-ON-AMEND (GROUPED)',
              headlineEn: 'BLOCKED — EUDR-GROUPING-NOT-ALLOWED-ON-AMEND (GROUPED)',
              explanationFr: 'Dès son intégration dans une déclaration mère (Group Head), la DDR membre passe à GROUPED et ne peut être modifiée ni retirée seule.',
              explanationEn: 'Once linked to a Group Head, member statements transition to GROUPED and cannot be edited or withdrawn independently.'
            }
          ]
        },
        deepDive: {
          titleFr: 'Guide rapide de la déclaration mère (> 25 Mo) & N° de Référence vs N° de Vérification',
          titleEn: 'Quick Reference: Group Head (> 25 MB) & Reference vs. Verification Numbers',
          paragraphsFr: [
            '1. Deux jetons distincts (FAQ 3.6.1) : le Numéro de Référence (ex. 26EU0019283746) est obligatoire sur la déclaration douanière et transmis au client aval. Le Numéro de Vérification est un jeton de sécurité optionnel permettant d’inspecter les coordonnées cachées — ne le partagez que si votre contrat l’exige.',
            '2. Règle de la déclaration mère (User Guide §7) : lorsque vos parcelles dépassent 25 Mo, scindez en plusieurs DDR membres (< 25 Mo chacune), créez une déclaration mère (Group Head) qui les référence, et SAISISSEZ MANUELLEMENT le total netWeight (kg) — TRACES-NT n’additionne jamais les masses des membres automatiquement.'
          ],
          paragraphsEn: [
            '1. Two Distinct Tokens (FAQ 3.6.1): The Reference Number (e.g., 26EU0019283746) is mandatory for customs clearance and downstream handoff. The Verification Number is an optional security token that unlocks hidden plot geometry—only share it when explicitly required.',
            '2. Group Head Rule (User Guide §7): When plot polygons exceed 25 MB, split into member DDS files (< 25 MB each), link them under a Group Head DDS, and MANUALLY type the combined product netWeight (kg) on the Group Head—TRACES-NT never auto-sums member weights.'
          ]
        }
      }
    ],
    takeawaysFr: [
      'Obtenez le N° de Référence avant la douane ; le N° de Vérification reste un jeton optionnel (FAQ 3.6.1).',
      'Sur une déclaration mère (Group Head > 25 Mo), saisissez toujours les totaux netWeight manuellement.',
      'Dans l’Atelier pratique, corrigez 3 dossiers DDR défectueux et testez la fenêtre de 72 h.'
    ],
    takeawaysEn: [
      'Obtain the Reference Number before customs; Verification Number sharing is optional (FAQ 3.6.1).',
      'On a Group Head (>25 MB), always enter total product netWeights manually.',
      'In the Interactive Lab, repair 3 broken DDS setups and test the 72h lifecycle gate.'
    ],
    references: [
      'European Parliament and Council (2023/2025). Regulation (EU) 2023/1115 & Reg. (EU) 2025/2650 (Arts. 2–10, 13, 16, 26, Annexes I–III).',
      'European Commission (2026). EUDR Information System User Guide (§3 Lifecycle, §7 Grouping); Operator & Downstream API Reference v1.2 (§4.1.3).',
      'European Commission (2025/2026). EUDR FAQs (3.4–3.8, 3.21, 5.19–5.21, 7.21–7.22, 7.29, 9.2–9.4) & Supply Chain Infographics 4th Ed.'
    ]
  },

  10: {
    moduleId: 10,
    subtitleFr:
      'Portail Acceptance vs Production, sécurité EU Login (hors SMS), formulaire en 7 parties, Copy As New, fenêtre BLE de 2 semaines et boucle à +48 h',
    subtitleEn:
      'Acceptance vs. Production portals, EU Login security (no SMS), 7-part DDS form, Copy As New, 2-week ex-post audits & +48h consequence loop',
    executiveSummaryFr:
      'Même avec un dossier acheteur parfait, une erreur de saisie dans TRACES-NT (e-mail générique export@, 2FA par SMS, espace dans la référence interne, ou mauvais pays dans Lieu d’activité) peut bloquer votre conteneur. Ce module guide pas à pas les importateurs PME UE et exportateurs DDP (tout en offrant un aperçu sans EORI aux vendeurs FOB/CIF) à travers le portail test Acceptance, le formulaire V3 en 7 parties et la vérification à +48 heures.',
    executiveSummaryEn:
      'Even with clean permits and plot maps, small typing errors inside TRACES-NT—like a shared export@ email, SMS two-factor codes, spaces in Internal Reference, or the wrong Place of Activity—can freeze containers. Walk safely through the Acceptance practice server, the 7-part V3 form, and the 48-hour check loop.',
    storyBridgeFr:
      'Chapitre 10 : Entrons maintenant dans l’interface officielle du Système d’Information UE (TRACES-NT) — en mode sûr calqué sur le serveur Acceptance pour acquérir tous les réflexes sans risque juridique.',
    storyBridgeEn:
      'Now let’s step inside TRACES-NT for our 22-ton Sapelli batch. If you sell FOB/CIF, you only need a quick preview to help your EU buyer; if you sell DDP or import into the EU, master every field in this Safe-Mode sandbox first.',
    learningGoalsFr: [
      'Appliquer la porte d’accès par rôle (FOB/CIF = aperçu uniquement ; Importateur UE / DDP = exécution complète)',
      'Distinguer Acceptance (test non synchronisé) et Production, et respecter les 4 règles d’inscription EU Login',
      'Maîtriser les 7 sections du formulaire V3, le plafond de 50 brouillons et le raccourci « Copy As New »',
      'Exécuter la vérification (PDF 5 ans) et anticiper les contrôles ex-post sous 2 semaines'
    ],
    learningGoalsEn: [
      'Apply the role split: preview-only for FOB/CIF sellers vs. full filing for EU Importers and DDP exporters',
      'Separate the unlinked Acceptance test server from live Production and follow all 4 EU Login rules',
      'Complete all 7 sections of the V3 DDS form cleanly using space-free references and Copy As New',
      'Download the 5-year Verification PDF and prepare for 2-week ex-post Competent Authority audits'
    ],
    chapters: [
      {
        id: 'm10-ch1',
        shortTitleFr: 'Accès EU Login',
        shortTitleEn: 'EU Login Rules',
        titleFr: 'Acceptance vs Production & les 4 règles non négociables d’EU Login',
        titleEn: 'Acceptance vs. Production Portals & 4 Non-Negotiable EU Login Rules',
        legalCitation: 'User Guide §1.1–1.6; Implementing Reg. (EU) 2026/1565 (repealing 2024/3084); FAQ 3.7',
        paragraphsFr: [
          'La Commission européenne gère deux environnements totalement indépendants : le portail test Acceptance (acceptance.eudr.webcloud.ec.europa.eu/tracesnt/) et le portail live Production (eudr.webcloud.ec.europa.eu/tracesnt/). Les comptes créés sur Acceptance ne sont PAS transférés en Production.',
          'Quatre règles bloquent les comptes mal configurés : (1) e-mail nominatif d’une personne réelle obligatoire (jamais info@ ou export@ ; lien mot de passe valable 90 min) ; (2) le SMS est REJETÉ comme 2FA (utilisez l’application EU Login Mobile) ; (3) toujours rechercher son entreprise dans « Actors » avant de cliquer sur « + Create a new operator » ; (4) un exportateur DDP s’inscrit comme « Operator » (jamais Authorised Representative, réservé aux entités UE).'
        ],
        paragraphsEn: [
          'The European Commission runs two unlinked portals: the Acceptance test server (acceptance.eudr.webcloud.ec.europa.eu/tracesnt/) and live Production (eudr.webcloud.ec.europa.eu/tracesnt/). Accounts and drafts never transfer from Acceptance to Production.',
          'Four EU Login rules trip up new users: (1) use a named personal email (never info@ or export@; the setup link expires in 90 min); (2) SMS codes are rejected—use the EU Login Mobile App; (3) search "Actors" before clicking "+ Create a new operator"; (4) DDP exporters register as "Operator" (never Authorised Representative, which requires an EU address).'
        ],
        callout: {
          variant: 'sky',
          titleFr: 'Vendeurs FOB/CIF : aucun compte TRACES-NT requis',
          titleEn: 'FOB/CIF Sellers Need No TRACES-NT Account',
          bodyFr: 'Si vous vendez FOB Douala ou CIF Anvers, vous ne déposez pas dans TRACES-NT : votre rôle consiste à livrer un dossier acheteur propre à l’importateur UE et à récupérer son N° de Référence.',
          bodyEn: 'If you sell FOB Douala or CIF Antwerp, you do not file in TRACES-NT. Your job is simply to deliver a clean Data Pack to your EU buyer and archive their Reference Number.'
        },
        table: {
          captionFr: 'Serveur Acceptance (Test) vs Production (Live) & Règles EU Login',
          captionEn: 'Acceptance (Test) vs. Production (Live) & EU Login Setup Rules',
          headersFr: ['Paramètre', 'Serveur Acceptance (Test)', 'Serveur Production (Live)'],
          headersEn: ['Setting', 'Acceptance (Sandbox)', 'Production (Live)'],
          rowsFr: [
            ['Usage', 'Entraînement sans valeur légale', 'Déclarations douanières réelles UE'],
            ['Synchronisation', 'Aucune : comptes non transférés', 'Compte EORI / Opérateur vérifié requis'],
            ['E-mail & 2FA', 'E-mail nominatif + App EU Login (hors SMS)', 'E-mail nominatif + App EU Login (hors SMS)']
          ],
          rowsEn: [
            ['Purpose', 'Safe training with zero legal effect', 'Real EU customs clearance & legal liability'],
            ['Account Sync', 'Unlinked: accounts do not carry over', 'Verified EORI / Operator profile required'],
            ['Email & 2FA', 'Named personal email + EU Login App (no SMS)', 'Named personal email + EU Login App (no SMS)']
          ]
        },
        explorable: {
          titleFr: 'Testeur EU Login & V3 : Ce paramétrage TRACES-NT passe-t-il ?',
          titleEn: 'EU Login & V3 Trap Tester: Will This TRACES-NT Setup Work?',
          promptFr: 'Testez 3 configurations typiques avant d’ouvrir votre vrai compte Production :',
          promptEn: 'Test 3 typical configurations before creating your real Production account:',
          states: [
            {
              id: 'generic_sms',
              labelFr: 'E-mail export@scierie.cm + 2FA par SMS',
              labelEn: 'export@mill.cm Shared Inbox + SMS 2FA',
              outcomeTone: 'danger',
              headlineFr: 'BLOQUÉ — E-mail générique et SMS interdits par EU Login',
              headlineEn: 'BLOCKED — Generic Email & SMS 2FA Rejected by EU Login',
              explanationFr: 'Créez un compte nominatif par salarié et activez l’application EU Login Mobile (ou clé FIDO2).',
              explanationEn: 'Register a named personal email per staff member and configure the EU Login Mobile App (or FIDO2 security key).'
            },
            {
              id: 'bad_ref_place',
              labelFr: 'Réf. interne « Lot Douala 01 » + Lieu d’activité = Cameroun',
              labelEn: 'Internal Ref “Lot Douala 01” + Place of Activity = Cameroon',
              outcomeTone: 'danger',
              headlineFr: 'REJETÉ — Espaces interdits & mauvais pays d’activité',
              headlineEn: 'REJECTED — Spaces Forbidden & Wrong Place of Activity',
              explanationFr: 'Supprimez les espaces (CM-SAP-2026-01, <= 35 car.) et indiquez le pays d’entrée UE (ex. BE ou NL) dans Champ 4.',
              explanationEn: 'Remove spaces (CM-SAP-2026-01, <= 35 chars) and enter the EU entry Member State (e.g., BE or NL) in Field 4.'
            },
            {
              id: 'clean_v3',
              labelFr: 'E-mail nominatif + App EU Login + Réf. sans espace + Entrée BE',
              labelEn: 'Named Email + EU Login App + Space-Free Ref + EU Entry BE',
              outcomeTone: 'success',
              headlineFr: 'CONFORME — Prêt pour soumission & PDF de vérification 5 ans',
              headlineEn: 'COMPLIANT — Ready for Submission & 5-Year Verification PDF',
              explanationFr: 'Après soumission, téléchargez immédiatement le PDF de vérification et archivez-le 5 ans avec votre dossier acheteur.',
              explanationEn: 'Immediately after submission, click "Generate Pdf" and archive the verification record for 5 years with your Data Pack.'
            }
          ]
        }
      },
      {
        id: 'm10-ch2',
        shortTitleFr: 'Formulaire V3 & 2 sem.',
        shortTitleEn: 'V3 Form & 2-Wk Audit',
        visualId: 'm10_traces_wireframe',
        titleFr: 'Anatomie du formulaire V3 en 7 parties, Copy As New & contrôles ex-post sous 2 semaines',
        titleEn: 'Anatomy of the 7-Part V3 Form, Copy As New & 2-Week Ex-Post Audits',
        legalCitation: 'User Guide §2–3, §8; API Ref v1.2 V3; Impl. Reg. 2024/3084 Art. 5 & 12(5)',
        paragraphsFr: [
          'Principaux pièges de saisie : la Référence interne (max 35 caractères en V3) ne doit contenir AUCUN espace (utilisez CAR-SAPELLI-2026-01) ; Champ 4 (Lieu d’activité) doit indiquer le pays d’entrée UE (ex. BE, NL), pas le pays africain ; max 50 brouillons simultanés ; pas de dossier « Modèles », cliquez sur « Copy As New » pour dupliquer un lot récurrent.',
          'Après soumission, TRACES-NT archive automatiquement les DDR AVAILABLE au bout de 6 mois — mais la loi exige de conserver vos PDFs de vérification et dossiers 5 ans (Art. 12(5)).'
        ],
        paragraphsEn: [
          'Avoid the top form mistakes: Internal Reference (max 35 characters in V3) must have zero spaces (write CAR-SAPELLI-2026-01); Field 4 (Place of Activity) is the EU entry country (such as BE or NL), never Cameroon or CAR; you can keep at most 50 drafts; and use "Copy As New" to clone repeat shipments.',
          'Do not rely on portal storage: TRACES-NT auto-archives statements after 6 months, while EUDR requires you to keep your "Generate Pdf" Verification Record and full dossier locally for at least 5 years.'
        ],
        quickCheck: {
          personaFr: 'Déclarant export DDP',
          personaEn: 'DDP Export Clerk',
          questionFr: 'Lors de la saisie d’une DDR V3 pour du Sapelli camerounais débarqué à Anvers, quel pays sélectionnez-vous dans le Champ 4 (Lieu d’activité / Place of Activity) ?',
          questionEn: 'When filling out a V3 DDS for Cameroonian Sapelli arriving at Antwerp, which country goes into Field 4 (Place of Activity)?',
          options: [
            {
              id: 'cameroon_harvest',
              labelFr: 'Cameroun (pays de récolte et de scierie)',
              labelEn: 'Cameroon (country of harvest and sawmill)',
              isCorrect: false
            },
            {
              id: 'belgium_entry',
              labelFr: 'Belgique (BE — État membre UE de mise en libre pratique)',
              labelEn: 'Belgium (BE — EU Member State of customs entry)',
              isCorrect: true
            },
            {
              id: 'car_transit',
              labelFr: 'N’importe quel pays CEMAC',
              labelEn: 'Any CEMAC transit country',
              isCorrect: false
            }
          ],
          explanationFr: 'Dans TRACES-NT, « Lieu d’activité » désigne l’État membre UE d’entrée en douane (ex. BE, NL, FR), tandis que le pays de récolte figure dans le produit/GeoJSON.',
          explanationEn: 'In TRACES-NT, Place of Activity is the EU Member State where customs clearance happens (e.g., BE, NL, FR). Harvest country is recorded inside the commodity and GeoJSON.'
        },
        voice: {
          roleFr: 'Représentant d’une Autorité Compétente d’un État membre UE',
          roleEn: 'EU Member State Competent Authority Representative',
          quoteFr:
            'Vous aurez un délai de deux semaines : vous recevrez l’ordre d’examen puis les identifiants du portail de service. Il s’agit de contrôles ex-post après mise sur le marché afin d’éviter au maximum les blocages en douane.',
          quoteEn:
            'You will have two weeks’ time: you get the examination order first and then the Service Portal login data. Remember these are ex-post controls after placement on the market to avoid customs stoppages.',
          takeawayFr: 'Archiver votre PDF de vérification avec le dossier acheteur vous permet de répondre en quelques heures.',
          takeawayEn: 'Archiving your Verification PDF beside your Module 8 Data Pack turns a 2-week audit order into a 10-minute upload.',
          sourceRef: 'Anonymized Practitioner Compendium, Excerpts 3.2 & 3.6'
        },
        deepDive: {
          titleFr: 'Aide-mémoire des 7 sections du formulaire DDR V3 (TRACES-NT)',
          titleEn: '7-Part TRACES-NT V3 Due Diligence Statement Field Reference',
          paragraphsFr: [
            '1. Type d’activité (Import / Domestic / Export) — 2. Référence interne (<= 35 car., zéro espace) — 3. Coordonnées Opérateur (auto-remplies depuis votre profil EU Login/EORI) — 4. Lieu d’activité (État membre UE d’entrée en douane, ex. BE/NL/FR/DE) — 5. Produit (code SH 4–6 chiffres, nom commun + nom scientifique latin, netWeight kg + m³) — 6. Géolocalisation (GeoJSON < 25 Mo + case geoLocationConfidential = TRUE si demandée) — 7. Déclaration légale & Soumission (statut AVAILABLE → Generate Pdf).'
          ],
          paragraphsEn: [
            '1. Activity Type (Import / Domestic / Export) — 2. Internal Reference (<= 35 chars, zero spaces) — 3. Operator Details (auto-filled from EU Login/EORI profile) — 4. Place of Activity (EU entry Member State, e.g. BE/NL/FR/DE) — 5. Commodity (4–6 digit HS code, common + Latin scientific name, netWeight kg + m³) — 6. Geolocation (GeoJSON < 25 MB + geoLocationConfidential = TRUE if requested) — 7. Legal Declaration & Submit (AVAILABLE → Generate Pdf).'
          ]
        }
      }
    ],
    takeawaysFr: [
      'FOB/CIF : aucun compte TRACES-NT requis. DDP / Importateur UE : Acceptance d’abord, e-mail nominatif, 2FA hors SMS.',
      'Référence interne sans espaces (<= 35 car.), Lieu d’activité = pays d’entrée UE, et vérifiez les masses AVANT la douane.',
      'Dans l’Atelier pratique, corrigez un brouillon bloqué puis vivez le scénario de suivi à +48 h.'
    ],
    takeawaysEn: [
      'FOB/CIF: zero TRACES-NT account needed. DDP / EU Importer: Acceptance first, personal email, no-SMS 2FA.',
      'Space-free Internal Ref (<= 35 chars), Place of Activity = EU entry port, and verify weights BEFORE customs.',
      'In the Interactive Lab, fix a broken draft and run the +48h Verification & Customs Lock loop.'
    ],
    references: [
      'European Commission (2026). EUDR Information System User Guide (Acceptance & Production Workflows, Lifecycle, Verification).',
      'European Commission (2026). Operator API Reference v1.2 & Downstream Operator/Trader API Reference v1.2.',
      'European Commission (2024/2026). Implementing Reg. (EU) 2024/3084 (Arts. 5 & 12(5)); EUDR FAQs (3.4–3.8, 5.19–5.21); Compendium Excerpts 2.4, 3.2, 3.6.'
    ]
  },

  11: {
    moduleId: 11,
    subtitleFr:
      'Protéger la trésorerie sans prime de prix automatique : 4 clauses contractuelles bilingues, cofinancement Art. 11(1) et financements Banque mondiale SCBFE',
    subtitleEn:
      'Protecting cash flow with zero automatic price premium: 4 bilingual contract clauses, Art. 11(1) co-funding, and World Bank SCBFE finance',
    executiveSummaryFr:
      'Le marché européen ne paie aucune prime de prix automatique pour le RDUE (0–10 % historique pour FSC/PEFC), tandis que les acheteurs redoutent l’amende minimale d’au moins 4 % du CA UE (art. 25) et les surestaries portuaires. Ce module fournit 4 clauses bilingues équilibrées, un guide pour invoquer l’article 11(1) en négociation, et les paramètres vérifiés du programme SCBFE (1,02 Md USD, approuvé le 31 mars 2026) — sans aucune promesse irréaliste de baisse de taux bancaire.',
    executiveSummaryEn:
      'European buyers pay no automatic EUDR price premium, yet they face minimum fines of 4% of EU turnover plus daily port demurrage. Learn how to replace one-sided buyer contract clauses with 4 balanced clauses, invoke Article 11(1) co-funding, and tap verified World Bank SCBFE financing.',
    storyBridgeFr:
      'Chapitre 11 : Vous savez produire et déposer des dossiers impeccables. Protégeons maintenant votre marge commerciale face aux projets de contrats déséquilibrés et mobilisons les guichets de financement SCBFE.',
    storyBridgeEn:
      'Our 22-ton Sapelli batch is ready for TRACES-NT—but before signing the sales contract, the EU buyer sends an addendum shifting 100% of port fines onto your mill. Let’s negotiate 4 fair clauses and tap World Bank SCBFE support.',
    learningGoalsFr: [
      'Comprendre la pression sur les marges (0 % prime consommateur) et le plancher d’amende >= 4 % du CA UE (art. 25)',
      'Négocier 4 clauses bilingues (délai 5 à 7 jours, geoLocationConfidential = TRUE, partage des surestaries, art. 11(1))',
      'Invoquer l’article 11(1) pour obtenir le cofinancement acheteur du GPS et des audits',
      'Cibler le bon guichet SCBFE (PCG RCA 60/70 % NGIF, Subventions 50 % Cameroun/Congo) et les sauvegardes ESF'
    ],
    learningGoalsEn: [
      'Protect mill margins despite zero automatic EUDR price premiums and >= 4% EU turnover fines',
      'Negotiate 4 bilingual clauses (5–7 day lead time, plot privacy, fault-based demurrage, Art. 11(1))',
      'Invoke Article 11(1) so EU buyers co-fund initial GPS mapping and independent audits',
      'Match your mill to verified SCBFE windows (CAR guarantees, CM/RoC matching grants) and ESF rules'
    ],
    chapters: [
      {
        id: 'm11-ch1',
        shortTitleFr: '4 Clauses vitales',
        shortTitleEn: '4 Key Clauses',
        visualId: 'm11_contract_split',
        titleFr: 'Pression sur les marges, amendes >= 4 % CA UE & les 4 clauses bilingues vitales',
        titleEn: 'Margin Squeeze, >=4% Turnover Fines & 4 Essential Bilingual Contract Clauses',
        legalCitation: 'Art. 4(2), 11(1), 12(5), 17(3), 23, 25, 26(4)-(7) & FAQ 9.11',
        paragraphsFr: [
          'La réalité commerciale est claire : les consommateurs européens ne paient pas de prime automatique pour le bois conforme au RDUE. Parallèlement, la crainte d’amendes lourdes (au moins 4 % du CA annuel UE) et des frais de surestaries lors des blocages de 3 jours ouvrés pousse certains acheteurs à rédiger des contrats très déséquilibrés.',
          'Négociez systématiquement 4 clauses équilibrées (tableau ci-dessous) et invoquez le dernier alinéa de l’article 11(1) (FAQ 1.11), qui reconnaît officiellement le soutien financier et technique de l’acheteur à ses fournisseurs PME comme mesure valide d’atténuation des risques.'
        ],
        paragraphsEn: [
          'Market reality is clear: European shoppers do not pay an automatic EUDR price premium. At the same time, fear of minimum fines of 4% of EU annual turnover and daily port demurrage during 3-working-day holds pushes some buyers to send harsh contract addenda.',
          'Counter with 4 balanced bilingual clauses (table below), and cite the final paragraph of Article 11(1), which formally recognizes buyer capacity-building and supplier co-investment as valid risk mitigation.'
        ],
        quickCheck: {
          personaFr: 'Gérant de scierie exportatrice',
          personaEn: 'Export Sawmill Owner',
          questionFr: 'Un acheteur UE exige que votre scierie paie 100 % des frais de surestaries portuaires, même si la douane bloque le navire pour un contrôle aléatoire de routine (1 % / 3 % / 9 %). Quelle contre-proposition est la plus juste ?',
          questionEn: 'An EU buyer demands your mill pay 100% of EU port demurrage, even if customs holds the ship for a random routine check (1% / 3% / 9%). Which counter-clause is fair?',
          options: [
            {
              id: 'accept_100',
              labelFr: 'Accepter 100 % des surestaries pour garder le client.',
              labelEn: 'Accept 100% of demurrage to keep the contract.',
              isCorrect: false
            },
            {
              id: 'fault_based',
              labelFr: 'Partage selon la faute : Vendeur si dossier acheteur défectueux ; Acheteur si DDR tardive ou contrôle aléatoire.',
              labelEn: 'Fault-based split: Seller pays if Data Pack is defective; Buyer pays for late DDS or routine checks.',
              isCorrect: true
            },
            {
              id: 'double_price',
              labelFr: 'Exiger une prime automatique de 30 % prévue par le RDUE.',
              labelEn: 'Demand a mandatory 30% EUDR consumer price premium.',
              isCorrect: false
            }
          ],
          explanationFr: 'Un vendeur FOB/CIF ne contrôle ni le dépôt tardif de la DDR ni les contrôles aléatoires en UE. Le partage selon la faute protège votre trésorerie.',
          explanationEn: 'An upstream FOB/CIF mill cannot control late buyer DDS filing or random EU customs checks. A fault-based demurrage clause protects your cash flow.'
        },
        voice: {
          roleFr: 'Représentant d’une fédération européenne du commerce du bois',
          roleEn: 'European National Timber Trade Federation Representative',
          quoteFr:
            'Tout le monde évoque les 4 % de chiffre d’affaires. Une entreprise européenne moyenne a dit publiquement : « Je peux le subir une fois ; la deuxième fois nous sommes rayés de la carte. » Et le navire qui attend sans décharger coûte chaque jour — alors même que le consommateur ne paie aucune prime.',
          quoteEn:
            'Everyone comes up with 4% of turnover. A medium European firm said publicly: "I can do it once; the second time we’re wiped out." And a waiting ship costs money every day—while consumers pay zero price premium.',
          takeawayFr: 'Distinguez vos devoirs de documentation d’une responsabilité illimitée sur les surestaries portuaires.',
          takeawayEn: 'Separate your upstream Data Pack duties from open-ended EU port demurrage liability.',
          sourceRef: 'Anonymized Industry Compendium, Excerpts 1.5 & 1.9'
        },
        table: {
          headersFr: ['Clause', 'Formulation modèle (FR)', 'Model Wording (EN)'],
          headersEn: ['Clause Area', 'French Model Summary', 'English Model Summary'],
          rowsFr: [
            ['1. Délai dossier acheteur', 'Remise du dossier acheteur 5 à 7 jours avant embarquement FOB/CIF ; l’Acheteur dépose la DDR.', 'Seller delivers Data Pack 5–7 days pre-loading (FOB/CIF); Buyer files DDS.'],
            ['2. Confidentialité', 'L’Acheteur active geoLocationConfidential = TRUE et ne divulgue ni parcelles ni N° Vérif.', 'Buyer sets geoLocationConfidential = TRUE; no 3rd-party plot or token disclosure.'],
            ['3. Surestaries (3 jours)', 'Partage selon la faute : Vendeur si dossier acheteur défectueux ; Acheteur si DDR tardive ou contrôle de routine.', 'Fault-based split: Seller if Data Pack defective; Buyer if late DDS or routine check.'],
            ['4. Art. 11(1) & 5 ans', 'Archivage 5 ans par le Vendeur ; cofinancement GPS/audit par l’Acheteur (Art. 11(1)).', '5-year Seller record retrieval; Buyer co-funds initial GPS mapping/audit (Art. 11(1)).']
          ],
          rowsEn: [
            ['1. Lead Time', 'Remise du Data Pack 5–7j avant embarquement FOB/CIF ; l’Acheteur dépose la DDR.', 'Seller delivers Data Pack 5–7 days pre-loading (FOB/CIF); Buyer files DDS.'],
            ['2. Privacy', 'L’Acheteur active geoLocationConfidential = TRUE et ne divulgue ni parcelles ni N° Vérif.', 'Buyer sets geoLocationConfidential = TRUE; no 3rd-party plot or token disclosure.'],
            ['3. Hold Split', 'Partage selon la faute : Vendeur si Data Pack défectueux ; Acheteur si DDR tardive ou contrôle de routine.', 'Fault-based split: Seller if Data Pack defective; Buyer if late DDS or routine check.'],
            ['4. Art. 11(1) & 5-Yr', 'Archivage 5 ans par le Vendeur ; cofinancement GPS/audit par l’Acheteur (Art. 11(1)).', '5-year Seller record retrieval; Buyer co-funds initial GPS mapping/audit (Art. 11(1)).']
          ]
        },
        explorable: {
          titleFr: 'Stress-Test Contractuel : Faut-il signer cet avenant acheteur ?',
          titleEn: 'Contract Clause Stress-Tester: Should Your Mill Sign This Addendum?',
          promptFr: 'Cliquez sur une clause proposée par un acheteur UE pour mesurer l’impact sur votre trésorerie :',
          promptEn: 'Click an EU buyer clause draft to see its impact on your mill’s cash flow:',
          states: [
            {
              id: 'unlimited_demurrage',
              labelFr: '« Le Vendeur paie 100 % des surestaries et amendes UE »',
              labelEn: '“Seller pays 100% of EU port demurrage & Art. 25 fines”',
              outcomeTone: 'danger',
              headlineFr: 'ALERTE REFUS — Risque existentiel hors de votre contrôle',
              headlineEn: 'WALK-AWAY ALERT — Uncapped Liability Beyond Seller Control',
              explanationFr: 'Un contrôle de routine aléatoire (1%/3%/9%) ou une DDR déposée tardivement par l’acheteur ne peut être facturée au vendeur FOB/CIF.',
              explanationEn: 'Routine 1%/3%/9% checks or late buyer DDS filings cannot be shifted onto an upstream FOB/CIF mill.'
            },
            {
              id: 'public_coords',
              labelFr: '« L’Acheteur publie librement vos parcelles et N° de Vérification »',
              labelEn: '“Buyer may freely publish your plot polygons & Verification Number”',
              outcomeTone: 'warning',
              headlineFr: 'RISQUE COMMERCIAL — Exigez geoLocationConfidential = TRUE',
              headlineEn: 'COMMERCIAL RISK — Require geoLocationConfidential = TRUE',
              explanationFr: 'La FAQ 3.6 permet de masquer vos fournisseurs forestiers aux concurrents aval sans gêner les autorités douanières.',
              explanationEn: 'EUDR FAQ 3.6 lets buyers shield upstream plot coordinates from downstream rivals while remaining visible to authorities.'
            },
            {
              id: 'balanced_art11',
              labelFr: 'Partage selon la faute + Délai 5 à 7 jours + Cofinancement Art. 11(1)',
              labelEn: 'Fault-Based Demurrage Split + 5–7d Lead Time + Art. 11(1) Co-Funding',
              outcomeTone: 'success',
              headlineFr: 'ACCORD ÉQUILIBRÉ — Sécurise la trésorerie et la conformité',
              headlineEn: 'BALANCED DEAL — Protects Cash Flow & Compliance Quality',
              explanationFr: 'Chaque partie porte sa propre faute, et le cofinancement GPS/audit compte officiellement comme mesure Art. 11(1) pour l’acheteur.',
              explanationEn: 'Each side bears its own fault, and buyer GPS/audit co-investment formally counts as Art. 11(1) mitigation.'
            }
          ]
        }
      },
      {
        id: 'm11-ch2',
        shortTitleFr: 'Financements SCBFE',
        shortTitleEn: 'SCBFE Finance',
        titleFr: 'Financements Banque mondiale SCBFE Phase 1 (P505923) & Garde-fous ESF',
        titleEn: 'World Bank SCBFE Phase 1 Financing (P505923) & ESF Safeguards',
        legalCitation: 'World Bank SCBFE PAD (Board Approved 31 March 2026), Comp. 3 & Annex 2',
        paragraphsFr: [
          'Approuvé le 31 mars 2026 (1,02 Md USD MPA ; 394,83 M USD Phase 1 sur Cameroun, RCA, Congo, CEMAC/COMIFAC ; Gabon Phase 2 ; RDC Phase 3), SCBFE combine 26,25 M USD de traçabilité nationale et plus de 64 M USD d’appui direct aux entreprises.',
          'Garde-fou d’exactitude : ne promettez jamais une baisse automatique des taux d’intérêt bancaires grâce à la garantie — fiez-vous uniquement aux paramètres vérifiés du PAD (couverture 60 % / 70 % femmes-jeunes, commission 2,0–2,5 %, 0 % engagement, stop-loss 12 %) et aux 3 exigences ESF (propriété des données GPS, CLIP/ESS7, inclusion des petits producteurs).'
        ],
        paragraphsEn: [
          'Approved on 31 March 2026 (US$1.02B multi-phase program; US$394.83M Phase 1 across Cameroon, CAR, RoC, and CEMAC/COMIFAC), SCBFE pairs US$26.25M in national traceability systems with over US$64M in direct SME enterprise support.',
          'Accuracy rule: never claim a guaranteed bank interest-rate cut from a credit guarantee. Rely only on verified PAD terms (60% SME / 70% women-youth guarantee coverage, 2.0–2.5% fee, 0% commitment fee, 12% stop-loss) and all 3 ESF safeguards (plot data ownership, FPIC/ESS7, smallholder inclusion).'
        ],
        callout: {
          variant: 'amber',
          titleFr: 'Ne promettez jamais de baisse de taux bancaire garantie',
          titleEn: 'Never Promise Automatic Bank Interest-Rate Cuts',
          bodyFr: 'Les garanties SCBFE/NGIF couvrent 60 % (70 % femmes/jeunes) du principal avec 0 % de frais d’engagement, mais les taux bancaires restent négociés avec chaque banque locale.',
          bodyEn: 'SCBFE/NGIF credit guarantees cover 60% of principal (70% women/youth) with 0% commitment fees, but loan interest rates remain negotiated with local commercial banks.'
        },
        chart: {
          titleFr: 'Allocations IDA clés de la Phase 1 SCBFE (Millions USD)',
          titleEn: 'Key World Bank SCBFE Phase 1 IDA Allocations (US$ Millions)',
          sourceRef: 'World Bank SCBFE Phase 1 PAD (P505923, March 31, 2026)',
          bars: [
            { labelFr: 'Traçabilité & certification (CM, CG, CF)', labelEn: 'National Traceability & Cert (CM, CG, CF)', valueDisplay: 'US$26.25M', percentWidth: 100, tone: 'forest' },
            { labelFr: 'Parcs de Services Bois — Cameroun', labelEn: 'SME Wood Service Parks — Cameroon', valueDisplay: 'US$24.00M', percentWidth: 91, tone: 'emerald' },
            { labelFr: 'Parcs de Services Bois — Rép. du Congo', labelEn: 'SME Wood Service Parks — RoC', valueDisplay: 'US$18.75M', percentWidth: 71, tone: 'emerald' },
            { labelFr: 'Subventions à 50 % (CM + CG)', labelEn: '50% Matching Grants (CM + RoC)', valueDisplay: 'US$8.00M', percentWidth: 31, tone: 'amber', noteFr: '+6 M USD capital privé mobilisé', noteEn: '+US$6M private capital mobilized' },
            { labelFr: 'Centres d’Échange de Bois (Congo)', labelEn: 'Wood Exchange Centers (RoC)', valueDisplay: 'US$4.00M', percentWidth: 16, tone: 'slate' },
            { labelFr: 'Guichet Bois Garantie Crédit NGIF (RCA)', labelEn: 'CAR NGIF Wood Credit Guarantee', valueDisplay: 'US$3.00M', percentWidth: 12, tone: 'amber', noteFr: '60 % PME / 70 % femmes-jeunes', noteEn: '60% SME / 70% women-youth' }
          ]
        },
        deepDive: {
          titleFr: 'Les 3 garde-fous ESF Banque mondiale exigés pour accéder aux guichets SCBFE',
          titleEn: 'The 3 World Bank ESF Safeguards Required to Access SCBFE Financing',
          paragraphsFr: [
            'Tout bénéficiaire de subvention à 50 % (Cameroun/Congo) ou de garantie de crédit NGIF (RCA) doit respecter 3 conditions environnementales et sociales (ESF) du PAD P505923 :',
            '1. Propriété claire des données GPS : les polygones financés restent sous gouvernance transparente et vérifiable sans accaparement abusif. 2. CLIP / ESS7 : consentement libre, informé et préalable documenté lorsque les parcelles touchent des peuples autochtones ou communautés locales. 3. Inclusion des petits producteurs : l’appui ne doit pas exclure les petites scieries et exploitants artisanaux légaux.'
          ],
          paragraphsEn: [
            'Every SME applying for 50% Matching Grants (Cameroon/RoC) or CAR NGIF Credit Guarantees must satisfy 3 Environmental & Social Framework (ESF) rules from PAD P505923:',
            '1. Geolocation Data Ownership: Funded plot polygons remain transparently owned and accessible to the SME/producer. 2. FPIC / ESS7: Documented Free, Prior, and Informed Consent wherever plots overlap Indigenous or local community territories. 3. Smallholder Inclusion: Financing must expand—not exclude—compliant small mills and community forest enterprises.'
          ]
        }
      }
    ],
    takeawaysFr: [
      'Le RDUE sécurise l’accès au marché sans prime de prix automatique : protégez vos marges par contrat.',
      'Combinez cofinancement acheteur Art. 11(1) + guichets SCBFE (PCG 60/70 % RCA ; Subventions 50 % Cameroun/Congo).',
      'Dans l’Atelier pratique, négociez 4 tours face à un acheteur UE et exportez votre note bilingue PDF.'
    ],
    takeawaysEn: [
      'EUDR secures market access without automatic price premiums—protect margins through balanced contracts.',
      'Pair Art. 11(1) buyer co-funding with verified SCBFE instruments (CAR 60/70% PCG; CM/RoC 50% grants).',
      'In the Interactive Lab, negotiate 4 rounds against an EU buyer and export your FR/EN brief.'
    ],
    references: [
      'European Parliament and Council (2023). Regulation (EU) 2023/1115 (Arts. 4, 9, 10, 11(1), 12(5), 17(3), 23, 25, 26, Annex II).',
      'European Commission (2025/2026). EUDR FAQs (1.11, 3.6, 3.6.1, 5.8, 5.20, 7.2, 9.11) & Operator API v1.2.',
      'World Bank (2026). Sustainable Congo Basin Forest Economies (SCBFE) Phase 1 PAD (P505923, Board Approved March 31, 2026), Comp. 3 & Annex 2.',
      'World Bank / EUDR CIB Phase I Assessment (Anonymized Industry & EU Authority Consultations) & Compendium Excerpts 1.5, 1.9, 6.3.'
    ]
  },

  12: {
    moduleId: 12,
    subtitleFr:
      'Exploiter FSC, PEFC/PAFC et OLB sans tomber dans le mythe du « couloir vert », score de préparation en 5 piliers et Parcs de Services Bois SCBFE',
    subtitleEn:
      'Leveraging FSC, PEFC/PAFC, and OLB without the "Green Lane" myth, 5-pillar Capstone Readiness Score, and SCBFE Wood Service Parks',
    executiveSummaryFr:
      'La certification tierce (FSC / FSC Trace, PEFC / PAFC >4 M ha, OLB Bureau Veritas, TLV, PBN) fournit les audits sociaux/FPIC que les satellites ne voient pas, mais ne crée JAMAIS de « couloir vert » dispensant du GeoJSON parcellaire (Art. 8). Ce module détaille les 5 portes du Guide UE, la pondération du Score de Préparation (où le GeoJSON à 30 % reste verrouillé), les incitations fiscales différenciées (300 vs 900 FCFA/ha) et les 50 M USD d’infrastructures publiques SCBFE.',
    executiveSummaryEn:
      'Third-party certification (FSC, PEFC/PAFC, OLB, TLV, PBN) verifies 70+ field rules that satellites cannot see, yet NEVER creates a "green lane" that waives plot GeoJSON. Learn all 5 EU Guidance gates, the 5-pillar Readiness Score (where 30% plot GeoJSON stays hard-locked), and how SCBFE Wood Service Parks cut shared compliance costs.',
    storyBridgeFr:
      'Chapitre 12 (Final) : Vous avez parcouru toute la chaîne de la parcelle au contrat. Voyons comment tirer le maximum de vos certifications (sans tomber dans le « piège du certifié ») et mutualiser vos coûts grâce aux Parcs de Services Bois.',
    storyBridgeEn:
      'Final Chapter: Our 22-ton Sapelli batch has cleared every hurdle from plot to contract. Now let’s see how FSC, PEFC/PAFC, or OLB certificates boost your score—without falling for the "Green Lane" myth—and where SCBFE Wood Parks cut shared costs.',
    learningGoalsFr: [
      'Appliquer les 5 critères du Guide UE (C/2025/3588) et rejeter les auto-déclarations sans audit tiers',
      'Comprendre la pondération du score de préparation (40 % assisté par audit vs 30 % verrou incontournable GeoJSON)',
      'Connaître l’écosystème régional (FSC Trace, PAFC/ATIBT GIZ TTT, OLB Douala) et les dépôts UE annoncés',
      'Localiser les Parcs de Services Bois, Centres d’Échange et incitations fiscales différenciées (300 vs 900 FCFA/ha)'
    ],
    learningGoalsEn: [
      'Screen third-party schemes against all 5 EU Guidance gates and reject self-declarations',
      'Explain why certification boosts up to 40% of readiness while plot GeoJSON (30%) remains hard-locked',
      'Identify active regional schemes (FSC Trace, PAFC/ATIBT, Bureau Veritas OLB) and EU repositories',
      'Locate SCBFE Wood Service Parks, Wood Exchange Centers, and certified area-tax incentives'
    ],
    chapters: [
      {
        id: 'm12-ch1',
        shortTitleFr: 'Pas de Couloir Vert',
        shortTitleEn: 'No Green Lane',
        visualId: 'm12_five_gates_lock',
        titleFr: 'Pourquoi la certification ne crée pas de « couloir vert » & les 5 portes du Guide UE',
        titleEn: 'Why Certification Never Creates a "Green Lane" & The 5 EU Guidance Gates',
        legalCitation: 'Art. 8, Art. 10; EC Guidance C(2026) 3896; DG Env & FSC Bonn (June 2026)',
        paragraphsFr: [
          'La Commission européenne, la BLE, les autorités belges et FSC International convergent : les schémas volontaires vérifient plus de 70 exigences terrain (social, biodiversité, CLIP) invisibles par satellite et aident l’évaluation Art. 10 — mais ne remplacent JAMAIS la responsabilité Art. 8 ni le GeoJSON parcellaire. En juin 2026, la DG Environnement a confirmé le lancement de deux dépôts de référence UE (l’un pour les schémas de certification, l’autre pour les législations nationales).',
          'Attention également aux logiciels « boîte noire » conçus sans connaissance du terrain forestier tropical : vérifiez toujours que vos outils comprennent les titres AAC/UFA/CFAD et la ségrégation physique.'
        ],
        paragraphsEn: [
          'European regulators and FSC International agree on one rule: voluntary schemes audit 70+ field rules (workers, biodiversity, FPIC) satellites cannot see and help your Article 10 risk check—yet they NEVER waive operator liability or plot GeoJSON. DG Environment is also launching two official EU reference repositories (one for certification schemes, one for producer-country laws).',
          'Watch out for generic "black-box" software built without tropical forest experience: make sure any tool you adopt handles Congo Basin AAC/UFA/CFAD titles and physical sawmill segregation.'
        ],
        callout: {
          variant: 'forest',
          titleFr: 'Accélérateur à 40 %, jamais « couloir vert »',
          titleEn: '40% Accelerator, Never a "Green Lane"',
          bodyFr: 'FSC, PAFC ou OLB renforcent la ségrégation (20 %) et la légalité (20 %), mais le pilier GeoJSON parcellaire (30 %) reste un verrou dur obligatoire.',
          bodyEn: 'FSC, PAFC, or OLB accelerate mill segregation (20%) and legality (20%), but plot-level GeoJSON (30%) stays a mandatory hard lock.'
        },
        table: {
          captionFr: 'Schémas actifs dans le Bassin du Congo : ce qu’ils couvrent vs ce qui reste obligatoire',
          captionEn: 'Active Congo Basin Schemes: What They Cover vs. What Remains Mandatory',
          headersFr: ['Schéma', 'Force terrain', 'Encore obligatoire pour le RDUE'],
          headersEn: ['Scheme', 'Field Strength', 'Still Mandatory for EUDR'],
          rowsFr: [
            ['FSC / FSC Trace', 'Gestion durable + droits sociaux & CLIP (>70 critères)', 'GeoJSON parcellaire AAC + DDR dans TRACES-NT'],
            ['PEFC / PAFC (>4M ha)', 'Traçabilité Bassin du Congo & appui ATIBT / GIZ', 'Polygones GPS 6 décimales + 100 % ségrégation (pas de crédit)'],
            ['OLB / TLV / PBN', 'Vérification légalité & chaîne de contrôle en scierie', 'Preuve zéro déforestation post-2020 + GeoJSON parcellaire']
          ],
          rowsEn: [
            ['FSC / FSC Trace', 'Sustainable forestry + social/FPIC audits (70+ criteria)', 'AAC plot GeoJSON + TRACES-NT DDS filing'],
            ['PEFC / PAFC (>4M ha)', 'Regional Congo Basin chain of custody & ATIBT support', '6-decimal plot polygons + 100% physical segregation'],
            ['OLB / TLV / PBN', 'Verified legality & mill chain-of-custody checks', 'Post-2020 deforestation-free check + plot GeoJSON']
          ]
        },
        voice: {
          roleFr: 'Auditeur indépendant de certification & développeur traçabilité',
          roleEn: 'Independent Certification Auditor & Traceability Specialist',
          quoteFr:
            'Il y a cinq ans nous étions deux ou trois à bâtir des outils de diligence en Europe ; aujourd’hui il y en a cent — dont certains conçus par des gens qui n’ont jamais mis les pieds en forêt tropicale et ignorent tout de la falsification documentaire locale.',
          quoteEn:
            'Five years ago only two or three of us built due diligence software; today there are a hundred—some built by people who have never been in a tropical forest and understand nothing about local paper document forgery.',
          takeawayFr: 'Combinez audits terrain crédibles (FSC, PAFC, OLB) et vérification rigoureuse des polygones parcellaires.',
          takeawayEn: 'Combine credible field audits (FSC, PAFC, OLB) with strict plot-level GeoJSON verification.',
          sourceRef: 'Anonymized Practitioner Compendium, Excerpt 5.2'
        },
        chart: {
          titleFr: 'Pondération du score de préparation final (100 % — verrou GeoJSON à 30 %)',
          titleEn: 'Capstone Readiness Pillar Weights (100% — 30% Plot GeoJSON Hard Lock)',
          sourceRef: 'Module 12 Capstone Readiness Architecture',
          bars: [
            { labelFr: '2. GeoJSON Parcellaire (VERROU DUR — jamais auto-rempli)', labelEn: '2. Plot-Level GeoJSON (HARD LOCK — never pre-filled)', valueDisplay: '30%', percentWidth: 100, tone: 'red' },
            { labelFr: '3. Ségrégation Scierie & Transit (Assisté CoC)', labelEn: '3. Mill Segregation & Transit (CoC-assisted)', valueDisplay: '20%', percentWidth: 67, tone: 'amber' },
            { labelFr: '4. Légalité Art. 2(40) & Atténuation (Assisté Audit)', labelEn: '4. Art. 2(40) Legality & Mitigation (Audit-assisted)', valueDisplay: '20%', percentWidth: 67, tone: 'amber' },
            { labelFr: '1. Éligibilité & Rôle (M1–M3)', labelEn: '1. Eligibility & Role Clarity (M1–M3)', valueDisplay: '15%', percentWidth: 50, tone: 'forest' },
            { labelFr: '5. Dossier acheteur / DDR (M8–M10)', labelEn: '5. Data Pack / DDS Readiness (M8–M10)', valueDisplay: '15%', percentWidth: 50, tone: 'forest' }
          ]
        },
        explorable: {
          titleFr: 'Détecteur de mythes Certification : Jusqu’où FSC / PAFC / OLB vous mène ?',
          titleEn: 'Certification Myth-Buster: How Far Do FSC / PAFC / OLB Take You?',
          promptFr: 'Cliquez sur une combinaison certificat + dossier pour voir le verdict du Tableau de Bord Final :',
          promptEn: 'Click a certificate + dossier combination to see the Capstone Readiness verdict:',
          states: [
            {
              id: 'fsc_no_geo',
              labelFr: 'FSC valide + Carte globale UFA (sans polygones parcellaires)',
              labelEn: 'Active FSC + Concession-Wide UFA Map (No Harvest Plots)',
              outcomeTone: 'danger',
              headlineFr: 'BLOQUÉ (VERROU DUR 30 %) — Aucun « couloir vert » FSC',
              headlineEn: 'BLOCKED (30% HARD LOCK) — Zero FSC “Green Lane”',
              explanationFr: 'FSC aide la légalité et la chaîne de contrôle (Ambre), mais ne débloque JAMAIS le pilier GeoJSON parcellaire.',
              explanationEn: 'FSC accelerates legality and CoC evidence (Amber), yet NEVER unlocks the mandatory plot-level GeoJSON hard lock.'
            },
            {
              id: 'olb_70_30',
              labelFr: '70 % OLB vérifié + 30 % bois local sans GPS',
              labelEn: '70% OLB Verified + 30% Local Timber Without GPS',
              outcomeTone: 'danger',
              headlineFr: 'DISQUALIFIÉ — Le modèle pourcentage/crédit est interdit',
              headlineEn: 'DISQUALIFIED — Percentage/Credit Mixing Is Banned',
              explanationFr: '100 % du bois physique du conteneur doit posséder un polygone validé et des preuves légales Art. 2(40).',
              explanationEn: '100% of physical timber in the consignment must carry validated plot polygons and Art. 2(40) legality.'
            },
            {
              id: 'pafc_plus_geo',
              labelFr: 'PAFC/FSC Ségrégation Physique + GeoJSON AAC validé + Dossier acheteur complet',
              labelEn: 'PAFC/FSC Physical Segregation + Validated AAC GeoJSON + Complete Data Pack',
              outcomeTone: 'success',
              headlineFr: 'VERT (>= 85 %) — Prêt Acheteur UE & Audit BLE/NVWA',
              headlineEn: 'GREEN (>= 85%) — EU Buyer-Ready & Audit-Proof',
              explanationFr: 'La certification renforce la confiance Art. 10 pendant que vos preuves parcellaires lèvent 100 % des verrous critiques.',
              explanationEn: 'Certification strengthens Art. 10 risk assessment while validated plot GeoJSON clears every hard lock.'
            }
          ]
        }
      },
      {
        id: 'm12-ch2',
        shortTitleFr: 'Parcs Bois & Fiscalité',
        shortTitleEn: 'Wood Parks & Taxes',
        titleFr: 'Infrastructures publiques SCBFE (50 M USD) & Fiscalité incitative',
        titleEn: 'SCBFE Shared Public Infrastructure (US$50M) & Fiscal Incentives',
        legalCitation: 'World Bank SCBFE PAD Comp. 1.2 & 3.2; ATIBT (2025)',
        paragraphsFr: [
          'Les PME n’ont pas à financer seules leurs séchoirs ou guichets de conformité : SCBFE Phase 1 déploie des Parcs de Services Bois au Cameroun (24 M USD, 2–3 parcs) et au Congo (18,75 M USD) dotés de séchoirs collectifs, énergie biomasse à partir de déchets de bois, stockage de bois légal et guichets uniques (permis, douanes, certification), complétés par 4 M USD de Centres d’Échange de Bois au Congo et 3,25 M USD pour le système d’information forestier en RCA.',
          'Par ailleurs, les incitations fiscales nationales — comme des taxes de superficie différenciées autour de 300 FCFA/ha pour les concessions certifiées contre jusqu’à 900 FCFA/ha pour les non certifiées — aident à compenser le coût récurrent des audits.'
        ],
        paragraphsEn: [
          'Small sawmills do not have to pay for drying kilns and compliance centers alone: SCBFE Phase 1 funds SME Wood Service Parks in Cameroon (US$24M, 2–3 parks) and RoC (US$18.75M) with shared kilns, wood-waste power, legal timber storage, and one-stop permit shops—alongside US$4M in RoC Wood Exchange Centers and US$3.25M for CAR’s Forest Information System.',
          'Meanwhile, lower national area taxes—around 300 CFA francs/ha for certified concessions versus up to 900 CFA francs/ha for uncertified firms—help pay for annual audits.'
        ],
        quickCheck: {
          personaFr: 'Directeur d’exploitation au Gabon',
          personaEn: 'Gabon Operations Director',
          questionFr: 'Votre concession détient un certificat FSC valide. L’acheteur demande uniquement la carte globale de la concession UFA au lieu des parcelles de coupe annuelles (AAC). Que faites-vous ?',
          questionEn: 'Your concession holds an active FSC certificate. Your buyer asks only for the full UFA concession boundary instead of annual harvest plot (AAC) polygons. What do you do?',
          options: [
            {
              id: 'send_ufa_fsc',
              labelFr: 'Envoyer la carte globale UFA : le certificat FSC dispense du détail parcellaire.',
              labelEn: 'Send the full UFA boundary: FSC waives plot-level GeoJSON.',
              isCorrect: false
            },
            {
              id: 'send_aac_plots',
              labelFr: 'Extraire et envoyer les polygones exacts des parcelles AAC récoltées : le GeoJSON reste obligatoire.',
              labelEn: 'Extract and send exact AAC harvest plot polygons: plot GeoJSON remains mandatory.',
              isCorrect: true
            },
            {
              id: 'mix_70_30',
              labelFr: 'Déclarer « 70 % FSC / 30 % sans GPS » sur la même DDR.',
              labelEn: 'Declare "70% FSC / 30% without GPS" on the same DDS.',
              isCorrect: false
            }
          ],
          explanationFr: 'Aucune certification ne crée de « couloir vert » : envoyez toujours les polygones exacts des parcelles récoltées (100 % du bois, jamais en pourcentage).',
          explanationEn: 'Certification never creates a "green lane": always export exact harvest plot polygons covering 100% of the physical wood (never a percentage mix).'
        },
        deepDive: {
          titleFr: 'Deux cas finaux : « Le Piège du Certifié » (FSC Cameroun) & « Pourcentage Mixte » (OLB Gabon)',
          titleEn: 'Two Capstone Cases: "The Certified Trap" (Cameroon FSC) & "Percentage Mix" (Gabon OLB)',
          paragraphsFr: [
            'Cas A (FSC Cameroun → Hambourg) : Même avec un certificat FSC actif couvrant 40 % du score (CoC + légalité), envoyer le shapefile global de l’UFA au lieu des parcelles AAC maintient le verrou GeoJSON (30 %) et bloque le dossier auprès de la BLE.',
            'Cas B (OLB Gabon) : Un acheteur propose « 70 % certifié OLB / 30 % non certifié sans GPS ». Double faute fatale : le Gabon (Faible Risque) exige le GeoJSON sur 100 % du lot, et les 30 % sans GPS disqualifient toute la cargaison.'
          ],
          paragraphsEn: [
            'Case A (Cameroon FSC → Hamburg): Even with valid FSC covering 40% of readiness weight, sending a concession-wide UFA shapefile instead of AAC harvest plots keeps Plot GeoJSON (30%) HARD LOCKED and triggers a BLE block.',
            'Case B (Gabon OLB): A buyer proposes "70% OLB certified / 30% non-certified without GPS." Two fatal errors: Low-Risk Gabon requires plot GeoJSON for 100% of the batch, and the 30% un-geolocated fraction disqualifies the entire shipment.'
          ]
        }
      }
    ],
    takeawaysFr: [
      'FSC, PEFC/PAFC et OLB accélèrent jusqu’à 40 % du score (Ambre), jamais le verrou GeoJSON (30 %).',
      'Seuls les dossiers >= 85 % sans aucun verrou critique obtiennent le statut Vert « Prêt Acheteur UE ».',
      'Dans l’Atelier pratique, testez vos certificats et exportez votre plan d’action final en PDF.'
    ],
    takeawaysEn: [
      'FSC, PEFC/PAFC, and OLB accelerate up to 40% of readiness (Amber), never the 30% GeoJSON hard lock.',
      'Only shipments scoring >=85% with zero critical blockers earn Green "Buyer-Ready" status.',
      'In the Interactive Lab, test your certificates and export your final FR/EN Capstone Readiness Plan.'
    ],
    references: [
      'ATIBT (2025). Rapport d’Activité 2025 (PAFC Bassin du Congo, GIZ TTT, FSC/OLB/TLV/PBN databases).',
      'European Commission (2025/2026). Guidance C/2025/3588; DG Environment Brussels Minutes (8 June 2026); FSC International Bonn Minutes (9 June 2026).',
      'BLE LiveEO Summit & Belgian Competent Authorities Consultation (2026); VSS EUDR Study (Cosimo et al., 2024); Bruzzese et al. (2025).',
      'World Bank (2025/2026). SCBFE Phase 1 PAD (P505923), Components 1.2 & 3.2 (Wood Service Parks, Wood Exchange Centers, Matching Grants).'
    ]
  }
};
