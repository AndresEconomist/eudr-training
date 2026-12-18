import type { AppState } from './appStateTypes';
import { eudrDrills } from '../rules/rulesLoader';

const STORAGE_KEY = 'eudr_sme_state_v1';
const DB_NAME = 'eudr_sme_blobs_v1';
const STORE_NAME = 'blobs';

export function createInitialAppState(): AppState {
  return {
    schemaVersion: '1.0.0',
    lessonsRead: {},
    preferences: {
      language: 'fr',
      lowBandwidthMode: true,
      activeView: 'dashboard'
    },
    shipmentProfile: {
      initialized: false,
      batchId: 'CEMAC-2026-001',
      companyName: 'Scierie du Bassin SARL',
      countryIso2: null,
      harvestAreaType: null,
      hsCode: null,
      speciesScientific: null,
      speciesCommon: null,
      incotermSetup: null,
      thirdCountryHub: null,
      transitCorridor: null,
      post2020Deforestation: null,
      post2020Degradation: null,
      ownerDemographics: { womenLed: false, youthLed: false }
    },
    module1: {
      completed: false,
      workedExampleViewed: false,
      verdict: null,
      caveatsTriggered: [],
      confidenceScore: null
    },
    module2: {
      completed: false,
      workedExampleViewed: false,
      cardsCompleted: [],
      highConfidenceErrors: [],
      legacyReadinessScore: 0
    },
    module3: {
      completed: false,
      stepCompleted: 0,
      businessModel: null,
      statutoryRole: null,
      obligations: {
        mustSubmitDDS: false,
        eligibleForSD: false,
        requiresTracesAccount: false,
        requiresEori: false,
        mustCollectDdsRef: false,
        retentionYears: 5
      },
      uiFlags: {
        showTracesWalkthrough: false,
        showThirdCountryWarning: false,
        showArt7DualOperatorNote: false
      }
    },
    module4: {
      completed: false,
      stepCompleted: 0,
      mythsCalibrated: false,
      plotCount: 0,
      totalAreaHa: 0,
      payloadBytes: 0,
      validationPassed: false,
      geoLocationConfidential: true,
      errorsResolved: [],
      activeGeoJsonBlobKey: null
    },
    module5: {
      completed: false,
      stepCompleted: 0,
      segregationProtocol: null,
      declarationInExcessUsed: false,
      contributingPlotIds: [],
      inputRoundwoodM3: 100,
      yieldFactor: 0.42,
      outputProcessedM3: 42,
      netWeightKg: 27300,
      volumetricCheckPassed: false,
      transitCorridorProofs: {
        corridor: null,
        cemacTransitPostLogged: false,
        sealIntegrityVerified: false,
        sealNumber: ''
      },
      batchEligibilityStatus: 'PENDING',
      simScore: 0
    },
    module6: {
      completed: false,
      stepCompleted: 0,
      flegtLicenseAvailable: false,
      citesPermitsReady: false,
      pillars: {
        a: 'missing',
        b: 'missing',
        c: 'missing',
        d: 'missing',
        e: 'missing',
        f: 'missing',
        g: 'missing',
        h: 'missing'
      },
      missingDocsExportLanguage: 'fr_en'
    },
    module7: {
      completed: false,
      stepCompleted: 0,
      highScrutinyMode: false,
      art10Triggers: [],
      art11MeasuresSelected: [],
      residualRiskStatus: 'pending',
      fiveYearArchiveReady: false,
      drillConfidence: null,
      drillPassed: false
    },
    module8: {
      completed: false,
      stepCompleted: 0,
      coverSheetComplete: false,
      geoLocationConfidentialRequested: true,
      geoJsonSizeMb: 0,
      indexedFiles: [],
      fiveYearArchiveAcknowledged: false,
      packReadinessPct: 0
    },
    module9: {
      completed: false,
      stepCompleted: 0,
      filingStrategy: null,
      activityType: 'IMPORT',
      lifecycleStatus: 'NEW',
      customsLocked: false,
      hoursSinceAvailable: 0,
      fixItErrorsResolved: 0
    },
    module10: {
      completed: false,
      roleGateMode: 'FOB_PREVIEW_ONLY',
      stepCompleted: 0,
      stage2Completed: false,
      euLogin: {
        isPersonalEmail: false,
        email: '',
        twoFactorMethod: null,
        environment: 'ACCEPTANCE'
      },
      operatorProfile: {
        eoriNumber: '',
        operatorRole: 'OPERATOR',
        draftCount: 1
      },
      ddsRecord: {
        internalReferenceNumber: '',
        borderCrossCountry: 'BE',
        geoLocationConfidential: true,
        status: 'NEW',
        referenceNumber: null,
        verificationNumber: null,
        customsLocked: false,
        hoursSinceAvailable: 0,
        pdfArchivedFor5Years: false
      }
    },
    module11: {
      completed: false,
      stepCompleted: 0,
      brokenClausesFixed: [],
      negotiationScores: {
        cashFlowProtection: 70,
        dataPrivacyAndLiability: 70,
        buyerDealAcceptance: 70
      },
      selectedClauses: {
        dataPackLeadDays: 5,
        geoLocationConfidential: true,
        customsHoldLiability: 'fault_based_split',
        art11CoFundingRequested: true
      },
      matchedFinancingInstrument: {
        instrumentId: null,
        coveragePct: null,
        preconditionsMet: []
      }
    },
    module12: {
      completed: false,
      stepCompleted: 0,
      activeSchemes: [],
      certificateIds: {},
      selfDeclarationOnly: false,
      eudrAlignmentConfirmed: false,
      cocModel: null,
      prefilledPillars: [],
      hardLocksRemaining: ['plot_level_geojson', 'dds_submission'],
      matchedPublicSupport: [],
      readinessScorePct: 0,
      readinessStatus: 'RED'
    },
    tool7: {
      drillQueue: eudrDrills.map((d) => ({
        drillId: d.drillId,
        moduleId: d.moduleId,
        status: 'LOCKED',
        intervalDays: 1,
        nextDueAt: null,
        lastConfidence: null,
        highConfidenceErrorCount: 0,
        priorityWeight: 1.0
      })),
      retentionStats: {
        drillsCompleted: 0,
        blindSpotsCleared: 0,
        streakDays: 0,
        lastDrillDate: null
      }
    }
  };
}

