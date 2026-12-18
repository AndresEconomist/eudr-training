export type CountryIso2 = 'CM' | 'CF' | 'CG' | 'GA' | 'CD' | 'GQ';
export type RiskTier = 'LOW_RISK' | 'STANDARD_RISK' | 'HIGH_RISK';
export type PillarId = 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h';
export type BusinessModelId =
  | 'non_eu_exporter_fob_cif'
  | 'non_eu_exporter_ddp'
  | 'sawmill_domestic'
  | 'eu_importer_sme'
  | 'third_country_reexporter'
  | 'eu_downstream_sme';

export type StatutoryRole =
  | 'NO_DIRECT_EUDR_DUTY'
  | 'UPSTREAM_OPERATOR'
  | 'MSPO'
  | 'DOWNSTREAM_OPERATOR'
  | 'TRADER';

export interface HsProductRule {
  hs: string;
  description: string;
  descriptionFr?: string;
  descriptionEs?: string;
  eutrCovered: boolean;
  addedByEudr?: boolean;
  notes?: string;
}

export interface CitesSpeciesRule {
  scientificName: string;
  commonNames: string[];
  citesAppendix: 'I' | 'II' | 'III' | 'NONE';
  status: 'LISTED' | 'WATCH_LIST';
  requiresExportAndEuImportPermit: boolean;
  requiresAcnp: boolean;
  densityKgPerM3?: number;
  note?: string;
}

export interface CountryRule {
  name: string;
  nameFr: string;
  nameEs?: string;
  iso2: CountryIso2;
  riskTier: RiskTier;
  traceabilitySystem: string;
  traceabilityStatus: string;
  requiresPaperToDigitalBridge: boolean;
  vpaSigned: boolean;
  vpaTerminatedDate?: string;
  issuesFlegtLicenses: boolean;
  roundLogExportBanActive: boolean;
  scbfePhase1Participant: boolean;
  scbfePhasePlanned?: string;
  highScrutinyInPractice?: boolean;
  typicalTransitCorridor?: string;
  scbfeSupportInstruments?: string[];
  pillarEvidenceExamples: Record<PillarId, string>;
  pillarEvidenceExamplesFr?: Record<PillarId, string>;
  pillarEvidenceExamplesEs?: Record<PillarId, string>;
}

export interface ScbfeInstrument {
  id: string;
  countryIso2: CountryIso2;
  type: 'CREDIT_GUARANTEE' | 'MATCHING_GRANT' | 'WOOD_SERVICE_PARK' | 'WOOD_EXCHANGE_CENTER';
  name: string;
  nameFr: string;
  nameEs?: string;
  envelopeUsdMillions: number;
  pcmMobilizedUsdMillions?: number;
  totalCarGuaranteeUsdMillions?: number;
  coverageStandardPct?: number;
  coverageWomenYouthPct?: number;
  riskFeeRangePct?: string;
  commitmentFeePct?: number;
  stopLossCapPct?: number;
  matchingRatioPct?: number;
  preconditions?: string[];
  preconditionsFr?: string[];
  preconditionsEs?: string[];
  services?: string[];
  servicesFr?: string[];
  servicesEs?: string[];
}

export interface CertificationSchemeRule {
  id: 'FSC' | 'PEFC_PAFC' | 'OLB' | 'TLV' | 'PBN';
  name: string;
  greenLane: boolean;
  replacesGeojson: boolean;
  requiresThirdPartyAudit: boolean;
  prefillPillars: PillarId[];
  prefillCoc: boolean;
}

export interface DrillDefinition {
  drillId: string;
  moduleId: number;
  topicFr?: string;
  topicEn?: string;
  topicEs?: string;
  sourceRef: string;
  promptEn: string;
  promptFr: string;
  promptEs?: string;
  options: Array<{
    id: string;
    labelEn: string;
    labelFr: string;
    labelEs?: string;
    isCorrect: boolean;
  }>;
  feedbackCorrectEn: string;
  feedbackCorrectFr: string;
  feedbackCorrectEs?: string;
  feedbackTrapEn: string;
  feedbackTrapFr: string;
  feedbackTrapEs?: string;
}
