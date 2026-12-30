import type {
  BusinessModelId,
  CountryIso2,
  PillarId,
  StatutoryRole
} from '../rules/rulesTypes';

export type ConfidenceLevel = 'GUESSING' | 'SOMEWHAT' | 'CERTAIN';
export type HarvestAreaType =
  | 'concession_ufa_cfad'
  | 'vente_de_coupe'
  | 'community_forest'
  | 'plantation'
  | 'farmland';

export type IncotermSetup =
  | 'fob_cif_eu'
  | 'ddp_eu'
  | 'third_country_hub'
  | 'local_supplier'
  | 'eu_importer_sme'
  | 'eu_downstream_sme';

export type ActiveView =
  | 'dashboard'
  | 'author'
  | 'team'
  | 'drills'
  | 'module_1'
  | 'module_2'
  | 'module_3'
  | 'module_4'
  | 'module_5'
  | 'module_6'
  | 'module_7'
  | 'module_8'
  | 'module_9'
  | 'module_10'
  | 'module_11'
  | 'module_12';

export interface DrillQueueItem {
  drillId: string;
  moduleId: number;
  status: 'LOCKED' | 'DUE' | 'SCHEDULED' | 'MASTERED';
  intervalDays: 1 | 3 | 14 | 30;
  nextDueAt: string | null;
  lastConfidence: ConfidenceLevel | null;
  highConfidenceErrorCount: number;
  priorityWeight: number;
}

export interface IndexedDataPackFile {
  id: string;
  folder: string;
  originalName: string;
  sanitizedName: string;
  sizeBytes: number;
  blobKey?: string;
}