export function loadAppState(): AppState {
  const initial = createInitialAppState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return initial;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      ...initial,
      ...parsed,
      preferences: { ...initial.preferences, ...parsed.preferences },
      shipmentProfile: { ...initial.shipmentProfile, ...parsed.shipmentProfile },
      module1: { ...initial.module1, ...parsed.module1 },
      module2: { ...initial.module2, ...parsed.module2 },
      module3: { ...initial.module3, ...parsed.module3 },
      module4: { ...initial.module4, ...parsed.module4 },
      module5: { ...initial.module5, ...parsed.module5 },
      module6: { ...initial.module6, ...parsed.module6 },
      module7: { ...initial.module7, ...parsed.module7 },
      module8: { ...initial.module8, ...parsed.module8 },
      module9: { ...initial.module9, ...parsed.module9 },
      module10: { ...initial.module10, ...parsed.module10 },
      module11: { ...initial.module11, ...parsed.module11 },
      module12: { ...initial.module12, ...parsed.module12 },
      tool7: { ...initial.tool7, ...parsed.tool7 },
      lessonsRead: { ...initial.lessonsRead, ...(parsed.lessonsRead ?? {}) }
    };
  } catch {
    return initial;
  }
}

export function saveAppState(state: AppState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors on state save
  }
}

export function clearAppState(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}

function openBlobDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveBlob(key: string, data: string): Promise<void> {
  try {
    const db = await openBlobDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(data, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Fallback silently in environments without IndexedDB (e.g. jsdom)
  }
}

export async function loadBlob(key: string): Promise<string | null> {
  try {
    const db = await openBlobDb();
    return await new Promise<string | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => resolve((req.result as string | undefined) ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}
