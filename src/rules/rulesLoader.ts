import rulesJson from '../../data/eudr_rules_2026.json';
import drillsJson from '../../data/eudr_drills_2026.json';
import type {
  BusinessModelId,
  CertificationSchemeRule,
  CitesSpeciesRule,
  CountryIso2,
  CountryRule,
  DrillDefinition,
  HsProductRule,
  RiskTier,
  StatutoryRole
} from './rulesTypes';

export const eudrRules = rulesJson;
export const eudrDrills = drillsJson.drills as DrillDefinition[];

export function getCountryRule(iso2: CountryIso2 | null): CountryRule | null {
  if (!iso2) return null;
  const countries = eudrRules.countryBenchmarking.countries as Record<string, CountryRule>;
  return countries[iso2] ?? null;
}

export function getAllCountries(): CountryRule[] {
  return Object.values(eudrRules.countryBenchmarking.countries) as CountryRule[];
}

export function getRiskTierConfig(tier: RiskTier) {
  return eudrRules.countryBenchmarking.tiers[tier];
}

export function getIncludedHsProducts(): HsProductRule[] {
  return eudrRules.productScope.includedHsPrefixes as HsProductRule[];
}

export function getExcludedCategories() {
  return eudrRules.productScope.excludedCategories;
}

export function checkProductScope(hsOrCode: string): {
  covered: boolean;
  eutrCovered: boolean;
  applicableDeadline: string;
  reason?: string;
  reasonFr?: string;
  reasonEs?: string;
} {
  const excluded = eudrRules.productScope.excludedCategories.find((e) => e.code === hsOrCode);
  if (excluded) {
    return {
      covered: false,
      eutrCovered: false,
      applicableDeadline: eudrRules.deadlines.applicationDateLargeMediumAndEutrTimber,
      reason: excluded.reason,
      reasonFr: excluded.reasonFr,
      reasonEs: (excluded as { reasonEs?: string }).reasonEs
    };
  }
  const included = (eudrRules.productScope.includedHsPrefixes as HsProductRule[]).find(
    (p) => p.hs === hsOrCode
  );
  if (!included) {
    return {
      covered: false,
      eutrCovered: false,
      applicableDeadline: eudrRules.deadlines.applicationDateLargeMediumAndEutrTimber
    };
  }
  const deadline = included.eutrCovered
    ? eudrRules.deadlines.applicationDateLargeMediumAndEutrTimber
    : eudrRules.deadlines.applicationDateMicroSmallNonEutr;

  return {
    covered: true,
    eutrCovered: included.eutrCovered,
    applicableDeadline: deadline
  };
}

export function getAllSpecies(): CitesSpeciesRule[] {
  return eudrRules.citesSpecies as CitesSpeciesRule[];
}

export function findSpeciesRule(query: string | null): CitesSpeciesRule | null {
  if (!query) return null;
  const q = query.trim().toLowerCase();
  return (
    (eudrRules.citesSpecies as CitesSpeciesRule[]).find(
      (s) =>
        s.scientificName.toLowerCase() === q ||
        s.commonNames.some((c) => c.toLowerCase() === q)
    ) ?? null
  );
}

export function getLegalityPillars() {
  return eudrRules.legalityPillarsArticle2_40;
}

export function getBusinessModelRule(model: BusinessModelId) {
  return eudrRules.supplyChainRoles.businessModels[model] as {
    statutoryRole: StatutoryRole;
    mustSubmitDDS: boolean;
    eligibleForSD: boolean;
    requiresTracesAccount: boolean;
    requiresEori: boolean;
    mustCollectDdsRef: boolean;
    retentionYears: number;
    art7DualOperatorNote?: boolean;
    thirdCountryWarning?: boolean;
  };
}

export function getScbfeInstrumentsForCountry(iso2: CountryIso2 | null) {
  if (!iso2) return [];
  return eudrRules.scbfeFinancingAndSupport.instruments.filter((i) => i.countryIso2 === iso2);
}

export function getCertificationSchemes(): CertificationSchemeRule[] {
  return eudrRules.certificationSchemes as CertificationSchemeRule[];
}

export function interpolateRuleTokens(text: string): string {
  return text
    .replace(/\{\{cutoff\}\}/g, eudrRules.deadlines.deforestationAndDegradationCutoff)
    .replace(/\{\{deadline_eutr\}\}/g, eudrRules.deadlines.applicationDateLargeMediumAndEutrTimber)
    .replace(/\{\{deadline_non_eutr\}\}/g, eudrRules.deadlines.applicationDateMicroSmallNonEutr)
    .replace(/\{\{transitional_end\}\}/g, eudrRules.deadlines.eutrTransitionalStockEndDate)
    .replace(/\{\{transitional_ref\}\}/g, eudrRules.deadlines.conventionalTransitionalDdsRefNumber)
    .replace(/\{\{cemac_ban\}\}/g, eudrRules.deadlines.cemacRoundLogExportBanDate);
}