export interface AppState {
  schemaVersion: string;
  lessonsRead: Record<number, boolean>;
  preferences: {
    language: 'fr' | 'en' | 'es';
    lowBandwidthMode: boolean;
    activeView: ActiveView;
  };
  shipmentProfile: {
    initialized: boolean;
    batchId: string;
    companyName: string;
    countryIso2: CountryIso2 | null;
    harvestAreaType: HarvestAreaType | null;
    hsCode: string | null;
    speciesScientific: string | null;
    speciesCommon: string | null;
    incotermSetup: IncotermSetup | null;
    thirdCountryHub: 'CN' | 'IN' | 'VN' | null;
    transitCorridor: string | null;
    post2020Deforestation: boolean | null;
    post2020Degradation: boolean | null;
    ownerDemographics: { womenLed: boolean; youthLed: boolean };
  };
  module1: {
    completed: boolean;
    workedExampleViewed: boolean;
    verdict: 'OUT_OF_SCOPE' | 'NO_INELIGIBLE' | 'CONDITIONAL_YES' | null;
    caveatsTriggered: string[];
    confidenceScore: ConfidenceLevel | null;
  };
  module2: {
    completed: boolean;
    workedExampleViewed: boolean;
    cardsCompleted: string[];
    highConfidenceErrors: Array<{ cardId: string; misconceptionTag: string; timestamp: string }>;
    legacyReadinessScore: number;
  };
  module3: {
    completed: boolean;
    stepCompleted: number;
    businessModel: BusinessModelId | null;
    statutoryRole: StatutoryRole | null;
    obligations: {
      mustSubmitDDS: boolean;
      eligibleForSD: boolean;
      requiresTracesAccount: boolean;
      requiresEori: boolean;
      mustCollectDdsRef: boolean;
      retentionYears: number;
    };
    uiFlags: {
      showTracesWalkthrough: boolean;
      showThirdCountryWarning: boolean;
      showArt7DualOperatorNote: boolean;
    };
  };
  module4: {
    completed: boolean;
    stepCompleted: number;
    mythsCalibrated: boolean;
    plotCount: number;
    totalAreaHa: number;
    payloadBytes: number;
    validationPassed: boolean;
    geoLocationConfidential: boolean;
    errorsResolved: string[];
    activeGeoJsonBlobKey: string | null;
  };
  module5: {
    completed: boolean;
    stepCompleted: number;
    segregationProtocol: 'PHYSICAL_YARD_SEGREGATION' | 'UNSEGREGATED' | null;
    declarationInExcessUsed: boolean;
    contributingPlotIds: string[];
    inputRoundwoodM3: number;
    yieldFactor: number;
    outputProcessedM3: number;
    netWeightKg: number;
    volumetricCheckPassed: boolean;
    transitCorridorProofs: {
      corridor: string | null;
      cemacTransitPostLogged: boolean;
      sealIntegrityVerified: boolean;
      sealNumber: string;
    };
    batchEligibilityStatus: 'EU_ELIGIBLE' | 'DISQUALIFIED' | 'PENDING';
    simScore: number;
  };
  module6: {
    completed: boolean;
    stepCompleted: number;
    flegtLicenseAvailable: false;
    citesPermitsReady: boolean;
    pillars: Record<PillarId, 'complete' | 'partial' | 'missing'>;
    missingDocsExportLanguage: 'fr_en' | 'fr' | 'en';
  };
  module7: {
    completed: boolean;
    stepCompleted: number;
    highScrutinyMode: boolean;
    art10Triggers: string[];
    art11MeasuresSelected: string[];
    residualRiskStatus: 'negligible' | 'non_negligible' | 'pending';
    fiveYearArchiveReady: boolean;
    drillConfidence: ConfidenceLevel | null;
    drillPassed: boolean;
  };
  module8: {
    completed: boolean;
    stepCompleted: number;
    coverSheetComplete: boolean;
    geoLocationConfidentialRequested: boolean;
    geoJsonSizeMb: number;
    indexedFiles: IndexedDataPackFile[];
    fiveYearArchiveAcknowledged: boolean;
    packReadinessPct: number;
  };
  module9: {
    completed: boolean;
    stepCompleted: number;
    filingStrategy: 'SINGLE' | 'MULTI_BATCH_ANNUAL' | 'GROUPED_HEAD' | null;
    activityType: 'IMPORT' | 'EXPORT' | 'DOMESTIC';
    lifecycleStatus:
      | 'NEW'
      | 'DRAFT'
      | 'SUBMITTED'
      | 'AVAILABLE'
      | 'GROUPED'
      | 'WITHDRAWN'
      | 'ARCHIVED';
    customsLocked: boolean;
    hoursSinceAvailable: number;
    fixItErrorsResolved: number;
  };
  module10: {
    completed: boolean;
    roleGateMode: 'FULL_EXECUTION' | 'FOB_PREVIEW_ONLY';
    stepCompleted: number;
    stage2Completed: boolean;
    euLogin: {
      isPersonalEmail: boolean;
      email: string;
      twoFactorMethod: 'EU_LOGIN_APP' | 'SMS' | null;
      environment: 'ACCEPTANCE';
    };
    operatorProfile: {
      eoriNumber: string;
      operatorRole: 'OPERATOR';
      draftCount: number;
    };
    ddsRecord: {
      internalReferenceNumber: string;
      borderCrossCountry: string;
      geoLocationConfidential: boolean;
      status:
        | 'NEW'
        | 'DRAFT'
        | 'SUBMITTED'
        | 'AVAILABLE'
        | 'GROUPED'
        | 'WITHDRAWN'
        | 'ARCHIVED';
      referenceNumber: string | null;
      verificationNumber: string | null;
      customsLocked: boolean;
      hoursSinceAvailable: number;
      pdfArchivedFor5Years: boolean;
    };
  };
  module11: {
    completed: boolean;
    stepCompleted: number;
    brokenClausesFixed: string[];
    negotiationScores: {
      cashFlowProtection: number;
      dataPrivacyAndLiability: number;
      buyerDealAcceptance: number;
    };
    selectedClauses: {
      dataPackLeadDays: number;
      geoLocationConfidential: boolean;
      customsHoldLiability: 'supplier_strict' | 'fault_based_split' | 'buyer_all';
      art11CoFundingRequested: boolean;
    };
    matchedFinancingInstrument: {
      instrumentId: string | null;
      coveragePct: number | null;
      preconditionsMet: string[];
    };
  };
  module12: {
    completed: boolean;
    stepCompleted: number;
    activeSchemes: Array<'FSC' | 'PEFC_PAFC' | 'OLB' | 'TLV' | 'PBN'>;
    certificateIds: Record<string, string>;
    selfDeclarationOnly: boolean;
    eudrAlignmentConfirmed: boolean;
    cocModel: 'physical_segregation' | 'percentage_mix' | 'mass_balance' | null;
    prefilledPillars: string[];
    hardLocksRemaining: string[];
    matchedPublicSupport: string[];
    readinessScorePct: number;
    readinessStatus: 'RED' | 'AMBER' | 'AMBER_BLOCKED_BY_GEOJSON' | 'GREEN';
  };
  tool7: {
    drillQueue: DrillQueueItem[];
    retentionStats: {
      drillsCompleted: number;
      blindSpotsCleared: number;
      streakDays: number;
      lastDrillDate: string | null;
    };
  };
}
