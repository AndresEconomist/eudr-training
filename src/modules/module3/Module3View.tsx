import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, GitBranch } from 'lucide-react';
import { useAppState } from '../../state/AppStateContext';
import { useI18n } from '../../i18n/i18n';
import { eudrRules, getBusinessModelRule } from '../../rules/rulesLoader';
import { ConsequenceBanner, FadedStepBar, LegalTooltip } from '../../components/common/CommonUi';
import { ModuleVisualDiagram } from '../../components/visuals/ModuleDiagrams';
import type { BusinessModelId } from '../../rules/rulesTypes';

export const Module3View: React.FC = () => {
  const { state, setState, navigate, unlockModuleDrill } = useAppState();
  const { tri, lang } = useI18n();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [challengeReply, setChallengeReply] = useState<'A' | 'B' | 'C' | null>(null);
  const [selectedModel, setSelectedModel] = useState<BusinessModelId>(
    state.module3.businessModel ?? 'non_eu_exporter_fob_cif'
  );

  const activeRule = getBusinessModelRule(selectedModel);

  const nodes = [
    {
      num: 1,
      titleFr: 'Douane UE (Frontière)',
      titleEn: 'EU Customs Border',
      titleEs: 'Aduana UE (Frontera)',
      descFr: 'Exige le N° de référence DDR avant mainlevée (art. 26).',
      descEn: 'Requires DDS Reference Number prior to clearance (Art. 26).',
      descEs: 'Exige el N.º de referencia DDS antes del levante (art. 26).'
    },
    {
      num: 2,
      titleFr: 'Importateur UE (1er metteur)',
      titleEn: 'EU Importer (1st Placer)',
      titleEs: 'Importador UE (1.er introductor)',
      descFr: 'Opérateur amont : dépose la DDR avec son EORI.',
      descEn: 'Upstream Operator: files DDS in TRACES-NT with EORI.',
      descEs: 'Operador Aguas Arriba: presenta la DDD (DDS) en TRACES-NT con su EORI.'
    },
    {
      num: 3,
      titleFr: 'Exportateur hors UE (FOB vs DDP)',
      titleEn: 'Non-EU Exporter (FOB vs DDP)',
      titleEs: 'Exportador fuera de la UE (FOB vs DDP)',
      descFr: 'FOB/CIF : envoie dossier acheteur. DDP : EORI + DDR obligatoires.',
      descEn: 'FOB/CIF: sends Data Pack. DDP: EORI + DDS mandatory.',
      descEs: 'FOB/CIF: envía paquete de datos. DDP: EORI + DDS obligatorios.'
    },
    {
      num: 4,
      titleFr: 'Scierie / Transformateur',
      titleEn: 'Sawmill / Processor',
      titleEs: 'Aserradero / Transformador',
      descFr: 'Ségrégation physique, rendements et lots GeoJSON.',
      descEn: 'Physical segregation, conversion ratios & GeoJSON.',
      descEs: 'Segregación física, rendimientos y lotes GeoJSON.'
    },
    {
      num: 5,
      titleFr: 'Parcelle Forestière',
      titleEn: 'Forest Plot / Producer',
      titleEs: 'Parcela Forestal / Productor',
      descFr: 'Polygones WGS84 (6 déc.) + légalité 8 piliers.',
      descEn: 'WGS84 polygons (6 dec.) + 8-pillar legality.',
      descEs: 'Polígonos WGS84 (6 dec.) + legalidad en 8 pilares.'
    }
  ];

  const applyBusinessModel = (bm: BusinessModelId) => {
    setSelectedModel(bm);
    const rule = getBusinessModelRule(bm);
    setState((prev) => ({
      ...prev,
      module3: {
        completed: true,
        stepCompleted: 3,
        businessModel: bm,
        statutoryRole: rule.statutoryRole,
        obligations: {
          mustSubmitDDS: rule.mustSubmitDDS,
          eligibleForSD: rule.eligibleForSD,
          requiresTracesAccount: rule.requiresTracesAccount,
          requiresEori: rule.requiresEori,
          mustCollectDdsRef: rule.mustCollectDdsRef,
          retentionYears: rule.retentionYears
        },
        uiFlags: {
          showTracesWalkthrough: rule.requiresTracesAccount,
          showThirdCountryWarning: Boolean(rule.thirdCountryWarning),
          showArt7DualOperatorNote: Boolean(rule.art7DualOperatorNote)
        }
      },
      module10: {
        ...prev.module10,
        roleGateMode: rule.requiresTracesAccount ? 'FULL_EXECUTION' : 'FOB_PREVIEW_ONLY'
      }
    }));
    unlockModuleDrill(3, false);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h1 className="text-lg font-bold text-slate-900">
          {tri(
            'Module 3 — Rôles de la chaîne & Simulateur de responsabilité inversée',
            'Module 3 — Supply Chain Roles & Reverse Liability Simulator',
            'Módulo 3 — Roles en la cadena y Simulador de responsabilidad inversa'
          )}
        </h1>
        <p className="mt-1 text-xs text-slate-600">
          {tri(
            'Remontez de la douane UE jusqu’à la forêt pour savoir qui dépose la DDR et qui fournit le dossier acheteur.',
            'Trace liability backward from EU customs to the forest plot to clarify who files a DDS vs. who supplies a Data Pack.',
            'Remonte desde la aduana UE hasta la parcela para saber quién presenta la DDD (DDS) y quién entrega el paquete de datos.'
          )}
        </p>
      </div>

      {/* Visual Supply Chain Flow with Arrows */}
      <ModuleVisualDiagram
        id="m3_supply_chain_flow"
        lang={lang}
        statutoryRole={activeRule.statutoryRole}
      />

      {/* 5-Node Reverse Chain Details */}
      <div className="grid gap-2 md:grid-cols-5">
        {nodes.map((n) => (
          <div
            key={n.num}
            className={`rounded-lg border p-3 text-xs ${
              n.num === 3
                ? 'border-emerald-600 bg-emerald-50 ring-1 ring-emerald-600'
                : 'border-slate-200 bg-white'
            }`}
          >
            <div className="font-bold text-emerald-950">
              {n.num}. {tri(n.titleFr, n.titleEn, n.titleEs)}
            </div>
            <p className="mt-1 text-[11px] text-slate-600">{tri(n.descFr, n.descEn, n.descEs)}</p>
          </div>
        ))}
      </div>

      <FadedStepBar
        activeStep={step}
        maxUnlockedStep={state.module3.completed ? 3 : challengeReply === 'C' ? 3 : 2}
        onSelectStep={setStep}
      />

      {step === 1 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <ConsequenceBanner
            variant="success"
            title={tri(
              'Exemple résolu : Scierie camerounaise FOB Douala → Importateur d’Anvers',
              'Solved Example: Cameroon Sawmill FOB Douala → Antwerp Importer',
              'Ejemplo resuelto: Aserradero camerunés FOB Duala → Importador de Amberes'
            )}
            body={tri(
              'L’importateur d’Anvers (Noeud 2) est l’Opérateur Amont qui dépose la DDR avec son EORI. La scierie de Douala (Noeud 3) n’a AUCUN accès TRACES-NT : elle livre le dossier acheteur amont.',
              'The Antwerp importer (Node 2) is the Upstream Operator filing the DDS with its EORI. The Douala mill (Node 3) needs NO TRACES-NT account—it delivers the Upstream Data Pack.',
              'El importador de Amberes (Nodo 2) es el Operador Aguas Arriba que presenta la DDD (DDS) con su EORI. El aserradero de Duala (Nodo 3) NO necesita cuenta TRACES-NT: entrega el paquete de datos.'
            )}
            citation="Art. 2(15), Art. 4 & FAQ 3.7"
          />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
            >
              <span>{tri('Défi : L’e-mail de l’acheteur mal informé', 'Challenge: The Misinformed Buyer Email', 'Reto: El correo del comprador mal informado')}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="rounded-lg border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950">
            <div className="font-bold">
              {tri('E-mail reçu de votre acheteur UE :', 'Email from your EU buyer:', 'Correo recibido de su comprador UE:')}
            </div>
            <p className="mt-1 italic">
              {tri(
                '« Avant de charger le conteneur FOB Douala, ouvrez un compte TRACES-NT et envoyez-nous votre numéro de déclaration RDUE ou Déclaration Simplifiée. »',
                '"Before loading the FOB Douala container, open a TRACES-NT account and send us your Simplified Declaration (SD) ID."',
                '«Antes de cargar el contenedor FOB Duala, abra una cuenta TRACES-NT y envíenos su ID de Declaración Simplificada (SD).»'
              )}
            </p>
          </div>

          <div className="space-y-2">
            {[
              {
                id: 'A' as const,
                fr: 'A) Tenter de créer un compte Opérateur TRACES-NT sans numéro EORI UE.',
                en: 'A) Try to register a TRACES-NT Operator account without an EU EORI number.',
                es: 'A) Intentar registrar una cuenta de Operador TRACES-NT sin número EORI de la UE.'
              },
              {
                id: 'B' as const,
                fr: 'B) Tenter de déposer une Déclaration Simplifiée car le pays est à Faible Risque.',
                en: 'B) File a Simplified Declaration (SD) because your country is Low Risk.',
                es: 'B) Presentar una Declaración Simplificada (SD) porque su país es de Bajo Riesgo.'
              },
              {
                id: 'C' as const,
                fr: 'C) Envoyer le dossier acheteur amont FOB (GeoJSON + légalité) et rappeler que l’acheteur UE dépose la DDR.',
                en: 'C) Send the FOB Upstream Data Pack (GeoJSON + legality) and clarify that the EU buyer files the DDS.',
                es: 'C) Enviar el paquete de datos FOB (GeoJSON + legalidad) y aclarar que el comprador UE presenta la DDD (DDS).'
              }
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setChallengeReply(opt.id)}
                className={`w-full rounded-lg border p-3 text-left text-xs font-medium ${
                  challengeReply === opt.id
                    ? 'border-emerald-700 bg-emerald-50 font-semibold text-emerald-950'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                {tri(opt.fr, opt.en, opt.es)}
              </button>
            ))}
          </div>

          {challengeReply === 'A' && (
            <ConsequenceBanner
              variant="danger"
              title={tri('Bloqué : Porte EORI requise', 'Blocked: EORI Gate Required', 'Bloqueado: Se requiere EORI UE')}
              body={tri(
                'Un exportateur hors UE sans dédouanement DDP ne possède pas de numéro EORI UE/XI et ne peut pas s’inscrire comme Opérateur dans TRACES-NT.',
                'A non-EU exporter without DDP clearance holds no EU/XI EORI number and cannot register as an Operator in TRACES-NT.',
                'Un exportador fuera de la UE sin despacho DDP carece de EORI UE/XI y no puede registrarse como Operador en TRACES-NT.'
              )}
              citation="FAQ 3.7"
            />
          )}

          {challengeReply === 'B' && (
            <ConsequenceBanner
              variant="danger"
              title={tri('Piège 1 : 4 critères cumulatifs MPPO non remplis', 'Trap 1: MSPO 4 Cumulative Criteria Not Met', 'Trampa 1: No se cumplen los 4 criterios MSPO')}
              body={tri(
                `La Déclaration Simplifiée (art. 4a) exige 4 critères cumulatifs : micro/petit producteur établi en pays à faible risque plaçant directement sa propre récolte sur le marché UE. Un exportateur FOB hors UE n'est jamais éligible.`,
                `An SD (Art. 4a) requires 4 cumulative criteria: (${eudrRules.supplyChainRoles.mspoFourCumulativeCriteria.join('; ')}). Non-EU FOB exporters never qualify.`,
                `Una SD (Art. 4a) exige 4 criterios acumulativos (${eudrRules.supplyChainRoles.mspoFourCumulativeCriteria.join('; ')}). Un exportador FOB fuera de la UE nunca califica.`
              )}
              citation="Art. 2(15a) & FAQ 3.21"
            />
          )}

          {challengeReply === 'C' && (
            <div className="space-y-3">
              <ConsequenceBanner
                variant="success"
                title={tri('Réponse conforme !', 'Compliant Response!', '¡Respuesta conforme!')}
                body={tri(
                  'Vous évitez l’erreur TRACES-NT et livrez exactement les données Annexe II attendues par votre acheteur UE.',
                  'You avoid invalid TRACES-NT registration and deliver the exact Annex II Data Pack your EU buyer needs.',
                  'Evita un registro inválido en TRACES-NT y entrega exactamente el Data Pack Anexo II que necesita tu comprador UE.'
                )}
              />
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    applyBusinessModel(selectedModel);
                    setStep(3);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
                >
                  <span>{tri('Configurer mon routeur de rôle', 'Open Personalized Role Router', 'Abrir enrutador de rol personalizado')}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <GitBranch className="h-4 w-4 text-emerald-700" />
            <span>
              {tri('Routeur de Rôle Personnalisé (État Partagé)', 'Personalized Role Router (Live State)', 'Enrutador de Rol Personalizado (Estado Compartido)')}{' '}
              <LegalTooltip citation="Reg. (EU) 2025/2650 Art. 4, 5, 6, 7" />
            </span>
          </div>

          <select
            value={selectedModel}
            onChange={(e) => applyBusinessModel(e.target.value as BusinessModelId)}
            className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm"
          >
            <option value="non_eu_exporter_fob_cif">{tri('Exportateur hors UE (FOB / CIF)', 'Non-EU Exporter (FOB / CIF)', 'Exportador fuera de la UE (FOB / CIF)')}</option>
            <option value="non_eu_exporter_ddp">{tri('Exportateur hors UE dédouanant en UE (DDP — Art. 7)', 'Non-EU Exporter clearing EU customs (DDP — Art. 7)', 'Exportador fuera de la UE con despacho en UE (DDP — Art. 7)')}</option>
            <option value="third_country_reexporter">{tri('Importateur UE de bois transformé en pays tiers (ex. Chine/Inde)', 'EU Importer of 3rd-Country Processed Wood (e.g. China/India)', 'Importador UE de madera procesada en tercer país (China/India)')}</option>
            <option value="eu_importer_sme">{tri('Importateur PME établi dans l’UE', 'EU SME Importer', 'Importador PYME establecido en la UE')}</option>
            <option value="eu_downstream_sme">{tri('Opérateur / Négociant PME en aval dans l’UE (Art. 5)', 'EU SME Downstream Operator / Trader (Art. 5)', 'Operador / Comerciante PYME aguas abajo en UE (Art. 5)')}</option>
            <option value="sawmill_domestic">{tri('Scierie / Concession locale vendant sur le marché intérieur', 'Local Sawmill / Concession selling domestically', 'Aserradero / Concesión local que vende en el mercado interno')}</option>
          </select>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs">
              <div className="text-slate-500">{tri('Statut légal', 'Statutory Role', 'Estatus legal')}</div>
              <div className="mt-1 font-bold text-slate-900">{activeRule.statutoryRole}</div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs">
              <div className="text-slate-500">{tri('Compte TRACES-NT / EORI ?', 'TRACES-NT / EORI Needed?', '¿Cuenta TRACES-NT / EORI?')}</div>
              <div className="mt-1 font-bold text-slate-900">
                {activeRule.requiresTracesAccount ? tri('OUI (Obligatoire)', 'YES (Required)', 'SÍ (Obligatorio)') : tri('NON (Data Pack seul)', 'NO (Data Pack only)', 'NO (Solo Data Pack)')}
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs">
              <div className="text-slate-500">{tri('Conservation archives', 'Record Retention', 'Conservación de archivos')}</div>
              <div className="mt-1 font-bold text-slate-900">{activeRule.retentionYears} {tri('ans', 'years', 'años')}</div>
            </div>
          </div>

          {activeRule.thirdCountryWarning && (
            <ConsequenceBanner
              variant="warning"
              title={tri('Piège 2 : Transformation en pays tiers', 'Trap 2: Third-Country Processing Hub', 'Trampa 2: Transformación en tercer país')}
              body={tri(
                'Les meubles fabriqués en Chine/Inde avec du bois du Bassin du Congo n’ont aucune DDR préalable : l’importateur UE est Opérateur Amont et doit retracer les parcelles d’origine.',
                'Furniture made in China/India from Congo Basin logs has no prior EU DDS: the EU importer is an Upstream Operator required to trace back to the original forest plots.',
                'Los muebles fabricados en China/India con madera de la Cuenca del Congo carecen de DDS previa: el importador UE es Operador Aguas Arriba y debe rastrear las parcelas.'
              )}
              citation="Infographics Text Box 4"
            />
          )}

          {activeRule.art7DualOperatorNote && (
            <ConsequenceBanner
              variant="info"
              title={tri('Règle Double Opérateur (Article 7)', 'Dual Operator Rule (Article 7)', 'Regla de Doble Operador (Artículo 7)')}
              body={tri(
                'En DDP, vous déposez la DDR avec votre EORI UE/XI, mais le premier client UE qui revend le bois est également réputé Opérateur.',
                'Under DDP you file the DDS with your EU/XI EORI, and the first EU buyer making those goods available is also deemed an Operator.',
                'En DDP, tú presenta la DDD (DDS) con su EORI UE/XI, y el primer cliente UE que revende la madera también se considera Operador.'
              )}
              citation="EUDR Art. 7"
            />
          )}

          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
              <CheckCircle2 className="h-4 w-4" />
              <span>{tri('Rôle enregistré dans le profil partagé', 'Role saved to shared profile', 'Rol guardado en el perfil compartido')}</span>
            </div>
            <button
              type="button"
              onClick={() => navigate('module_4')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
            >
              <span>{tri('Continuer vers Module 4 (GeoJSON)', 'Continue to Module 4 (GeoJSON)', 'Continuar al Módulo 4 (GeoJSON)')}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
