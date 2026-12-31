import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Play, ShieldAlert } from 'lucide-react';
import { useAppState } from '../../state/AppStateContext';
import { useI18n } from '../../i18n/i18n';
import {
  checkProductScope,
  eudrRules,
  findSpeciesRule,
  getAllCountries,
  getAllSpecies,
  getBusinessModelRule,
  getCountryRule,
  getExcludedCategories,
  getIncludedHsProducts
} from '../../rules/rulesLoader';
import {
  ConfidenceSelector,
  ConsequenceBanner,
  LegalTooltip
} from '../../components/common/CommonUi';
import type { CountryIso2 } from '../../rules/rulesTypes';
import type { ConfidenceLevel, HarvestAreaType, IncotermSetup } from '../../state/appStateTypes';

export const Module1View: React.FC = () => {
  const { state, setState, navigate, unlockModuleDrill } = useAppState();
  const { lang, bi, tri } = useI18n();
  const [screen, setScreen] = useState<1 | 2 | 3 | 4>(1);
  const [workedExampleOpen, setWorkedExampleOpen] = useState(false);

  const [hsCode, setHsCode] = useState<string>(state.shipmentProfile.hsCode ?? '4407');
  const [speciesQuery, setSpeciesQuery] = useState<string>(
    state.shipmentProfile.speciesScientific ?? 'Entandrophragma cylindricum'
  );
  const [countryIso2, setCountryIso2] = useState<CountryIso2>(
    state.shipmentProfile.countryIso2 ?? 'CM'
  );
  const [harvestArea, setHarvestArea] = useState<HarvestAreaType>(
    state.shipmentProfile.harvestAreaType ?? 'concession_ufa_cfad'
  );
  const [incoterm, setIncoterm] = useState<IncotermSetup>(
    state.shipmentProfile.incotermSetup ?? 'fob_cif_eu'
  );
  const [companyName, setCompanyName] = useState<string>(state.shipmentProfile.companyName);
  const [post2020Deforest, setPost2020Deforest] = useState<boolean>(
    state.shipmentProfile.post2020Deforestation ?? false
  );
  const [post2020Degrad, setPost2020Degrad] = useState<boolean>(
    state.shipmentProfile.post2020Degradation ?? false
  );
  const [confidence, setConfidence] = useState<ConfidenceLevel | null>(
    state.module1.confidenceScore
  );

  const scopeResult = checkProductScope(hsCode);
  const speciesRule = findSpeciesRule(speciesQuery);
  const countryRule = getCountryRule(countryIso2);
  const allCountries = getAllCountries();
  const allSpecies = getAllSpecies();
  const includedHs = getIncludedHsProducts();
  const excludedHs = getExcludedCategories();

  const applyWorkedExample = (preset: 'CM_SAPELLI' | 'CF_DOUALA') => {
    setWorkedExampleOpen(true);
    if (preset === 'CM_SAPELLI') {
      setHsCode('4407');
      setSpeciesQuery('Entandrophragma cylindricum');
      setCountryIso2('CM');
      setHarvestArea('concession_ufa_cfad');
      setIncoterm('fob_cif_eu');
      setPost2020Deforest(false);
      setPost2020Degrad(false);
    } else {
      setHsCode('4407');
      setSpeciesQuery('Pterocarpus soyauxii');
      setCountryIso2('CF');
      setHarvestArea('concession_ufa_cfad');
      setIncoterm('fob_cif_eu');
      setPost2020Deforest(false);
      setPost2020Degrad(false);
    }
  };

  const finalizeTriage = () => {
    const verdict = !scopeResult.covered
      ? 'OUT_OF_SCOPE'
      : post2020Deforest || post2020Degrad
        ? 'NO_INELIGIBLE'
        : 'CONDITIONAL_YES';

    const bmMap: Record<IncotermSetup, Parameters<typeof getBusinessModelRule>[0]> = {
      fob_cif_eu: 'non_eu_exporter_fob_cif',
      ddp_eu: 'non_eu_exporter_ddp',
      third_country_hub: 'third_country_reexporter',
      local_supplier: 'sawmill_domestic',
      eu_importer_sme: 'eu_importer_sme',
      eu_downstream_sme: 'eu_downstream_sme'
    };
    const bm = bmMap[incoterm];
    const roleRule = getBusinessModelRule(bm);
    const transitCorridor = countryIso2 === 'CF' ? 'CF->CM->DOUALA' : null;
    const caveats = [
      'eligibility_not_compliance',
      'low_risk_still_requires_geojson_and_legality',
      ...(speciesRule?.requiresExportAndEuImportPermit ? ['cites_permits_mandatory'] : []),
      scopeResult.eutrCovered ? 'no_2027_grace_period_for_eutr_wood' : 'non_eutr_2027_buyer_demand'
    ];

    setState((prev) => ({
      ...prev,
      shipmentProfile: {
        ...prev.shipmentProfile,
        initialized: true,
        companyName,
        batchId: `${countryIso2}-${(speciesRule?.commonNames[0] ?? 'WOOD').slice(0, 3).toUpperCase()}-2026-01`,
        countryIso2,
        harvestAreaType: harvestArea,
        hsCode,
        speciesScientific: speciesRule?.scientificName ?? speciesQuery,
        speciesCommon: speciesRule?.commonNames[0] ?? speciesQuery,
        incotermSetup: incoterm,
        thirdCountryHub: incoterm === 'third_country_hub' ? 'CN' : null,
        transitCorridor,
        post2020Deforestation: post2020Deforest,
        post2020Degradation: post2020Degrad
      },
      module1: {
        completed: true,
        workedExampleViewed: workedExampleOpen || prev.module1.workedExampleViewed,
        verdict,
        caveatsTriggered: caveats,
        confidenceScore: confidence
      },
      module3: {
        ...prev.module3,
        businessModel: bm,
        statutoryRole: roleRule.statutoryRole,
        obligations: {
          mustSubmitDDS: roleRule.mustSubmitDDS,
          eligibleForSD: roleRule.eligibleForSD,
          requiresTracesAccount: roleRule.requiresTracesAccount,
          requiresEori: roleRule.requiresEori,
          mustCollectDdsRef: roleRule.mustCollectDdsRef,
          retentionYears: roleRule.retentionYears
        },
        uiFlags: {
          showTracesWalkthrough: roleRule.requiresTracesAccount,
          showThirdCountryWarning: Boolean(roleRule.thirdCountryWarning),
          showArt7DualOperatorNote: Boolean(roleRule.art7DualOperatorNote)
        }
      },
      module10: {
        ...prev.module10,
        roleGateMode: roleRule.requiresTracesAccount ? 'FULL_EXECUTION' : 'FOB_PREVIEW_ONLY'
      }
    }));
    unlockModuleDrill(1, false);
    setScreen(4);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div>
          <h1 className="text-lg font-bold text-slate-900">
            {tri(
              'Module 1 — Triage d’Éligibilité & Initialisation du Profil (<60s)',
              'Module 1 — 60-Second Eligibility & Role Triage',
              'Módulo 1 — Triaje de Elegibilidad e Inicialización del Perfil (<60s)'
            )}
          </h1>
          <p className="text-xs text-slate-600">
            {tri(
              'Répondez à 3 questions simples pour initialiser votre lot et vérifier vos délais réels.',
              'Answer 3 operational checks to initialize your shared shipment profile and deadlines.',
              'Responde a 3 verificaciones operativas para inicializar tu lote y comprobar tus plazos reales.'
            )}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => applyWorkedExample('CM_SAPELLI')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
          >
            <Play className="h-3.5 w-3.5" />
            <span>{tri('Exemple : Cameroun Sapelli', 'Worked Example: Cameroon Sapelli', 'Ejemplo: Camerún Sapelli')}</span>
          </button>
          <button
            type="button"
            onClick={() => applyWorkedExample('CF_DOUALA')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100"
          >
            <Play className="h-3.5 w-3.5" />
            <span>{tri('Exemple : RCA Padouk via Douala', 'Worked Example: CAR Padouk via Douala', 'Ejemplo: RCA Padouk vía Duala')}</span>
          </button>
        </div>
      </div>

      {/* Screen Progress */}
      <div className="grid grid-cols-4 gap-2">
        {[1, 2, 3, 4].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => (s < 4 || state.module1.completed ? setScreen(s as 1 | 2 | 3 | 4) : null)}
            className={`rounded-lg border px-2 py-2 text-xs font-semibold ${
              screen === s
                ? 'border-emerald-700 bg-emerald-700 text-white'
                : 'border-slate-200 bg-white text-slate-600'
            }`}
          >
            {s === 1 && tri('1. Produit & Essence', '1. Product & Species', '1. Producto y Especie')}
            {s === 2 && tri('2. Pays & Incoterm', '2. Country & Setup', '2. País e Incoterm')}
            {s === 3 && tri('3. Seuil 31 Déc 2020', '3. Post-2020 Gate', '3. Corte 31 Dic 2020')}
            {s === 4 && tri('4. Verdict & Profil', '4. Verdict & Profile', '4. Veredicto y Perfil')}
          </button>
        ))}
      </div>

      {/* Screen 1: Product & Species */}
      {screen === 1 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div>
            <label className="block text-xs font-bold text-slate-700">
              {tri('Produit bois (Code SH Annexe I)', 'Wood Product (Annex I HS Code)', 'Producto de madera (Código SA Anexo I)')}{' '}
              <LegalTooltip
                citation="Reg. (EU) 2023/1115 Annex I & Reg. (EU) 2025/2650"
                detail="HS Ch. 44 (incl. 4402 charcoal), Ch. 47, Ch. 48, 9401, 9403 are IN scope. Ch. 49 printed books and recycled wood are EXCLUDED."
              />
            </label>
            <select
              value={hsCode}
              onChange={(e) => setHsCode(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm"
            >
              {includedHs.map((p) => (
                <option key={p.hs} value={p.hs}>
                  {tri('SH', 'HS', 'SA')} {p.hs} — {tri(p.descriptionFr ?? p.description, p.description, p.descriptionEs ?? p.description)}{' '}
                  {p.addedByEudr ? tri('(Ajouté RDUE)', '(Added by EUDR)', '(Añadido EUDR)') : ''}
                </option>
              ))}
              {excludedHs.map((ex) => (
                <option key={ex.code} value={ex.code}>
                  [{tri('EXCLU', 'EXCLUDED', 'EXCLUIDO')}] {ex.code} — {tri(ex.nameFr ?? ex.name, ex.name, ex.nameEs ?? ex.name)}
                </option>
              ))}
            </select>
          </div>

          {!scopeResult.covered ? (
            <ConsequenceBanner
              variant="info"
              title={tri('HORS CHAMP RDUE (OUT OF SCOPE)', 'OUT OF SCOPE UNDER EUDR', 'FUERA DEL ÁMBITO EUDR')}
              body={
                (lang === 'fr'
                  ? scopeResult.reasonFr ?? scopeResult.reason
                  : lang === 'es'
                    ? scopeResult.reasonEs ?? scopeResult.reason
                    : scopeResult.reason) ??
                tri(
                  'Ce produit est exclu de l’Annexe I du RDUE.',
                  'This product is excluded from EUDR Annex I.',
                  'Este producto está excluido del Anexo I del EUDR.'
                )
              }
              citation="Reg. (EU) 2025/2650 / Recital 40"
            />
          ) : (
            <ConsequenceBanner
              variant={scopeResult.eutrCovered ? 'warning' : 'info'}
              title={tri(
                `Produit couvert — Échéance : ${scopeResult.applicableDeadline}`,
                `In-Scope Product — Binding Deadline: ${scopeResult.applicableDeadline}`,
                `Producto cubierto — Plazo vinculante: ${scopeResult.applicableDeadline}`
              )}
              body={
                scopeResult.eutrCovered
                  ? tri(
                      'Produit déjà couvert par l’ancien RBUE : AUCUN délai de grâce PME au-delà du 30 décembre 2026.',
                      'Previously covered by EUTR: NO SME grace period beyond 30 December 2026.',
                      'Ya cubierto por el antiguo EUTR: SIN prórroga PYME más allá del 30 de diciembre de 2026.'
                    )
                  : tri(
                      'Nouveau produit RDUE : report micro/petite entreprise jusqu’au 30 juin 2027 (mais les acheteurs UE exigent déjà les données).',
                      'Newly added EUDR product: micro/small deferral to 30 June 2027 (though EU buyers already demand full data).',
                      'Nuevo producto EUDR: prórroga micro/pequeña empresa hasta el 30 de junio de 2027 (aunque los compradores UE ya exigen los datos).'
                    )
              }
              citation="Art. 38(3) & Reg. (EU) 2025/2650"
            />
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700">
              {tri('Essence forestière (Nom commun & latin)', 'Timber Species (Common & Latin Name)', 'Especie forestal (Nombre común y latín)')}
            </label>
            <select
              value={speciesRule ? speciesQuery : '__CUSTOM__'}
              onChange={(e) => {
                if (e.target.value === '__CUSTOM__') {
                  setSpeciesQuery('');
                } else {
                  setSpeciesQuery(e.target.value);
                }
              }}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm"
            >
              {allSpecies.map((sp) => (
                <option key={sp.scientificName} value={sp.scientificName}>
                  {sp.commonNames.join(' / ')} ({sp.scientificName}) —{' '}
                  {sp.status === 'LISTED'
                    ? tri(`CITES Annexe ${sp.citesAppendix}`, `CITES App. ${sp.citesAppendix}`, `CITES Apéndice ${sp.citesAppendix}`)
                    : tri('Non-CITES (Liste de veille)', 'Non-CITES (Watchlist)', 'No CITES (Lista de vigilancia)')}
                </option>
              ))}
              <option value="__CUSTOM__">
                {tri('Autre essence (saisie libre / vérification manuelle)', 'Other species (manual entry / CITES check)', 'Otra especie (entrada manual / verificación CITES)')}
              </option>
            </select>
            {!speciesRule && (
              <input
                type="text"
                value={speciesQuery}
                onChange={(e) => setSpeciesQuery(e.target.value)}
                placeholder={tri('Ex. Terminalia superba (Fraké)', 'e.g. Terminalia superba (Limba)', 'Ej. Terminalia superba (Fraké)')}
                className="mt-2 w-full rounded-lg border border-amber-400 bg-amber-50/40 p-2 text-xs"
              />
            )}
          </div>

          {!speciesRule && (
            <ConsequenceBanner
              variant="warning"
              title={tri(
                'Statut CITES NON VÉRIFIÉ — Contrôle manuel requis',
                'CITES Status UNVERIFIED — Manual Check Required',
                'Estado CITES NO VERIFICADO — Revisión manual requerida'
              )}
              body={tri(
                'Cette essence n’est pas dans notre liste pré-chargée. Ne présumez jamais qu’elle est hors CITES : vérifiez le nom scientifique exact sur speciesplus.net avant exportation.',
                'This species is not in the preloaded list. Never assume it is exempt from CITES: verify the exact botanical name on speciesplus.net before loading.',
                'Esta especie no figura en la lista precargada. Nunca asuma que está exenta de CITES: verifique el nombre científico exacto en speciesplus.net antes de embarcar.'
              )}
              citation="CITES Appendices (5 Mar 2026) & Art. 9(1)(a)"
            />
          )}

          {speciesRule?.status === 'LISTED' && (
            <ConsequenceBanner
              variant="warning"
              title={tri(
                `Alerte CITES Annexe ${speciesRule.citesAppendix} : ${speciesRule.commonNames[0]}`,
                `CITES Appendix ${speciesRule.citesAppendix} Flag: ${speciesRule.commonNames[0]}`,
                `Alerta CITES Apéndice ${speciesRule.citesAppendix}: ${speciesRule.commonNames[0]}`
              )}
              body={tri(
                'Éligible uniquement avec permis d’exportation CITES, permis d’importation UE et avis de commerce non préjudiciable (ACNP) valides.',
                `Eligible ONLY with valid CITES export permit, EU import permit, and Non-Detriment Finding (NDF). ${speciesRule.note ?? ''}`,
                'Elegible SOLO con permiso de exportación CITES, permiso de importación UE y dictamen DENP (NDF) válidos.'
              )}
              citation="CITES Appendices (5 Mar 2026) & EUDR Art. 2(40)(h)"
            />
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => (scopeResult.covered ? setScreen(2) : finalizeTriage())}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800"
            >
              <span>
                {scopeResult.covered
                  ? tri('Étape suivante', 'Next Step', 'Siguiente paso')
                  : tri('Voir le verdict hors champ', 'View Out-of-Scope Verdict', 'Ver veredicto fuera de ámbito')}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Screen 2: Country, Harvest Area & Transaction Setup */}
      {screen === 2 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-slate-700">
                {tri('Nom de votre entreprise / scierie', 'Company / Mill Name', 'Nombre de su empresa / aserradero')}
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 p-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">
                {tri('Pays de récolte (Production)', 'Country of Harvest (Production)', 'País de cosecha (Producción)')}
              </label>
              <select
                value={countryIso2}
                onChange={(e) => setCountryIso2(e.target.value as CountryIso2)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm"
              >
                {allCountries.map((c) => (
                  <option key={c.iso2} value={c.iso2}>
                    {tri(c.nameFr, c.name, c.nameEs ?? c.name)} (
                    {c.riskTier === 'LOW_RISK'
                      ? tri('Faible risque', 'Low Risk', 'Bajo riesgo')
                      : tri('Risque standard', 'Standard Risk', 'Riesgo estándar')}
                    )
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-slate-700">
                {tri('Type de zone de récolte', 'Harvest Area Type', 'Tipo de zona de aprovechamiento')}
              </label>
              <select
                value={harvestArea}
                onChange={(e) => setHarvestArea(e.target.value as HarvestAreaType)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm"
              >
                <option value="concession_ufa_cfad">{tri('Concession / UFA / CFAD', 'Concession / UFA / CFAD', 'Concesión / UFA / CFAD')}</option>
                <option value="vente_de_coupe">Vente de Coupe</option>
                <option value="community_forest">{tri('Forêt communautaire', 'Community Forest', 'Bosque comunitario')}</option>
                <option value="plantation">{tri('Plantation forestière', 'Forest Plantation', 'Plantación forestal')}</option>
                <option value="farmland">{tri('Terre agricole / agroforesterie', 'Farmland / Agroforestry', 'Tierra agrícola / agroforestería')}</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">
                {tri('Schéma commercial / Incoterm', 'Transaction / Incoterm Setup', 'Esquema comercial / Incoterm')}
              </label>
              <select
                value={incoterm}
                onChange={(e) => setIncoterm(e.target.value as IncotermSetup)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm"
              >
                <option value="fob_cif_eu">{tri('Exportateur hors UE (FOB / CIF vers port UE)', 'Non-EU Exporter (FOB / CIF to EU port)', 'Exportador fuera de la UE (FOB / CIF a puerto UE)')}</option>
                <option value="ddp_eu">{tri('Exportateur hors UE dédouanant en UE (DDP)', 'Non-EU Exporter clearing EU customs (DDP)', 'Exportador fuera de la UE que despacha en la UE (DDP)')}</option>
                <option value="third_country_hub">{tri('Via hub tiers (ex. Chine / Inde → UE)', 'Via 3rd-country hub (e.g. China / India → EU)', 'Vía hub en tercer país (ej. China / India → UE)')}</option>
                <option value="local_supplier">{tri('Fournisseur local de grumes / scierie', 'Local log supplier / domestic mill', 'Proveedor local de trozas / aserradero')}</option>
                <option value="eu_importer_sme">{tri('Importateur PME établi dans l’UE', 'EU-established SME Importer', 'Importador PYME establecido en la UE')}</option>
                <option value="eu_downstream_sme">{tri('Opérateur / négociant PME en aval dans l’UE', 'EU SME Downstream Operator / Trader', 'Operador / comerciante PYME aguas abajo en la UE')}</option>
              </select>
            </div>
          </div>

          {countryRule && (
            <ConsequenceBanner
              variant={countryRule.riskTier === 'LOW_RISK' ? 'info' : 'warning'}
              title={
                countryRule.riskTier === 'LOW_RISK'
                  ? tri(
                      `${countryRule.nameFr} : Risque Faible (1 % contrôles/an) — Portails : ${countryRule.traceabilitySystem}`,
                      `${countryRule.name}: Low Risk (1% annual checks) — System: ${countryRule.traceabilitySystem}`,
                      `${countryRule.nameEs ?? countryRule.name}: Bajo Riesgo (1 % controles/año) — Sistema: ${countryRule.traceabilitySystem}`
                    )
                  : tri(
                      `${countryRule.nameFr} : Risque Standard (3 % contrôles/an) — Diligence complète Art. 9-11`,
                      `${countryRule.name}: Standard Risk (3% annual checks) — Full Art. 9-11 Due Diligence`,
                      `${countryRule.nameEs ?? countryRule.name}: Riesgo Estándar (3 % controles/año) — Diligencia completa Art. 9-11`
                    )
              }
              body={
                countryIso2 === 'CF'
                  ? tri(
                      'Corridor détecté : RCA → Cameroun → Port de Douala. Les contrôles anti-contournement (art. 13(1)) s’appliquent.',
                      'Corridor detected: CAR → Cameroon → Port of Douala. Art. 13(1) transit anti-circumvention checks apply.',
                      'Corredor detectado: RCA → Camerún → Puerto de Duala. Aplican controles antielusión (art. 13(1)).'
                    )
                  : countryRule.roundLogExportBanActive
                    ? tri(
                        `Interdiction d'exportation de grumes déjà active. Décision CEMAC 06/24 : interdiction régionale le ${eudrRules.deadlines.cemacRoundLogExportBanDate}.`,
                        `Round-log export ban already active. CEMAC Decision 06/24 extends regional ban on ${eudrRules.deadlines.cemacRoundLogExportBanDate}.`,
                        `Prohibición de exportar trozas ya activa. Decisión CEMAC 06/24: prohibición regional el ${eudrRules.deadlines.cemacRoundLogExportBanDate}.`
                      )
                    : tri(
                        `Décision CEMAC 06/24 : interdiction des grumes brutes dès le ${eudrRules.deadlines.cemacRoundLogExportBanDate}, accélérant le sciage/placage.`,
                        `CEMAC Decision 06/24 bans unprocessed log exports by ${eudrRules.deadlines.cemacRoundLogExportBanDate}, accelerating sawnwood/veneer.`,
                        `Decisión CEMAC 06/24: prohíbe trozas en bruto desde el ${eudrRules.deadlines.cemacRoundLogExportBanDate}, impulsando el aserrado/chapa.`
                      )
              }
              citation="Implementing Reg. (EU) 2025/1093 & CEMAC 06/24"
            />
          )}

          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => setScreen(1)}
              className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700"
            >
              {tri('Retour', 'Back', 'Atrás')}
            </button>
            <button
              type="button"
              onClick={() => setScreen(3)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800"
            >
              <span>{tri('Étape suivante', 'Next Step', 'Siguiente paso')}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Screen 3: Post-2020 Deforestation & Degradation Gate */}
      {screen === 3 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <ConsequenceBanner
            variant="info"
            title={tri(
              'Règle critique : Non-déforestation ≠ Légalité',
              'Critical Rule: Deforestation-Free ≠ Legality',
              'Regla crítica: Libre de deforestación ≠ Legalidad'
            )}
            body={tri(
              'Même avec un permis national légal, une parcelle déboisée pour l’agriculture ou dégradée en plantation après le 31 décembre 2020 est INTERDITE en UE.',
              'Even with a legal national clearing permit, land converted to agriculture or degraded to plantation after 31 December 2020 is INELIGIBLE for the EU market.',
              'Incluso con permiso nacional legal, una parcela deforestada para agricultura o degradada a plantación tras el 31 de diciembre de 2020 es NO ELEGIBLE para la UE.'
            )}
            citation="Art. 2(3), 2(7), 2(13) & Art. 3(a)"
          />

          <div className="space-y-3">
            <div className="rounded-lg border border-slate-200 p-3.5">
              <div className="text-xs font-bold text-slate-800">
                1.{' '}
                {tri(
                  `Cette terre a-t-elle été défrichée depuis une forêt (>0,5 ha, arbres >5 m, couvert >10 %) vers l'agriculture après le ${eudrRules.deadlines.deforestationAndDegradationCutoff} ?`,
                  `Was this land cleared from forest (>0.5 ha, trees >5m, >10% canopy) for agricultural use after ${eudrRules.deadlines.deforestationAndDegradationCutoff}?`,
                  `¿Se desmontó este terreno de bosque (>0,5 ha, árboles >5 m, cobertura >10 %) para uso agrícola después del ${eudrRules.deadlines.deforestationAndDegradationCutoff}?`
                )}
              </div>
              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setPost2020Deforest(false)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-semibold ${
                    !post2020Deforest
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                      : 'border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {tri('Non (Aucune déforestation post-2020)', 'No (Zero post-2020 deforestation)', 'No (Cero deforestación post-2020)')}
                </button>
                <button
                  type="button"
                  onClick={() => setPost2020Deforest(true)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-semibold ${
                    post2020Deforest
                      ? 'border-red-600 bg-red-50 text-red-900'
                      : 'border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {tri('Oui (Convertie après 2020)', 'Yes (Cleared after 2020)', 'Sí (Convertida tras 2020)')}
                </button>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 p-3.5">
              <div className="text-xs font-bold text-slate-800">
                2.{' '}
                {tri(
                  `Une forêt primaire ou naturellement régénérée a-t-elle été convertie en plantation ou autre terre boisée pendant/après la récolte après le ${eudrRules.deadlines.deforestationAndDegradationCutoff} ?`,
                  `Was primary or naturally regenerating forest converted into a plantation or other wooded land during/after harvesting after ${eudrRules.deadlines.deforestationAndDegradationCutoff}?`,
                  `¿Se convirtió un bosque primario o regenerado naturalmente en plantación u otra tierra boscosa durante o tras la corta después del ${eudrRules.deadlines.deforestationAndDegradationCutoff}?`
                )}{' '}
                <LegalTooltip
                  citation="Art. 2(7) & FAQ 4.7"
                  detail={eudrRules.forestDefinition.naturalDisturbanceCaveat}
                />
              </div>
              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setPost2020Degrad(false)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-semibold ${
                    !post2020Degrad
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                      : 'border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {tri('Non (Aucune dégradation induite)', 'No (No induced degradation)', 'No (Sin degradación inducida)')}
                </button>
                <button
                  type="button"
                  onClick={() => setPost2020Degrad(true)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-semibold ${
                    post2020Degrad
                      ? 'border-red-600 bg-red-50 text-red-900'
                      : 'border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {tri('Oui (Convertie en plantation)', 'Yes (Converted to plantation)', 'Sí (Convertida en plantación)')}
                </button>
              </div>
            </div>
          </div>

          <ConfidenceSelector value={confidence} onChange={setConfidence} />

          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => setScreen(2)}
              className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700"
            >
              {tri('Retour', 'Back', 'Atrás')}
            </button>
            <button
              type="button"
              onClick={finalizeTriage}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800"
            >
              <span>{tri('Obtenir le Verdict & Initialiser', 'Get Verdict & Initialize Profile', 'Obtener Veredicto e Inicializar')}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Screen 4: Instant Verdict + 4 Mandatory Caveats */}
      {screen === 4 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          {state.module1.verdict === 'CONDITIONAL_YES' ? (
            <ConsequenceBanner
              variant="success"
              title={tri('OUI CONDITIONNEL — Éligible à la préparation RDUE', 'CONDITIONAL YES — Eligible for EUDR Preparation', 'SÍ CONDICIONAL — Elegible para preparación EUDR')}
              body={tri(
                `Profil initialisé (${state.shipmentProfile.batchId}). Tous les modules suivants sont maintenant pré-remplis.`,
                `Shared profile initialized (${state.shipmentProfile.batchId}). All downstream modules are now pre-filled.`,
                `Perfil compartido inicializado (${state.shipmentProfile.batchId}). Todos los módulos siguientes quedan prellenados.`
              )}
              citation="EUDR Art. 3"
            />
          ) : (
            <ConsequenceBanner
              variant="danger"
              title={
                state.module1.verdict === 'OUT_OF_SCOPE'
                  ? tri('HORS CHAMP RDUE', 'OUT OF EUDR SCOPE', 'FUERA DEL ÁMBITO EUDR')
                  : tri('NON ÉLIGIBLE — Lot bloqué au titre de l’art. 3(a)', 'INELIGIBLE — Blocked under Art. 3(a)', 'NO ELEGIBLE — Bloqueado según el art. 3(a)')
              }
              body={tri(
                'Ce lot ne peut pas être placé sur le marché de l’UE en raison du seuil du 31 décembre 2020 ou du champ d’application.',
                'This shipment cannot enter the EU market due to the 31 Dec 2020 cutoff gate or product scope.',
                'Este lote no puede entrar en el mercado UE debido a la fecha de corte del 31 dic. 2020 o al alcance del producto.'
              )}
            />
          )}

          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-amber-950">
              <ShieldAlert className="h-4 w-4" />
              <span>
                {tri(
                  '4 Réserves Obligatoires à Retenir',
                  '4 Non-Negotiable Operational Caveats',
                  '4 Advertencias Operativas Obligatorias'
                )}
              </span>
            </div>
            <ul className="space-y-1.5 text-xs text-amber-900">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>
                  {tri(
                    '1. Éligibilité ≠ conformité : le GeoJSON parcellaire, la légalité 8 piliers (art. 2(40)) et la DDR restent obligatoires.',
                    '1. Eligibility ≠ compliance: plot GeoJSON, 8-pillar legality (Art. 2(40)), and EU DDS are still required.',
                    '1. Elegibilidad ≠ cumplimiento: el GeoJSON por parcela, los 8 pilares legales (Art. 2(40)) y la DDD (DDS) UE siguen siendo obligatorios.'
                  )}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>
                  {tri(
                    '2. Le statut Faible Risque (RCA, Gabon, Congo) ne dispense JAMAIS de la géolocalisation ni des preuves de légalité.',
                    '2. Low-Risk status (CAR, Gabon, RoC) NEVER waives plot geolocation or legality proof.',
                    '2. El estatus de Bajo Riesgo (RCA, Gabón, Congo) NUNCA exime de la geolocalización ni de las pruebas de legalidad.'
                  )}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>
                  {tri(
                    '3. Les essences CITES (Doussié, Padouk, Acajou, Assamela, Kevazingo) exigent des permis CITES Export/Import + ACNP distincts.',
                    '3. CITES species (Doussié, Padouk, Khaya, Assamela, Kevazingo) require separate CITES Export/Import permits & NDFs.',
                    '3. Las especies CITES (Doussié, Padouk, Caoba, Assamela, Kevazingo) exigen permisos CITES Export/Import + DENP (NDF) independientes.'
                  )}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>
                  {tri(
                    `4. Les acheteurs UE sont tenus dès le ${eudrRules.deadlines.applicationDateLargeMediumAndEutrTimber} (aucun report PME 2027 pour le bois ex-EUTR).`,
                    `4. EU buyers are bound from ${eudrRules.deadlines.applicationDateLargeMediumAndEutrTimber} (no 2027 SME grace period for EUTR-covered wood).`,
                    `4. Los compradores UE están obligados desde el ${eudrRules.deadlines.applicationDateLargeMediumAndEutrTimber} (sin prórroga PYME 2027 para madera ex-EUTR).`
                  )}
                </span>
              </li>
            </ul>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => navigate('module_2')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800"
            >
              <span>{tri('Continuer vers Module 2', 'Continue to Module 2', 'Continuar al Módulo 2')}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
