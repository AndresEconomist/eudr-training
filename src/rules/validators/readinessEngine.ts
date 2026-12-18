import type { AppState } from '../../state/appStateTypes';
import { findSpeciesRule, getCountryRule } from '../rulesLoader';

export interface ReadinessBreakdown {
  scorePct: number;
  status: 'RED' | 'AMBER' | 'AMBER_BLOCKED_BY_GEOJSON' | 'GREEN';
  hardLocks: string[];
  pillarScores: {
    eligibilityAndRole: number; // max 15
    geolocation: number; // max 30 (HARD BLOCKER)
    segregationAndTransit: number; // max 20
    legalityAndMitigation: number; // max 20
    dataPackAndDds: number; // max 15
  };
}

export function computeCapstoneReadiness(state: AppState): ReadinessBreakdown {
  const hardLocks: string[] = [];

  // 1. Eligibility & Role (15%)
  let eligibilityAndRole = 0;
  if (state.module1.verdict === 'CONDITIONAL_YES') eligibilityAndRole += 8;
  if (state.module3.completed) eligibilityAndRole += 7;
  if (
    state.shipmentProfile.post2020Deforestation === true ||
    state.shipmentProfile.post2020Degradation === true
  ) {
    eligibilityAndRole = 0;
    hardLocks.push('post_2020_deforestation_or_degradation');
  }

  // 2. Plot-level GeoJSON (30%) — HARD LOCK: certification NEVER bypasses this
  let geolocation = 0;
  if (state.module4.validationPassed && state.module4.plotCount > 0) {
    geolocation = 30;
  } else {
    hardLocks.push('plot_level_geojson');
  }

  // 3. Mill Segregation & Transit (20%)
  let segregationAndTransit = 0;
  if (state.module5.batchEligibilityStatus === 'EU_ELIGIBLE') {
    segregationAndTransit = 20;
  } else if (state.module12.activeSchemes.length > 0 && state.module12.cocModel === 'physical_segregation') {
    segregationAndTransit = 12; // Assisted by CoC audit, transit seals still manual
    if (state.shipmentProfile.countryIso2 === 'CF' && !state.module5.transitCorridorProofs.sealIntegrityVerified) {
      hardLocks.push('car_douala_transit_seals');
    }
  } else if (state.module5.batchEligibilityStatus === 'DISQUALIFIED') {
    hardLocks.push('mass_balance_or_mixing_disqualification');
  }

  // 4. Legality & Mitigation (20%)
  const pillarValues = Object.values(state.module6.pillars);
  const completeCount = pillarValues.filter((v) => v === 'complete').length;
  const prefilledCount = state.module12.prefilledPillars.length;
  const effectiveLegality = Math.min(8, Math.max(completeCount, prefilledCount));
  let legalityAndMitigation = Math.round((effectiveLegality / 8) * 12);

  const country = getCountryRule(state.shipmentProfile.countryIso2);
  if (state.module7.residualRiskStatus === 'negligible' || (country?.riskTier === 'LOW_RISK' && state.module7.completed)) {
    legalityAndMitigation += 8;
  }

  const species = findSpeciesRule(state.shipmentProfile.speciesScientific || state.shipmentProfile.speciesCommon);
  if (species?.requiresExportAndEuImportPermit && !state.module6.citesPermitsReady) {
    hardLocks.push('cites_permits_missing');
  }

  // 5. Data Pack / DDS Readiness (15%)
  let dataPackAndDds = 0;
  if (state.module8.coverSheetComplete) dataPackAndDds += 8;
  if (state.module3.obligations.requiresTracesAccount) {
    if (state.module10.ddsRecord.status === 'AVAILABLE') dataPackAndDds += 7;
  } else if (state.module9.completed) {
    dataPackAndDds += 7;
  }

  const scorePct = Math.min(
    100,
    eligibilityAndRole + geolocation + segregationAndTransit + legalityAndMitigation + dataPackAndDds
  );

  let status: ReadinessBreakdown['status'] = 'RED';
  if (hardLocks.includes('plot_level_geojson')) {
    status = scorePct >= 50 ? 'AMBER_BLOCKED_BY_GEOJSON' : 'RED';
  } else if (hardLocks.length > 0) {
    status = scorePct >= 50 ? 'AMBER' : 'RED';
  } else if (scorePct >= 85) {
    status = 'GREEN';
  } else if (scorePct >= 50) {
    status = 'AMBER';
  }

  return {
    scorePct,
    status,
    hardLocks,
    pillarScores: {
      eligibilityAndRole,
      geolocation,
      segregationAndTransit,
      legalityAndMitigation,
      dataPackAndDds
    }
  };
}
