import React, { useEffect, useMemo, useState } from 'react';
import { BookOpenCheck, Search, X } from 'lucide-react';
import { useI18n } from '../../i18n/i18n';

interface GlossaryTerm {
  term: string;
  fullFr: string;
  fullEn: string;
  fullEs: string;
  defFr: string;
  defEn: string;
  defEs: string;
  exampleFr: string;
  exampleEn: string;
  exampleEs: string;
}

const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: 'RDUE / EUDR',
    fullFr: 'Règlement Déforestation de l’UE (2023/1115)',
    fullEn: 'EU Deforestation Regulation (2023/1115)',
    fullEs: 'Reglamento UE sobre Deforestación (2023/1115)',
    defFr:
      'Loi européenne interdisant l’entrée en Europe de bois issu de forêts déboisées ou dégradées après le 31 déc. 2020, ou récolté illégalement.',
    defEn:
      'EU law banning timber from forests deforested or degraded after 31 Dec 2020, or harvested illegally.',
    defEs:
      'Ley europea que prohíbe la entrada en Europa de madera procedente de bosques deforestados o degradados después del 31 dic. 2020, o talada ilegalmente.',
    exampleFr: 'Obligatoire dès le 30 déc. 2026 pour les sciages et grumes (aucun report PME).',
    exampleEn: 'Mandatory from 30 Dec 2026 for timber/sawnwood (no SME deferral).',
    exampleEs: 'Obligatorio desde el 30 dic. 2026 para trozas y madera aserrada (sin prórroga PYME).'
  },
  {
    term: 'RBUE / EUTR',
    fullFr: 'Règlement Bois de l’UE (995/2010 — ancien régime)',
    fullEn: 'EU Timber Regulation (995/2010 — legacy law)',
    fullEs: 'Reglamento de la Madera de la UE (995/2010 — régimen anterior)',
    defFr:
      'Ancien règlement remplacé par le RDUE. Il vérifiait la légalité sans exiger de polygones GPS ni de date butoir de déforestation.',
    defEn:
      'Previous EU timber law replaced by EUDR. Checked legality without plot GPS polygons or a deforestation cutoff.',
    defEs:
      'Antiguo reglamento sustituido por el EUDR. Verificaba la legalidad sin exigir polígonos GPS ni fecha límite de deforestación.',
    exampleFr: 'Environ 50 % de vos archives légales RBUE restent utiles sous le RDUE.',
    exampleEn: 'About 50% of your EUTR legal records remain reusable under EUDR.',
    exampleEs: 'Alrededor del 50 % de sus archivos legales EUTR siguen siendo útiles bajo el EUDR.'
  },
  {
    term: 'DDR / DDD / DDS',
    fullFr: 'Déclaration de diligence raisonnée',
    fullEn: 'Due Diligence Statement',
    fullEs: 'Declaración de diligencia debida (DDD / DDS en TRACES-NT)',
    defFr:
      'Déclaration électronique déposée dans TRACES-NT avant le dédouanement dans l’UE, qui génère le numéro de référence indispensable à la mise en libre pratique.',
    defEn:
      'Electronic statement filed in TRACES-NT prior to EU customs, producing the mandatory customs Reference Number.',
    defEs:
      'Declaración electrónica presentada en TRACES-NT antes del despacho aduanero en la UE, que genera el número de referencia obligatorio para la importación.',
    exampleFr: 'En vente FOB/CIF, c’est votre acheteur européen qui dépose la DDR — pas votre scierie.',
    exampleEn: 'Under FOB/CIF, your EU buyer files the DDS — not your sawmill.',
    exampleEs: 'En venta FOB/CIF, es su comprador europeo quien presenta la DDD — no su aserradero.'
  },
  {
    term: 'FOB / CIF',
    fullFr: 'Vente au port de départ / port d’arrivée sans dédouanement UE',
    fullEn: 'Free On Board / Cost, Insurance & Freight',
    fullEs: 'Franco a Bordo / Costo, Seguro y Flete (sin despacho en UE)',
    defFr:
      'Incoterm où l’acheteur européen dédouane la marchandise en Europe : il est donc l’Opérateur qui dépose la DDR.',
    defEn:
      'Shipping terms where the EU buyer clears customs in Europe and therefore acts as Operator filing the DDS.',
    defEs:
      'Incoterms donde el comprador europeo despacha la aduana en Europa y actúa como Operador que presenta la DDD.',
    exampleFr: 'Vous livrez un dossier acheteur complet 5 à 7 jours avant l’embarquement et n’ouvrez aucun compte TRACES-NT.',
    exampleEn: 'You send a clean Data Pack 5–7 days pre-loading and need no TRACES-NT account.',
    exampleEs: 'Usted entrega un paquete de datos limpio 5–7 días antes del embarque y no necesita cuenta en TRACES-NT.'
  },
  {
    term: 'DDP',
    fullFr: 'Rendu Droits Acquittés (dédouané en UE par le vendeur)',
    fullEn: 'Delivered Duty Paid (EU customs cleared by seller)',
    fullEs: 'Entregado con Derechos Pagados (despacho aduanero en UE por el vendedor)',
    defFr:
      'Incoterm où l’exportateur africain dédouane lui-même en Europe : il doit obtenir un EORI et déposer sa propre DDR.',
    defEn:
      'Terms where the non-EU exporter clears EU customs directly, requiring an EORI and direct DDS filing.',
    defEs:
      'Incoterm donde el exportador extracomunitario despacha directamente en aduana de la UE: requiere EORI y presentar su propia DDD.',
    exampleFr: 'Attention à l’Art. 7 : même en DDP, votre premier client UE porte aussi une responsabilité.',
    exampleEn: 'Watch Art. 7: even under DDP, your first EU customer retains joint operator responsibility.',
    exampleEs: 'Atención al Art. 7: incluso en DDP, su primer cliente en la UE conserva responsabilidad conjunta.'
  },
  {
    term: 'EORI',
    fullFr: 'Numéro d’enregistrement douanier européen',
    fullEn: 'Economic Operators Registration and Identification',
    fullEs: 'Número de Registro e Identificación de Operadores Económicos (UE)',
    defFr:
      'Identifiant douanier délivré par un État membre UE pour dédouaner et ouvrir un compte Opérateur dans TRACES-NT.',
    defEn:
      'EU customs ID required to clear imports and register an Operator account in TRACES-NT.',
    defEs:
      'Identificador aduanero emitido por un Estado miembro de la UE para despachar importaciones y registrarse como Operador en TRACES-NT.',
    exampleFr: 'Un exportateur FOB n’a pas besoin de numéro EORI.',
    exampleEn: 'An FOB exporter does not need an EORI number.',
    exampleEs: 'Un exportador FOB en Guinea Ecuatorial no necesita número EORI.'
  },
  {
    term: 'TRACES-NT',
    fullFr: 'Système d’Information RDUE de la Commission européenne',
    fullEn: 'EU Information System for EUDR Statements',
    fullEs: 'Sistema de Información EUDR de la Comisión Europea',
    defFr:
      'Portail web officiel (Acceptance pour tester, Production pour déposer) recevant les DDR et les fichiers GeoJSON.',
    defEn:
      'Official EU portal (Acceptance for sandbox tests, Production for live filings) receiving DDS and GeoJSON plots.',
    defEs:
      'Portal web oficial (Acceptance para pruebas, Production para envíos reales) que recibe las DDD (DDS) y los archivos GeoJSON.',
    exampleFr: 'Accès sécurisé par e-mail nominatif + application EU Login (SMS refusé).',
    exampleEn: 'Requires personal named email + EU Login Mobile App (SMS 2FA rejected).',
    exampleEs: 'Acceso seguro mediante correo nominativo + aplicación móvil EU Login (SMS rechazado).'
  },
  {
    term: 'SH / HS / SA',
    fullFr: 'Code douanier du Système Harmonisé',
    fullEn: 'Harmonized System Tariff Code',
    fullEs: 'Código arancelario del Sistema Armonizado',
    defFr:
      'Code numérique (ex. 4407 pour les sciages, 4403 pour les grumes) définissant si un produit entre dans l’Annexe I du RDUE.',
    defEn:
      'Customs tariff code (e.g., 4407 sawnwood, 4403 logs) determining whether a product falls under EUDR Annex I.',
    defEs:
      'Código numérico (ej. 4407 madera aserrada, 4403 trozas) que determina si un producto entra en el Anexo I del EUDR.',
    exampleFr: 'Le charbon de bois (4402) et les sièges en bois (9401) sont inclus ; les livres (Ch. 49) sont exclus.',
    exampleEn: 'Charcoal (4402) and wooden seats (9401) are included; printed books (Ch. 49) are excluded.',
    exampleEs: 'Carbón vegetal (4402) y asientos de madera (9401) incluidos; libros (Cap. 49) excluidos.'
  },
  {
    term: 'GeoJSON & WGS84',
    fullFr: 'Format de carte parcellaire GPS (EPSG:4326)',
    fullEn: 'Plot-Level GPS Boundary File Format',
    fullEs: 'Formato de mapa GPS por parcela (EPSG:4326)',
    defFr:
      'Fichier texte léger contenant les sommets GPS [longitude, latitude] à 6 décimales (2D uniquement, sans altitude Z). Point (<= 4 ha) ou Polygone fermé (> 4 ha).',
    defEn:
      'Lightweight file storing 2D [longitude, latitude] GPS corners to 6 decimals (no 3D Z altitude). Point (<=4 ha) or closed Polygon (>4 ha).',
    defEs:
      'Archivo ligero con vértices GPS 2D [longitud, latitud] a 6 decimales (sin altitud Z). Punto (<= 4 ha) o Polígono cerrado (> 4 ha).',
    exampleFr: 'Ne dépassez jamais 25 Mo ; pas de croisement en huit, pas de trou intérieur.',
    exampleEn: 'Must stay under 25 MB; no figure-eight crossings or interior doughnut holes.',
    exampleEs: 'Nunca supere 25 MB; sin cruces en ocho ni huecos interiores.'
  },
  {
    term: 'Bilan massique / Balance de masas / Mass Balance',
    fullFr: 'Mélange comptable de bois tracé et non tracé (INTERDIT)',
    fullEn: 'Mass-Balance Credit Mixing (BANNED)',
    fullEs: 'Mezcla contable de madera trazada y no trazada (PROHIBIDO)',
    defFr:
      'Méthode comptable permettant de mélanger sur le papier du bois géolocalisé et du bois non tracé. Strictement interdite par le RDUE.',
    defEn:
      'Accounting blend of GPS-verified and unverified logs on paper. Strictly prohibited under EUDR.',
    defEs:
      'Método contable que mezcla madera con y sin GPS manteniendo una proporción en papel. Estrictamente prohibido por el EUDR.',
    exampleFr: '20 % de grumes sans GPS dans un lot suffisent à disqualifier 100 % du conteneur.',
    exampleEn: 'Even 20% un-geolocated wood in a batch disqualifies 100% of the container.',
    exampleEs: 'Incluso un 20 % de trozas sin GPS descalifica el 100 % del contenedor.'
  },
  {
    term: 'APV / AVA / VPA / FLEGT',
    fullFr: 'Accord de partenariat volontaire / Licence FLEGT',
    fullEn: 'Voluntary Partnership Agreement / FLEGT License',
    fullEs: 'Acuerdo Voluntario de Asociación (AVA) / Licencia FLEGT',
    defFr:
      'Cameroun, Congo et RCA ont signé un APV, mais AUCUN pays du Bassin du Congo ne délivre encore de licence FLEGT (seuls Indonésie et Ghana).',
    defEn:
      'Cameroon, RoC, and CAR signed VPAs, yet NO Congo Basin country issues FLEGT licenses (only Indonesia and Ghana do).',
    defEs:
      'Camerún, Congo y RCA firmaron AVA, pero NINGÚN país de la Cuenca del Congo emite licencias FLEGT (solo Indonesia y Ghana).',
    exampleFr: 'Utilisez vos grilles APV comme preuves légales Art. 2(40), mais ne promettez jamais une licence FLEGT.',
    exampleEn: 'Use VPA legality grids as Art. 2(40) proof, never claim a FLEGT license exists.',
    exampleEs: 'Use sus comprobantes legales nacionales como prueba Art. 2(40), pero nunca prometa una licencia FLEGT.'
  },
  {
    term: 'CITES & ACNP / DENP',
    fullFr: 'Convention CITES et Avis de commerce non préjudiciable (ACNP)',
    fullEn: 'CITES Permits & Non-Detriment Finding (NDF)',
    fullEs: 'Permisos CITES y Dictamen de Extracción No Perjudicial (DENP / NDF)',
    defFr:
      'Régime distinct obligatoire pour les essences de l’Annexe II (Doussié/Afzelia, Padouk, Acajou/Khaya, Assamela) exigeant un permis d’exportation et un permis d’importation UE.',
    defEn:
      'Separate permit regime for Appendix II species (Afzelia, Padouk, Khaya, Pericopsis elata) requiring export + EU import permits.',
    defEs:
      'Régimen independiente obligatorio para especies del Apéndice II (Afzelia, Paduk, Khaya, Pericopsis elata) que exige permiso de exportación y permiso de importación de la UE.',
    exampleFr: 'Les permis d’importation CITES en Belgique ont pris jusqu’à 26–30 mois : ne chargez jamais sans permis.',
    exampleEn: 'EU import permits in Belgium have taken 26–30 months: never load containers before approval.',
    exampleEs: 'Los permisos de importación CITES en Bélgica han tardado 26–30 meses: nunca cargue sin permisos aprobados.'
  },
  {
    term: 'CLIP / FPIC / CLPI',
    fullFr: 'Consentement Libre, Informé et Préalable (Pilier G)',
    fullEn: 'Free, Prior and Informed Consent (Pillar G)',
    fullEs: 'Consentimiento Libre, Previo e Informado (Pilar G)',
    defFr:
      'Accord documenté et signé des communautés locales et peuples autochtones avant l’exploitation forestière.',
    defEn:
      'Documented signed consultation agreement with local and Indigenous communities prior to harvesting.',
    defEs:
      'Acuerdo documentado y firmado con comunidades locales y pueblos indígenas antes de la tala.',
    exampleFr: 'Un PV CLIP non signé fait échouer le pilier G sur un audit européen.',
    exampleEn: 'Unsigned community meeting minutes fail Pillar G during EU inspections.',
    exampleEs: 'Actas comunitarias sin firmar hacen fallar el Pilar G en una auditoría europea.'
  },
  {
    term: 'SCBFE & NGIF (PCG)',
    fullFr: 'Programme Banque mondiale Bassin du Congo & Garantie Crédit RCA',
    fullEn: 'World Bank SCBFE Program & CAR Credit Guarantee Window',
    fullEs: 'Programa Banco Mundial SCBFE y Garantía de Crédito RCA',
    defFr:
      'Financement de 394,83 M USD en Phase 1 : subventions à 50 % (CM/CG), Parcs de Services Bois et Garantie Crédit 60 %/70 % en RCA (NGIF).',
    defEn:
      'US$394.83M Phase 1 support: 50% matching grants (CM/CG), Wood Service Parks, and CAR 60%/70% Credit Guarantees (NGIF).',
    defEs:
      'Financiación de 394,83 M USD en Fase 1: subvenciones del 50 % (CM/CG), Parques de Servicios de Madera y Garantía de Crédito del 60 %/70 % en RCA (NGIF).',
    exampleFr: 'En RCA, une PME dirigée par une femme ou un jeune bénéficie de 70 % de couverture NGIF.',
    exampleEn: 'In CAR, women/youth-led SMEs qualify for 70% NGIF credit guarantee coverage.',
    exampleEs: 'En RCA, las PYMES lideradas por mujeres o jóvenes acceden al 70 % de cobertura NGIF.'
  }
];

