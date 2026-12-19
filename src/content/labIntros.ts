export interface LabIntro {
  contextFr: string;
  contextEn: string;
  contextEs: string;
  goalsFr: string[];
  goalsEn: string[];
  goalsEs: string[];
  stepsFr: string[];
  stepsEn: string[];
  stepsEs: string[];
}

export const LAB_INTROS: Record<number, LabIntro> = {
  1: {
    contextFr:
      'Vous venez de découvrir les bases du RDUE. Utilisez cet atelier de triage (60 s) pour configurer votre lot type — il préremplira automatiquement les 11 modules suivants.',
    contextEn:
      'You just learned the EUDR basics. Use this 60-second triage lab to configure a sample shipment—it auto-fills your origin, species, and role across the next 11 modules.',
    contextEs:
      'Acabas de ver las bases del EUDR. Usa este taller de triaje (60 s) para configurar un lote de ejemplo: rellenará automáticamente tu país, especie y rol en los próximos 11 módulos.',
    goalsFr: [
      'Vérifier si votre produit (code SH) entre dans le champ du RDUE et son échéance réelle',
      'Repérer si votre essence déclenche un contrôle CITES Annexe II ou une vérification manuelle',
      'Enregistrer votre profil de lot (pays, essence, Incoterm) pour personnaliser la suite du cours'
    ],
    goalsEn: [
      'Confirm whether your HS code is in EUDR scope and check its binding deadline',
      'Detect if your timber species triggers CITES Appendix II permits or a manual Species+ check',
      'Save your shipment profile (country, species, Incoterm) to tailor every remaining module'
    ],
    goalsEs: [
      'Confirmar si tu código SA entra en el EUDR y consultar su fecha límite real',
      'Detectar si tu especie activa permisos CITES Apéndice II o revisión manual en Species+',
      'Guardar tu perfil de lote (país, especie, Incoterm) para personalizar el resto del curso'
    ],
    stepsFr: [
      'Chargez un exemple prêt à l’emploi ou choisissez votre propre code SH et essence botanique.',
      'Sélectionnez votre pays de récolte et votre Incoterm (FOB/CIF vs DDP) pour calculer votre rôle.',
      'Consultez le diagnostic final puis cliquez sur « Enregistrer » pour activer votre dossier partagé.'
    ],
    stepsEn: [
      'Load a quick worked example or select your own HS code and timber species.',
      'Choose your harvest country and Incoterm (FOB/CIF vs. DDP) to determine your EUDR role.',
      'Review the triage result and save your profile to unlock personalized labs downstream.'
    ],
    stepsEs: [
      'Carga un ejemplo listo o selecciona tu propio código SA y especie forestal.',
      'Elige tu país de cosecha y tu Incoterm (FOB/CIF o DDP) para determinar tu rol EUDR.',
      'Revisa el diagnóstico final y guarda tu perfil para personalizar los siguientes talleres.'
    ]
  },
  2: {
    contextFr:
      'Beaucoup d’exportateurs et d’acheteurs raisonnent encore avec les anciennes habitudes du RBUE (2013). Entraînez-vous à repérer ces pièges avant qu’ils ne bloquent un conteneur.',
    contextEn:
      'Many exporters and buyers still rely on outdated EUTR (2013) habits. Practice spotting those legacy traps before they stall a real container at EU customs.',
    contextEs:
      'Muchos exportadores y compradores siguen aplicando hábitos antiguos del EUTR (2013). Practica cómo detectar esas trampas antes de que bloqueen un contenedor en aduana UE.',
    goalsFr: [
      'Distinguer ce qui reste valable sous le RDUE de ce qui doit absolument changer',
      'Éviter les erreurs de date (aucun report PME pour les bois déjà couverts par le RBUE)',
      'Corriger les affirmations erronées sur les stocks pré-29 juin 2023 et la douane UE'
    ],
    goalsEn: [
      'Separate EUTR habits that carry over from rules that change completely under EUDR',
      'Avoid deadline mistakes (zero SME grace period for EUTR-covered wood)',
      'Challenge false claims on pre-29 June 2023 legacy stock and EU customs codes'
    ],
    goalsEs: [
      'Separar los hábitos del EUTR que continúan de las reglas que cambian bajo el EUDR',
      'Evitar errores de plazo (sin prórroga PYME para madera ya cubierta por el EUTR)',
      'Desmontar afirmaciones falsas sobre stock pre-29 jun. 2023 y códigos aduaneros UE'
    ],
    stepsFr: [
      'Lisez chaque carte de situation réaliste (e-mail d’acheteur, rumeur de marché ou règle douanière).',
      'Décidez si la pratique résiste au RDUE ou s’il s’agit d’un piège bloquant.',
      'Lisez l’explication légale et la conséquence concrète puis terminez toutes les cartes.'
    ],
    stepsEn: [
      'Read each realistic card (buyer claim, deadline rumor, or legacy customs rule).',
      'Decide whether the practice still holds under EUDR or triggers a compliance trap.',
      'Read the legal feedback and real-world consequence, then complete the full deck.'
    ],
    stepsEs: [
      'Lee cada tarjeta realista (afirmación de comprador, rumor de plazo o regla aduanera).',
      'Decide si la práctica sigue siendo válida bajo el EUDR o si es una trampa bloqueante.',
      'Lee la explicación legal y la consecuencia real, y completa todo el mazo.'
    ]
  },
  3: {
    contextFr:
      'Des acheteurs européens demandent parfois à tort à une scierie FOB d’ouvrir un compte TRACES-NT. Simulez la chaîne d’approvisionnement pour clarifier qui fait quoi et répondre avec assurance.',
    contextEn:
      'EU buyers sometimes mistakenly ask FOB mills to open a TRACES-NT account. Simulate your supply chain here to clarify exact legal duties and send a confident reply.',
    contextEs:
      'A veces los compradores UE piden por error a un aserradero FOB abrir cuenta en TRACES-NT. Simula tu cadena de suministro para aclarar responsabilidades y responder con seguridad.',
    goalsFr: [
      'Identifier l’acteur légalement tenu de déposer la DDR selon votre modèle commercial',
      'Reconnaître qui a besoin d’un numéro EORI et d’un accès TRACES-NT',
      'Préparer une réponse professionnelle bilingue à un acheteur mal informé'
    ],
    goalsEn: [
      'Identify who legally submits the DDS under your exact commercial setup',
      'Confirm which actor needs an EU EORI number and TRACES-NT access',
      'Generate a ready-to-send reply clarifying duties to a misinformed EU buyer'
    ],
    goalsEs: [
      'Identificar quién debe presentar legalmente la DDD (DDS) según tu modelo comercial',
      'Confirmar qué actor necesita un número EORI y acceso a TRACES-NT',
      'Preparar una respuesta profesional para un comprador europeo mal informado'
    ],
    stepsFr: [
      'Choisissez votre schéma d’exportation (FOB/CIF, DDP, réexportateur ou importateur UE).',
      'Examinez le partage des responsabilités et les pièges d’Incoterm affichés.',
      'Validez votre rôle et exportez si besoin le modèle de réponse acheteur.'
    ],
    stepsEn: [
      'Pick your trade setup (FOB/CIF exporter, DDP seller, re-exporter, or EU importer).',
      'Inspect the resulting legal duties, EORI needs, and TRACES-NT obligations.',
      'Confirm your role and copy or export the buyer clarification template.'
    ],
    stepsEs: [
      'Elige tu esquema comercial (exportador FOB/CIF, vendedor DDP, reexportador o importador UE).',
      'Revisa las obligaciones legales, el requisito de EORI y el acceso a TRACES-NT.',
      'Confirma tu rol y copia o exporta la plantilla de respuesta al comprador.'
    ]
  },
  4: {
    contextFr:
      'La plupart des rejets dans TRACES-NT viennent d’erreurs géométriques simples (croisements, trous, décimales manquantes). Utilisez cet inspecteur hors ligne pour diagnostiquer et réparer un fichier GeoJSON sans géomètre.',
    contextEn:
      'Most TRACES-NT rejections stem from simple geometry errors (self-intersections, holes, or truncated decimals). Use this offline inspector to diagnose and repair a GeoJSON plot file—no GIS software required.',
    contextEs:
      'La mayoría de los rechazos en TRACES-NT se deben a errores geométricos sencillos (cruces, huecos o decimales incompletos). Usa este inspector sin conexión para diagnosticar y reparar un archivo GeoJSON sin software SIG.',
    goalsFr: [
      'Lire un diagnostic géométrique (règle <= 4 ha Point / > 4 ha Polygone, 2D sans altitude Z)',
      'Corriger les erreurs bloquantes signalées sur la carte schématique',
      'Tester votre propre fichier .geojson et exporter une version propre (< 25 Mo)'
    ],
    goalsEn: [
      'Read plot geometry checks (<=4 ha Point / >4 ha Polygon, 2D only without Z altitude)',
      'Fix blocking errors highlighted directly on the schematic canvas',
      'Inspect your own .geojson file and download a clean TRACES-ready version (<25 MB)'
    ],
    goalsEs: [
      'Interpretar las reglas geométricas (<= 4 ha Punto / > 4 ha Polígono, 2D sin altitud Z)',
      'Corregir los errores bloqueantes marcados directamente en el mapa esquemático',
      'Probar tu propio archivo .geojson y descargar una versión lista para TRACES-NT (< 25 MB)'
    ],
    stepsFr: [
      'Observez d’abord le polygone défectueux et les pastilles rouges signalant chaque erreur.',
      'Utilisez les boutons de réparation un par un jusqu’à obtenir 0 erreur bloquante.',
      'Optionnel : importez votre propre fichier .geojson pour le vérifier hors ligne puis exportez-le.'
    ],
    stepsEn: [
      'Inspect the broken sample polygon and check each red error badge pinned to the plot.',
      'Apply the repair controls step by step until zero blocking errors remain.',
      'Optional: upload your own .geojson file to validate it offline and export the fixed copy.'
    ],
    stepsEs: [
      'Observa el polígono defectuoso y las etiquetas rojas que señalan cada error.',
      'Aplica los botones de reparación paso a paso hasta llegar a 0 errores bloqueantes.',
      'Opcional: sube tu propio archivo .geojson para validarlo sin conexión y exportar la versión corregida.'
    ]
  },
  5: {
    contextFr:
      'Même un bois parfaitement cartographié échoue s’il est mélangé à des grumes non tracées en scierie ou si un scellé manque en transit. Testez vos réflexes opérationnels sur une simulation de lot.',
    contextEn:
      'Even perfectly mapped timber fails if mixed with unverified logs at the mill or missing seals during transit. Test your yard and corridor decisions inside this time-sensitive simulation.',
    contextEs:
      'Incluso la madera bien mapeada falla si se mezcla con trozas sin GPS en el aserradero o si faltan precintos en tránsito. Pon a prueba tus decisiones de patio y corredor en esta simulación.',
    goalsFr: [
      'Maintenir une ségrégation physique à 100 % (zéro bilan massique)',
      'Vérifier la cohérence du rendement grumes → sciages (plage réaliste des bois tropicaux)',
      'Sécuriser les preuves de transit transfrontalier (ex. RCA → Douala)'
    ],
    goalsEn: [
      'Enforce 100% physical batch segregation (zero mass-balance mixing)',
      'Check log-to-sawnwood conversion yield realism against tropical hardwood benchmarks',
      'Verify cross-border transit seal logs and origin preservation through hubs'
    ],
    goalsEs: [
      'Mantener una segregación física al 100 % (cero balance de masas)',
      'Verificar que el rendimiento troza → madera aserrada sea realista',
      'Asegurar el registro continuo de precintos en tránsitos transfronterizos (ej. RCA → Duala)'
    ],
    stepsFr: [
      'Configurez les entrées du parc à grumes (séparation Parc A / Parc B et taux de bois non vérifié).',
      'Ajustez le volume de sciages produit pour vérifier si une alerte de rendement se déclenche.',
      'Validez les contrôles de transit / scellés puis exportez la fiche de preuve scierie en PDF.'
    ],
    stepsEn: [
      'Configure your sawmill yard intake (Yard A/B segregation and unverified log share).',
      'Adjust sawnwood output to check whether the volumetric yield triggers an alert.',
      'Complete the transit seal checks and download the Mill Proof Sheet PDF.'
    ],
    stepsEs: [
      'Configura las entradas del patio de trozas (separación Patio A/B y porcentaje sin verificar).',
      'Ajusta el volumen aserrado para comprobar si salta una alerta de rendimiento.',
      'Completa los controles de tránsito y precintos, y descarga la ficha de prueba del aserradero en PDF.'
    ]
  },
  6: {
    contextFr:
      'Les 8 piliers légaux de l’article 2(40) restent obligatoires même dans les pays à Faible Risque, et les permis CITES exigent un suivi distinct. Utilisez cet atelier en 3 étapes pour auditer votre dossier pays.',
    contextEn:
      'All 8 Article 2(40) legality pillars stay mandatory even in Low-Risk countries, and CITES species run on a separate permit track. Use this 3-step lab to audit your country dossier.',
    contextEs:
      'Los 8 pilares legales del artículo 2(40) son obligatorios incluso en países de Riesgo Bajo, y las especies CITES siguen una vía aparte. Usa este taller en 3 pasos para auditar tu expediente.',
    goalsFr: [
      'Repérer les pièces manquantes ou incomplètes sur un dossier réaliste de votre pays',
      'Répondre correctement à une demande de « licence FLEGT » (aucun pays du Bassin du Congo n’en délivre)',
      'Générer une demande bilingue (FR/EN) de pièces manquantes prête à envoyer au fournisseur'
    ],
    goalsEn: [
      'Spot real documentation gaps across the 8 Article 2(40) legality pillars',
      'Handle a buyer request for a “FLEGT license” accurately (none issued in the Congo Basin)',
      'Export a bilingual (FR/EN) Missing Documents Request PDF tailored to your country'
    ],
    goalsEs: [
      'Detectar lagunas reales en los 8 pilares legales del artículo 2(40)',
      'Responder correctamente ante una petición de «licencia FLEGT» (no se emiten en la Cuenca del Congo)',
      'Exportar una solicitud bilingüe (FR/EN) de documentos faltantes adaptada a tu país'
    ],
    stepsFr: [
      'Étape 1 : parcourez l’exemple de dossier légal annoté pour votre pays d’origine.',
      'Étape 2 : repérez les 2 piliers réellement défaillants et choisissez la bonne réponse sur FLEGT.',
      'Étape 3 : évaluez vos propres pièces et permis CITES puis téléchargez votre demande de compléments.'
    ],
    stepsEn: [
      'Step 1: review the solved legality mapping for your selected harvest country.',
      'Step 2: identify the 2 defective pillars in the excerpt set and answer the FLEGT question.',
      'Step 3: mark the status of your own 8 pillars and CITES permits, then export your gap request.'
    ],
    stepsEs: [
      'Paso 1: revisa el ejemplo resuelto de legalidad para tu país de cosecha.',
      'Paso 2: identifica los 2 pilares defectuosos en los extractos y responde sobre FLEGT.',
      'Paso 3: marca el estado de tus 8 pilares y permisos CITES, y exporta tu solicitud de documentos.'
    ]
  },
  7: {
    contextFr:
      'Face à une alerte ONG (article 31) ou un blocage douanier (72 h), envoyer 450 Mo de fichiers en vrac échoue toujours. Construisez ici un kit de preuves ciblé article 11.',
    contextEn:
      'When an NGO alert (Article 31) or 72-hour border hold hits, sending a 450 MB file dump always fails. Practice assembling a targeted Article 11 evidence kit here.',
    contextEs:
      'Ante una alerta de ONG (artículo 31) o retención aduanera de 72 h, enviar 450 MB sin ordenar siempre falla. Practica cómo armar un paquete de pruebas específico del artículo 11.',
    goalsFr: [
      'Associer chaque signal d’alerte à une mesure d’atténuation proportionnée (art. 11)',
      'Distinguer les preuves ciblées recevables des documents inutiles ou trop vagues',
      'Exporter un résumé d’atténuation prêt pour l’audit et archivé sur 5 ans'
    ],
    goalsEn: [
      'Pair each concrete risk trigger with a proportionate Article 11 mitigation measure',
      'Distinguish targeted, shipment-linked proof from vague generic file dumps',
      'Download an audit-ready Article 11 Mitigation Summary PDF'
    ],
    goalsEs: [
      'Asociar cada señal de riesgo con una medida de mitigación proporcional (art. 11)',
      'Distinguir pruebas concretas del lote frente a envíos masivos sin indexar',
      'Descargar un resumen de mitigación Art. 11 listo para auditoría en PDF'
    ],
    stepsFr: [
      'Étape 1 : observez comment une alerte RCA → Douala est levée par 3 preuves précises.',
      'Étape 2 : sélectionnez les bonnes mesures correctives face aux scénarios d’alerte.',
      'Étape 3 : complétez votre plan de réponse et exportez votre fiche PDF.'
    ],
    stepsEn: [
      'Step 1: inspect how 3 focused proofs clear a CAR-to-Douala transit alert.',
      'Step 2: choose the right mitigation actions for each triggered red flag.',
      'Step 3: complete your shipment defense checklist and export the summary PDF.'
    ],
    stepsEs: [
      'Paso 1: observa cómo 3 pruebas concretas levantan una alerta de tránsito RCA → Duala.',
      'Paso 2: elige las acciones de mitigación correctas para cada bandera roja.',
      'Paso 3: completa tu plan de respuesta y exporta el resumen en PDF.'
    ]
  },
  8: {
    contextFr:
      'Un acheteur européen reçoit des dizaines de dossiers chaque semaine. Ce qui fait la différence est une arborescence propre en 5 dossiers, légère et standardisée.',
    contextEn:
      'EU buyers review dozens of supplier packs every week. A clean, lightweight, standardized 5-folder structure is what gets your shipment approved fast.',
    contextEs:
      'Un comprador europeo revisa decenas de carpetas cada semana. Una estructura limpia, ligera y estandarizada en 5 carpetas agiliza la aprobación de tu envío.',
    goalsFr: [
      'Vérifier les contraintes techniques (GeoJSON < 25 Mo, PDFs lisibles, nommage clair)',
      'Corriger les défauts de classement ou de taille qui ralentissent le dédouanement',
      'Assembler et télécharger votre dossier acheteur standardisé (.ZIP + récapitulatif PDF)'
    ],
    goalsEn: [
      'Verify key packaging rules (GeoJSON <25 MB, readable PDFs, consistent naming)',
      'Fix misfiled or oversized items that slow down buyer review',
      'Bundle and export your standardized 5-folder Buyer-Ready Data Pack (.ZIP + PDF)'
    ],
    goalsEs: [
      'Verificar las reglas técnicas de empaquetado (GeoJSON < 25 MB, PDF legibles, nombres claros)',
      'Corregir archivos mal ubicados o demasiado pesados que retrasan la revisión',
      'Ensamblar y descargar tu paquete de datos en 5 carpetas (.ZIP + resumen PDF)'
    ],
    stepsFr: [
      'Étape 1 : parcourez la structure modèle des 5 dossiers attendue par un importateur UE.',
      'Étape 2 : repérez les fichiers problématiques et choisissez la correction adaptée.',
      'Étape 3 : cochez vos pièces prêtes et exportez le paquet acheteur complet.'
    ],
    stepsEn: [
      'Step 1: review the model 5-folder structure expected by EU importers.',
      'Step 2: inspect each item, keep valid files untouched, and fix only the defective ones.',
      'Step 3: confirm your checklist and generate the downloadable .ZIP Data Pack.'
    ],
    stepsEs: [
      'Paso 1: revisa la estructura modelo de 5 carpetas que esperan los importadores UE.',
      'Paso 2: examina cada archivo, deja intactos los válidos y corrige solo los defectuosos.',
      'Paso 3: confirma tu lista y genera el paquete .ZIP descargable.'
    ]
  },
  9: {
    contextFr:
      'Déposer une DDR est un engagement juridique contraignant (art. 4(3)). Entraînez-vous à choisir le bon mode de regroupement et à éviter les 4 verrous définitifs de la fenêtre de 72 h.',
    contextEn:
      'Submitting a DDS is a binding legal promise (Article 4(3)). Practice picking the right grouping option and avoiding the 4 hard locks inside the 72-hour edit window.',
    contextEs:
      'Presentar una DDD (DDS) es un compromiso legal vinculante (art. 4(3)). Practica cómo elegir el modo de agrupación adecuado y evitar los 4 bloqueos de la ventana de 72 h.',
    goalsFr: [
      'Choisir entre DDR simple, multilote (12 mois) et Group Head (> 25 Mo)',
      'Comprendre quand une DDR disponible peut encore être modifiée ou retirée',
      'Préparer un plan de dépôt propre avant la déclaration en douane UE'
    ],
    goalsEn: [
      'Choose between Single DDS, Multi-Batch (12 months), and Group Head (>25 MB)',
      'Recognize when an AVAILABLE DDS can still be amended or withdrawn',
      'Produce a clean DDS filing plan ready before EU customs submission'
    ],
    goalsEs: [
      'Elegir entre DDD simple, multilote (12 meses) y Group Head (> 25 MB)',
      'Reconocer cuándo una DDD disponible aún puede modificarse o retirarse',
      'Preparar un plan de presentación limpio antes del despacho aduanero UE'
    ],
    stepsFr: [
      'Étape 1 : comparez un exemple modèle de regroupement DDR et son cycle de vie.',
      'Étape 2 : diagnostiquez les erreurs de regroupement ou de modification tardive.',
      'Étape 3 : simulez les paramètres de votre propre lot pour obtenir votre plan de dépôt.'
    ],
    stepsEn: [
      'Step 1: examine a solved DDS grouping case and its 7-state lifecycle.',
      'Step 2: catch invalid grouping choices and hard-locked post-submission edits.',
      'Step 3: configure your own shipment scenario to generate a filing decision plan.'
    ],
    stepsEs: [
      'Paso 1: analiza un caso modelo de agrupación DDD y su ciclo de vida.',
      'Paso 2: detecta errores de agrupación y ediciones bloqueadas tras el envío.',
      'Paso 3: configura tu propio escenario para generar un plan de presentación.'
    ]
  },
  10: {
    contextFr:
      'Même si vous vendez en FOB/CIF (sans compte TRACES-NT), voir l’écran réel en mode simulation vous aide à livrer des données sans erreur. Si vous êtes importateur ou vendeur DDP, testez votre dépôt ici sans risque.',
    contextEn:
      'Even if you sell FOB/CIF (no TRACES-NT account needed), stepping through this safe-mode simulator helps you deliver error-free files. DDP sellers and EU importers can rehearse the full filing flow risk-free.',
    contextEs:
      'Incluso si vendes en FOB/CIF (sin cuenta en TRACES-NT), recorrer este simulador en modo seguro te ayuda a entregar datos sin errores. Si importas o vendes DDP, ensaya el envío completo sin riesgo.',
    goalsFr: [
      'Éviter les erreurs de saisie bloquantes dans TRACES-NT (e-mail générique, unités, pays)',
      'Comprendre la différence entre N° de référence (douane) et N° de vérification (acheteur)',
      'Tester la boucle de vérification différée (+48 h) et archiver le justificatif PDF sur 5 ans'
    ],
    goalsEn: [
      'Prevent common blocking TRACES-NT clerical traps (shared email, units, country)',
      'Distinguish the Reference Number (customs) from the Verification Number (downstream)',
      'Complete the +48h delayed verification loop and save a 5-year archive PDF'
    ],
    goalsEs: [
      'Evitar errores frecuentes de captura en TRACES-NT (correo genérico, unidades, país)',
      'Distinguir el N.º de referencia (aduana) del N.º de verificación (comprador)',
      'Completar el ciclo de verificación (+48 h) y guardar el justificativo PDF de 5 años'
    ],
    stepsFr: [
      'Étape 1 : observez une fiche de dépôt TRACES-NT complète et conforme.',
      'Étape 2 : repérez et corrigez les erreurs volontaires dans le brouillon de test.',
      'Étape 3 : soumettez en mode sécurisé, avancez de +48 h puis vérifiez votre archivage PDF.'
    ],
    stepsEn: [
      'Step 1: review a clean, correctly formatted TRACES-NT filing preview.',
      'Step 2: spot and fix the deliberate errors planted inside the draft submission.',
      'Step 3: submit in safe mode, run the +48h check, and export your 5-year PDF record.'
    ],
    stepsEs: [
      'Paso 1: revisa un borrador de TRACES-NT limpio y correctamente formateado.',
      'Paso 2: detecta y corrige los errores deliberados del borrador de prueba.',
      'Paso 3: envía en modo seguro, ejecuta la revisión a +48 h y exporta el archivo PDF de 5 años.'
    ]
  },
  11: {
    contextFr:
      'La conformité RDUE coûte du temps et de l’argent, sans prime de prix automatique. Entraînez-vous à négocier 4 clauses contractuelles clés pour protéger votre trésorerie tout en gardant l’acheteur.',
    contextEn:
      'EUDR compliance adds cost without an automatic buyer price premium. Practice negotiating 4 real contract clauses to protect your mill’s cash flow while keeping the buyer on board.',
    contextEs:
      'El cumplimiento EUDR añade costes sin prima automática de precio. Practica la negociación de 4 cláusulas reales para proteger la liquidez de tu aserradero sin perder al comprador.',
    goalsFr: [
      'Équilibrer trésorerie, confidentialité des parcelles et acceptation de l’acheteur',
      'Refuser le transfert abusif des frais de surestaries liés aux contrôles de routine',
      'Identifier les instruments d’appui Banque mondiale SCBFE éligibles et exporter votre note'
    ],
    goalsEn: [
      'Balance cash flow, plot-data privacy, and buyer acceptance across 4 negotiation rounds',
      'Push back on unfair demurrage clauses tied to random EU inspections',
      'Match your profile to eligible World Bank SCBFE support tools and export a brief'
    ],
    goalsEs: [
      'Equilibrar liquidez, confidencialidad de parcelas y aceptación del comprador en 4 rondas',
      'Rechazar el traslado abusivo de estadías portuarias por inspecciones aleatorias',
      'Identificar los instrumentos del Banco Mundial SCBFE aplicables y exportar una nota'
    ],
    stepsFr: [
      'Observez l’impact de chaque proposition contractuelle sur les 3 jauges (Trésorerie, Confidentialité, Accord).',
      'Négociez les 4 clauses une par une pour trouver un compromis équilibré.',
      'Consultez les options de financement SCBFE puis exportez votre avenant et note en PDF.'
    ],
    stepsEn: [
      'Watch how each clause choice moves the 3 live gauges (Cash Flow, Privacy, Buyer Deal).',
      'Work through all 4 negotiation rounds to reach a fair, balanced compromise.',
      'Check matching SCBFE financing options and download your contract addendum PDF.'
    ],
    stepsEs: [
      'Observa cómo cada opción de cláusula mueve los 3 indicadores (Liquidez, Privacidad, Acuerdo).',
      'Negocia las 4 rondas para lograr un compromiso justo y equilibrado.',
      'Revisa las opciones de financiación SCBFE y descarga tu adenda y nota en PDF.'
    ]
  },
  12: {
    contextFr:
      'Voici le tableau de bord final. Vérifiez ce que vos certifications (FSC, PAFC, OLB) accélèrent réellement — sans jamais remplacer le GeoJSON parcellaire — et mesurez votre score de préparation.',
    contextEn:
      'This is your capstone readiness check. See what third-party certificates (FSC, PAFC, OLB) actually help accelerate—without ever replacing plot GeoJSON—and review your final export score.',
    contextEs:
      'Este es tu panel final de preparación. Comprueba qué aceleran realmente tus certificaciones (FSC, PAFC, OLB) —sin sustituir nunca el GeoJSON de parcelas— y revisa tu puntuación final.',
    goalsFr: [
      'Éviter le piège du « couloir vert » : une certification n’exempte jamais du GPS parcellaire',
      'Identifier les verrous critiques restants sur votre lot simulé',
      'Exporter votre plan d’action final de préparation RDUE en PDF'
    ],
    goalsEn: [
      'Avoid the “green lane” myth: certificates never waive mandatory plot-level GeoJSON',
      'Identify any remaining critical blockers on your simulated shipment',
      'Download your personalized final EUDR Action Plan PDF'
    ],
    goalsEs: [
      'Evitar el mito de la «vía verde»: ningún certificado exime del GeoJSON de parcelas',
      'Identificar los bloqueos críticos pendientes en tu lote simulado',
      'Descargar tu plan de acción final de preparación EUDR en PDF'
    ],
    stepsFr: [
      'Étape 1 : consultez l’exemple FSC montrant ce qui est couvert vs ce qui reste obligatoire.',
      'Étape 2 : corrigez les 2 erreurs fréquentes sur la certification OLB / PAFC.',
      'Étape 3 : activez vos certifications actives, vérifiez votre score final et exportez le PDF.'
    ],
    stepsEn: [
      'Step 1: inspect the FSC example showing what is pre-filled vs. what stays mandatory.',
      'Step 2: fix the 2 deliberate errors in the OLB / PAFC certification challenge.',
      'Step 3: toggle your active schemes, inspect your final readiness score, and export the PDF.'
    ],
    stepsEs: [
      'Paso 1: revisa el ejemplo FSC que muestra qué facilita y qué sigue siendo obligatorio.',
      'Paso 2: corrige los 2 errores deliberados en el reto OLB / PAFC.',
      'Paso 3: activa tus esquemas vigentes, consulta tu puntuación final y exporta el PDF.'
    ]
  }
};
