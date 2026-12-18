import { eudrRules, findSpeciesRule } from '../rulesLoader';
import type { CountryIso2 } from '../rulesTypes';

export interface CocEvaluationInput {
  countryIso2: CountryIso2 | null;
  speciesQuery: string | null;
  inputRoundwoodM3: number;
  outputProcessedM3: number;
  mixedUnknownPercent: number;
  thirdCountryHub: 'CN' | 'IN' | 'VN' | null;
  cemacTransitLogged: boolean;
  sealIntegrityVerified: boolean;
}

export interface CocEvaluationResult {
  eligible: boolean;
  yieldRatio: number;
  yieldStatus: 'NORMAL' | 'LOW_YIELD_WARNING' | 'LAUNDERING_ALERT';
  estimatedNetWeightKg: number;
  effectiveOriginCountry: CountryIso2 | null;
  requiresTransitCorridorProof: boolean;
  failureReasonsEn: string[];
  failureReasonsFr: string[];
  failureReasonsEs: string[];
}

export function evaluateChainOfCustody(input: CocEvaluationInput): CocEvaluationResult {
  const rules = eudrRules.chainOfCustodyRules;
  const species = findSpeciesRule(input.speciesQuery);
  const density = species?.densityKgPerM3 ?? 650;

  const yieldRatio =
    input.inputRoundwoodM3 > 0
      ? Number((input.outputProcessedM3 / input.inputRoundwoodM3).toFixed(3))
      : 0;

  let yieldStatus: CocEvaluationResult['yieldStatus'] = 'NORMAL';
  if (yieldRatio > rules.sawnwoodYieldBand.max) {
    yieldStatus = 'LAUNDERING_ALERT';
  } else if (yieldRatio < rules.sawnwoodYieldBand.min && input.outputProcessedM3 > 0) {
    yieldStatus = 'LOW_YIELD_WARNING';
  }

  const estimatedNetWeightKg = Math.round(input.outputProcessedM3 * density);
  const requiresTransitCorridorProof = input.countryIso2 === 'CF';
  const failureReasonsEn: string[] = [];
  const failureReasonsFr: string[] = [];
  const failureReasonsEs: string[] = [];

  if (input.mixedUnknownPercent > 0) {
    failureReasonsEn.push(
      `Mass balance is prohibited under EUDR: mixing ${input.mixedUnknownPercent}% un-geolocated wood disqualifies the entire batch (0% EU-eligible).`
    );
    failureReasonsFr.push(
      `Le bilan massique est interdit par le RDUE : mélanger ${input.mixedUnknownPercent} % de bois sans GPS disqualifie tout le lot (0 % éligible UE).`
    );
    failureReasonsEs.push(
      `El balance de masas está prohibido por el EUDR: mezclar ${input.mixedUnknownPercent} % de madera sin GPS descalifica todo el lote (0 % apto para la UE).`
    );
  }

  if (yieldStatus === 'LAUNDERING_ALERT') {
    failureReasonsEn.push(
      `Declared yield (${(yieldRatio * 100).toFixed(1)}%) exceeds the realistic tropical hardwood sawnwood band (${(rules.sawnwoodYieldBand.min * 100).toFixed(0)}–${(rules.sawnwoodYieldBand.max * 100).toFixed(0)}%), triggering a timber-laundering audit alert.`
    );
    failureReasonsFr.push(
      `Le rendement déclaré (${(yieldRatio * 100).toFixed(1)} %) dépasse la plage réaliste (${(rules.sawnwoodYieldBand.min * 100).toFixed(0)}–${(rules.sawnwoodYieldBand.max * 100).toFixed(0)} %), déclenchant une alerte d'audit pour blanchiment de bois.`
    );
    failureReasonsEs.push(
      `El rendimiento declarado (${(yieldRatio * 100).toFixed(1)} %) supera el rango realista (${(rules.sawnwoodYieldBand.min * 100).toFixed(0)}–${(rules.sawnwoodYieldBand.max * 100).toFixed(0)} %), activando una alerta de auditoría por blanqueo de madera.`
    );
  }

  if (requiresTransitCorridorProof && (!input.cemacTransitLogged || !input.sealIntegrityVerified)) {
    failureReasonsEn.push(
      'CAR -> Cameroon -> Douala transit requires logged CEMAC transit checkpoints (Cameroon Order 00135) and intact container seal records under Art. 13(1).'
    );
    failureReasonsFr.push(
      'Le transit RCA -> Cameroun -> Douala exige l’enregistrement des postes CEMAC (Arrêté 00135) et l’intégrité des scellés selon l’art. 13(1).'
    );
    failureReasonsEs.push(
      'El tránsito RCA -> Camerún -> Duala exige registrar los puestos CEMAC (Orden 00135) y mantener la integridad de los precintos según el art. 13(1).'
    );
  }

  return {
    eligible: failureReasonsEn.length === 0 && input.outputProcessedM3 > 0,
    yieldRatio,
    yieldStatus,
    estimatedNetWeightKg,
    effectiveOriginCountry: input.countryIso2, // Always harvest origin, never thirdCountryHub
    requiresTransitCorridorProof,
    failureReasonsEn,
    failureReasonsFr,
    failureReasonsEs
  };
}