interface GlossaryDrawerProps {
  open: boolean;
  initialQuery?: string;
  onClose: () => void;
}

export const GlossaryDrawer: React.FC<GlossaryDrawerProps> = ({ open, initialQuery, onClose }) => {
  const { tri } = useI18n();
  const [query, setQuery] = useState(initialQuery ?? '');

  useEffect(() => {
    if (open && initialQuery !== undefined) {
      setQuery(initialQuery);
    }
  }, [open, initialQuery]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GLOSSARY_TERMS;
    return GLOSSARY_TERMS.filter((t) =>
      [t.term, t.fullFr, t.fullEn, t.fullEs, t.defFr, t.defEn, t.defEs, t.exampleFr, t.exampleEn, t.exampleEs]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [query]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-[1px]">
      <div
        className="flex h-full w-full max-w-md flex-col bg-[#FBF9F5] shadow-2xl"
        role="dialog"
        aria-label={tri('Lexique RDUE', 'EUDR Glossary', 'Glosario EUDR')}
      >
        <div className="flex items-center justify-between border-b border-[#E2DFD7] bg-[#0C291E] px-5 py-4 text-white">
          <div className="flex items-center gap-2">
            <BookOpenCheck className="h-5 w-5 text-emerald-300" />
            <div>
              <h2 className="font-editorial text-base font-bold">
                {tri(
                  'Lexique RDUE en langage clair',
                  'Plain-Language EUDR Glossary',
                  'Glosario EUDR en lenguaje claro'
                )}
              </h2>
              <p className="text-[11px] text-emerald-200">
                {tri(
                  'Chaque sigle expliqué pour un dirigeant de scierie',
                  'Every regulatory acronym explained for mill managers',
                  'Cada sigla explicada para gerentes de aserraderos'
                )}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={tri('Fermer le lexique', 'Close glossary', 'Cerrar glosario')}
            className="rounded-lg p-1.5 text-emerald-100 hover:bg-emerald-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="border-b border-[#E2DFD7] bg-white px-4 py-3">
          <div className="relative">
            <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={tri(
                'Rechercher un sigle (ex. DDR, FOB, CITES, GeoJSON)...',
                'Search any acronym (e.g. DDS, FOB, CITES, GeoJSON)...',
                'Buscar una sigla (ej. DDR, FOB, CITES, GeoJSON)...'
              )}
              className="w-full rounded-xl border border-[#D8D3C8] bg-[#FBF9F5] py-2 pr-3 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {filtered.map((item) => (
            <div key={item.term} className="rounded-xl border border-[#E2DFD7] bg-white p-3.5 shadow-xs">
              <div className="flex items-baseline justify-between gap-2">
                <span className="rounded-md bg-[#0C291E] px-2 py-0.5 text-xs font-bold text-white">
                  {item.term}
                </span>
                <span className="text-[11px] font-semibold text-emerald-800">
                  {tri(item.fullFr, item.fullEn, item.fullEs)}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-700">
                {tri(item.defFr, item.defEn, item.defEs)}
              </p>
              <div className="mt-2 rounded-lg bg-emerald-50/70 px-2.5 py-1.5 text-[11px] text-emerald-950">
                <strong>{tri('En pratique :', 'In practice:', 'En la práctica:')}</strong>{' '}
                {tri(item.exampleFr, item.exampleEn, item.exampleEs)}
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="rounded-xl border border-dashed border-[#D8D3C8] p-6 text-center text-xs text-slate-500">
              {tri(
                'Aucun terme trouvé pour cette recherche.',
                'No glossary terms match your search.',
                'No se encontraron términos para esta búsqueda.'
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
