import { describe, it, expect, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import {
  checkProductScope,
  eudrDrills,
  eudrRules,
  findSpeciesRule,
  getAllCountries,
  getScbfeInstrumentsForCountry,
  interpolateRuleTokens
} from '../src/rules/rulesLoader';
import { ALL_MODULE_LESSONS, getLocalizedLesson } from '../src/content/lessons';
import { generateModuleTechnicalNotePdf } from '../src/exports/exportHelpers';
import { validateGeoJson } from '../src/rules/validators/geojsonValidator';
import { evaluateChainOfCustody } from '../src/rules/validators/cocEngine';
import { computeCapstoneReadiness } from '../src/rules/validators/readinessEngine';
import { evaluateDrillAttempt } from '../src/rules/validators/drillScheduler';
import { createInitialAppState } from '../src/state/storage';
import {
  BROKEN_EXAMPLE_GEOJSON,
  snapDocTo6Decimals,
  stripHolesFromDoc,
  untangleBrokenPolygonDoc
} from '../src/modules/module4/Module4View';
import { App } from '../src/App';

describe('EUDR Declarative Ruleset Integrity', () => {
  it('verifies HS 4402 charcoal and CN 9401 chairs are covered, Ch. 49 and RECYCLED excluded', () => {
    expect(checkProductScope('4402').covered).toBe(true);
    expect(checkProductScope('9401').covered).toBe(true);
    expect(checkProductScope('49').covered).toBe(false);
    expect(checkProductScope('RECYCLED').covered).toBe(false);
  });

  it('verifies EUTR-covered wood (HS 4407) has NO SME grace period beyond 2026-12-30', () => {
    const res = checkProductScope('4407');
    expect(res.covered).toBe(true);
    expect(res.eutrCovered).toBe(true);
    expect(res.applicableDeadline).toBe('2026-12-30');
    expect(eudrRules.deadlines.eutrWoodHasSmeGracePeriodBeyond2026).toBe(false);
  });

  it('verifies all 6 Congo Basin countries have issuesFlegtLicenses === false and accurate risk tiers', () => {
    const countries = getAllCountries();
    expect(countries).toHaveLength(6);
    for (const c of countries) {
      expect(c.issuesFlegtLicenses).toBe(false);
    }
    expect(countries.filter((c) => c.riskTier === 'LOW_RISK').map((c) => c.iso2).sort()).toEqual([
      'CF',
      'CG',
      'GA'
    ]);
    expect(countries.filter((c) => c.riskTier === 'STANDARD_RISK').map((c) => c.iso2).sort()).toEqual([
      'CD',
      'CM',
      'GQ'
    ]);
  });

  it('flags CITES Appendix II species (Afzelia, Pterocarpus, Khaya, Pericopsis elata)', () => {
    for (const name of ['Afzelia bipindensis', 'Pterocarpus soyauxii', 'Khaya spp.', 'Pericopsis elata']) {
      const sp = findSpeciesRule(name);
      expect(sp?.citesAppendix).toBe('II');
      expect(sp?.requiresExportAndEuImportPermit).toBe(true);
      expect(sp?.requiresAcnp).toBe(true);
    }
  });

  it('verifies World Bank SCBFE CAR NGIF PCG parameters without fabricated rate cuts', () => {
    const car = getScbfeInstrumentsForCountry('CF');
    expect(car[0].coverageStandardPct).toBe(60);
    expect(car[0].coverageWomenYouthPct).toBe(70);
    expect(car[0].commitmentFeePct).toBe(0);
  });
});

describe('Client-Side GeoJSON Validator (@turf/turf)', () => {
  it('passes a valid >4 ha 6-decimal closed polygon', () => {
    const valid = {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          properties: { ProductionPlace: 'UFA_01', ProducerCountry: 'CM', Area: 12.5 },
          geometry: {
            type: 'Polygon',
            coordinates: [
              [
                [14.123456, 3.456789],
                [14.128456, 3.456789],
                [14.128456, 3.452789],
                [14.123456, 3.452789],
                [14.123456, 3.456789]
              ]
            ]
          }
        }
      ]
    };
    const res = validateGeoJson(valid);
    expect(res.valid).toBe(true);
    expect(res.issues).toHaveLength(0);
  });

  it('detects figure-eight self-intersection, interior hole, <6 decimals, and string Area', () => {
    const broken = {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          properties: { ProductionPlace: 'Broken', ProducerCountry: 'CF', Area: '3' },
          geometry: {
            type: 'Polygon',
            coordinates: [
              [
                [18.1234, 4.1234],
                [18.133456, 4.133456],
                [18.133456, 4.123456],
                [18.1234, 4.133456],
                [18.1234, 4.1234]
              ],
              [
                [18.126111, 4.126111],
                [18.128111, 4.126111],
                [18.128111, 4.128111],
                [18.126111, 4.128111],
                [18.126111, 4.126111]
              ]
            ]
          }
        }
      ]
    };
    const res = validateGeoJson(broken);
    expect(res.valid).toBe(false);
    const cats = res.issues.map((i) => i.category);
    expect(cats).toContain('SELF_INTERSECTION');
    expect(cats).toContain('POLYGON_HOLES');
    expect(cats).toContain('PRECISION_LT_6');
    expect(cats).toContain('PROPERTY_TYPE_OR_CASE');
  });

  it('rejects LineString and Point >= 4 ha', () => {
    const bad = {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          properties: { ProducerCountry: 'GA', Area: 6.5 },
          geometry: { type: 'Point', coordinates: [10.123456, 0.123456] }
        },
        {
          type: 'Feature',
          properties: { ProducerCountry: 'GA' },
          geometry: {
            type: 'LineString',
            coordinates: [
              [10.123456, 0.123456],
              [10.124456, 0.124456]
            ]
          }
        }
      ]
    };
    const res = validateGeoJson(bad);
    expect(res.valid).toBe(false);
    expect(res.issues.some((i) => i.category === 'AREA_THRESHOLD_VIOLATION')).toBe(true);
    expect(res.issues.some((i) => i.category === 'DISALLOWED_GEOMETRY')).toBe(true);
  });
});

describe('Chain of Custody, Volumetric & Transit Engine', () => {
  it('disqualifies entire batch if 20% unverified wood is mixed', () => {
    const res = evaluateChainOfCustody({
      countryIso2: 'CM',
      speciesQuery: 'Sapelli',
      inputRoundwoodM3: 100,
      outputProcessedM3: 42,
      mixedUnknownPercent: 20,
      thirdCountryHub: null,
      cemacTransitLogged: true,
      sealIntegrityVerified: true
    });
    expect(res.eligible).toBe(false);
  });

  it('flags laundering alert when yield exceeds realistic hardwood band (65%)', () => {
    const res = evaluateChainOfCustody({
      countryIso2: 'CM',
      speciesQuery: 'Sapelli',
      inputRoundwoodM3: 100,
      outputProcessedM3: 65,
      mixedUnknownPercent: 0,
      thirdCountryHub: null,
      cemacTransitLogged: true,
      sealIntegrityVerified: true
    });
    expect(res.yieldStatus).toBe('LAUNDERING_ALERT');
    expect(res.eligible).toBe(false);
  });

  it('preserves Gabon harvest origin through China hub and enforces CAR Douala transit seals', () => {
    const ga = evaluateChainOfCustody({
      countryIso2: 'GA',
      speciesQuery: 'Okoumé',
      inputRoundwoodM3: 100,
      outputProcessedM3: 42,
      mixedUnknownPercent: 0,
      thirdCountryHub: 'CN',
      cemacTransitLogged: false,
      sealIntegrityVerified: false
    });
    expect(ga.effectiveOriginCountry).toBe('GA');
    expect(ga.eligible).toBe(true);

    const cfNoSeal = evaluateChainOfCustody({
      countryIso2: 'CF',
      speciesQuery: 'Sapelli',
      inputRoundwoodM3: 100,
      outputProcessedM3: 42,
      mixedUnknownPercent: 0,
      thirdCountryHub: null,
      cemacTransitLogged: false,
      sealIntegrityVerified: false
    });
    expect(cfNoSeal.requiresTransitCorridorProof).toBe(true);
    expect(cfNoSeal.eligible).toBe(false);
  });
});

describe('Capstone Readiness & Certification Hard Lock', () => {
  it('never marks GeoJSON satisfied when FSC/OLB is active without Module 4 validation', () => {
    const state = createInitialAppState();
    state.module1.verdict = 'CONDITIONAL_YES';
    state.module3.completed = true;
    state.module12.activeSchemes = ['FSC', 'OLB'];
    state.module12.cocModel = 'physical_segregation';
    state.module4.validationPassed = false;
    const res = computeCapstoneReadiness(state);
    expect(res.hardLocks).toContain('plot_level_geojson');
    expect(res.pillarScores.geolocation).toBe(0);
    expect(res.status).not.toBe('GREEN');
  });
});

describe('Tool 7 Spaced-Retrieval Scheduler', () => {
  it('advances Day 1 -> 3 -> 14 -> 30 -> MASTERED on Correct + Certain, and flags Blind Spots', () => {
    expect(eudrDrills).toHaveLength(12);
    const state = createInitialAppState();
    let item = state.tool7.drillQueue[0];

    // High-confidence error triggers blind spot
    const errRes = evaluateDrillAttempt(item, false, 'CERTAIN', 1000);
    expect(errRes.isBlindSpot).toBe(true);
    expect(errRes.updatedItem.priorityWeight).toBe(2.0);
    expect(errRes.updatedItem.intervalDays).toBe(1);

    // Advance through ladder with Certainty
    item = errRes.updatedItem;
    item = evaluateDrillAttempt(item, true, 'CERTAIN', 2000).updatedItem;
    expect(item.intervalDays).toBe(3);
    item = evaluateDrillAttempt(item, true, 'CERTAIN', 3000).updatedItem;
    expect(item.intervalDays).toBe(14);
    item = evaluateDrillAttempt(item, true, 'CERTAIN', 4000).updatedItem;
    expect(item.intervalDays).toBe(30);
    item = evaluateDrillAttempt(item, true, 'CERTAIN', 5000).updatedItem;
    expect(item.status).toBe('MASTERED');
  });
});

describe('App Shell & E-Learning Lesson Flow', () => {
  it('provides enriched FR/EN lessons with sources, explorables, deep dives & clean tokens for all 12 modules', () => {
    for (let id = 1; id <= 12; id++) {
      const lesson = ALL_MODULE_LESSONS[id];
      expect(lesson).toBeDefined();
      expect(lesson.chapters.length).toBeGreaterThanOrEqual(2);
      expect(lesson.executiveSummaryFr.length).toBeGreaterThan(40);
      expect(lesson.executiveSummaryEn.length).toBeGreaterThan(40);
      expect(lesson.references.length).toBeGreaterThanOrEqual(3);
      expect(interpolateRuleTokens(lesson.storyBridgeFr)).not.toMatch(/\{\{.*?\}\}/);
      expect(interpolateRuleTokens(lesson.storyBridgeEn)).not.toMatch(/\{\{.*?\}\}/);

      let hasExplorable = false;
      let hasDeepDive = false;
      let hasCallout = false;
      let hasQuickCheck = false;
      let hasVisualId = false;
      for (const ch of lesson.chapters) {
        if (ch.explorable) hasExplorable = true;
        if (ch.deepDive) hasDeepDive = true;
        if (ch.callout) hasCallout = true;
        if (ch.quickCheck) hasQuickCheck = true;
        if (ch.visualId) hasVisualId = true;

        const textsToCheck: string[] = [
          ...ch.paragraphsFr,
          ...ch.paragraphsEn,
          ...(ch.keyPointsFr ?? []),
          ...(ch.keyPointsEn ?? [])
        ];
        if (ch.callout) {
          textsToCheck.push(ch.callout.titleFr, ch.callout.titleEn, ch.callout.bodyFr, ch.callout.bodyEn);
        }
        if (ch.voice) {
          textsToCheck.push(ch.voice.quoteFr, ch.voice.quoteEn, ch.voice.takeawayFr, ch.voice.takeawayEn);
        }
        if (ch.deepDive) {
          textsToCheck.push(...ch.deepDive.paragraphsFr, ...ch.deepDive.paragraphsEn);
        }
        if (ch.explorable) {
          textsToCheck.push(
            ch.explorable.titleFr,
            ch.explorable.titleEn,
            ch.explorable.promptFr,
            ch.explorable.promptEn
          );
          for (const st of ch.explorable.states) {
            textsToCheck.push(
              st.labelFr,
              st.labelEn,
              st.headlineFr,
              st.headlineEn,
              st.explanationFr,
              st.explanationEn
            );
          }
        }
        if (ch.quickCheck) {
          textsToCheck.push(
            ch.quickCheck.questionFr,
            ch.quickCheck.questionEn,
            ch.quickCheck.explanationFr,
            ch.quickCheck.explanationEn
          );
          for (const opt of ch.quickCheck.options) {
            textsToCheck.push(opt.labelFr, opt.labelEn);
          }
        }
        for (const t of textsToCheck) {
          expect(interpolateRuleTokens(t)).not.toMatch(/\{\{.*?\}\}/);
        }
      }
      expect(hasExplorable).toBe(true);
      expect(hasDeepDive).toBe(true);
      expect(hasCallout).toBe(true);
      expect(hasQuickCheck).toBe(true);
      expect(hasVisualId).toBe(true);

      const esLesson = getLocalizedLesson(id, 'es');
      expect(esLesson.chapters.some((c) => Boolean(c.callout))).toBe(true);
      expect(esLesson.chapters.some((c) => Boolean(c.quickCheck))).toBe(true);
    }
  });

  it('generates an offline bilingual Technical Note PDF blob for a module with full references', () => {
    const anchorClickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});

    const blobFr = generateModuleTechnicalNotePdf(
      'Module 1: EUDR Essentials',
      ALL_MODULE_LESSONS[1],
      'fr'
    );
    const blobEn = generateModuleTechnicalNotePdf(
      'Module 12: Certification & Public Support',
      ALL_MODULE_LESSONS[12],
      'en'
    );
    expect(blobFr).toBeInstanceOf(Blob);
    expect(blobFr.size).toBeGreaterThan(1000);
    expect(blobEn).toBeInstanceOf(Blob);
    expect(blobEn.size).toBeGreaterThan(1000);

    anchorClickSpy.mockRestore();
  });

  it('renders the Congo Basin EUDR PWA dashboard in French and opens Module 1 on its enriched Guided Lesson first', () => {
    localStorage.clear();
    render(<App />);
    expect(screen.getByText(/RDUE Bassin du Congo PME/i)).toBeInTheDocument();
    expect(screen.queryByText(/eudr_rules_2026\.json/i)).not.toBeInTheDocument();
    expect(
      screen.getByText(/Préparé par une équipe du Groupe de la Banque mondiale/i)
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Lire l’intégralité des mentions légales/i })).toBeInTheDocument();
    // Click Meet the Team in French and return
    fireEvent.click(screen.getByRole('button', { name: /Découvrir l’équipe/i }));
    expect(screen.getByRole('heading', { name: /Équipe du projet & Remerciements/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Andres F\. Garcia/i })).toBeInTheDocument();
    expect(screen.queryByText(/Academic Credentials|Formation académique/i)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Retour à l’accueil/i }));
    // Verify 6-stage cognitive flow sections & progressive 4-block accordion
    expect(screen.getByText(/1 · Pourquoi le RDUE est vital aujourd’hui/i)).toBeInTheDocument();
    expect(screen.getByText(/2 · Ce qui change pour vous/i)).toBeInTheDocument();
    expect(screen.getByText(/3 · Organisation & Modalité Pédagogique/i)).toBeInTheDocument();
    expect(screen.getByText(/4 · Programme en 4 Blocs · 12 Modules/i)).toBeInTheDocument();
    // Only Block 1 is expanded by default (M01 visible, M04 collapsed until expanded)
    expect(screen.getByText(/M01 ·/i)).toBeInTheDocument();
    expect(screen.queryByText(/M04 ·/i)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Tout déplier/i }));
    expect(screen.getByText(/M04 ·/i)).toBeInTheDocument();

    const startBtn = screen.getByRole('button', { name: /Commencer la Leçon 1/i });
    fireEvent.click(startBtn);
    expect(screen.getByText(/1\. Comprendre \(Leçon guidée\)/i)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Pourquoi les PME du Bassin du Congo ne peuvent pas attendre 2027/i })
    ).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /Note technique \(PDF\)/i })).toHaveLength(1);
  });

  it('repairs Module 4 broken CAR GeoJSON cleanly regardless of fix click order', () => {
    expect(validateGeoJson(BROKEN_EXAMPLE_GEOJSON).valid).toBe(false);

    const orderA = snapDocTo6Decimals(stripHolesFromDoc(untangleBrokenPolygonDoc(BROKEN_EXAMPLE_GEOJSON)));
    const resA = validateGeoJson(orderA);
    expect(resA.valid).toBe(true);
    expect(resA.issues).toHaveLength(0);

    const orderB = untangleBrokenPolygonDoc(stripHolesFromDoc(snapDocTo6Decimals(BROKEN_EXAMPLE_GEOJSON)));
    const resB = validateGeoJson(orderB);
    expect(resB.valid).toBe(true);
    expect(resB.issues).toHaveLength(0);
  });

  it('provides 100% French localization fields in ruleset and spaced-retrieval drills', () => {
    for (const hs of eudrRules.productScope.includedHsPrefixes) {
      expect((hs as { descriptionFr?: string }).descriptionFr).toBeTruthy();
    }
    for (const ex of eudrRules.productScope.excludedCategories) {
      expect((ex as { nameFr?: string }).nameFr).toBeTruthy();
      expect((ex as { reasonFr?: string }).reasonFr).toBeTruthy();
    }
    for (const country of getAllCountries()) {
      expect(country.pillarEvidenceExamplesFr).toBeDefined();
      for (const pillar of ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] as const) {
        expect(country.pillarEvidenceExamplesFr?.[pillar]).toBeTruthy();
      }
    }
    for (const inst of eudrRules.scbfeFinancingAndSupport.instruments) {
      const hasFr =
        ('preconditionsFr' in inst && Array.isArray(inst.preconditionsFr) && inst.preconditionsFr.length > 0) ||
        ('servicesFr' in inst && Array.isArray(inst.servicesFr) && inst.servicesFr.length > 0);
      expect(hasFr).toBe(true);
    }
    for (const drill of eudrDrills) {
      expect(drill.topicFr).toBeTruthy();
      expect(drill.topicEn).toBeTruthy();
    }
  });

  it('opens the bilingual Lexique drawer and renders human French labels across Tool 7 and Module 12', () => {
    localStorage.clear();
    render(<App />);

    // Open Lexique drawer from top bar
    fireEvent.click(screen.getByRole('button', { name: /Lexique/i }));
    expect(screen.getByText(/Lexique RDUE en langage clair/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Fermer le lexique/i }));

    // Open Tool 7 and verify zero raw developer IDs
    fireEvent.click(screen.getByRole('button', { name: /Banque des 12 exercices 60s/i }));
    expect(screen.getAllByText(/Dégradation post-2020/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.queryByText(/DRILL_M1_DEGRADATION/)).not.toBeInTheDocument();
    expect(screen.queryByText(/EUTR_DEADLINE/)).not.toBeInTheDocument();

    // Open Module 12 via drawer, go to Lab Step 3, and verify zero raw blocker/status codes
    fireEvent.click(screen.getByRole('button', { name: /Toggle curriculum menu/i }));
    fireEvent.click(screen.getByRole('button', { name: /M12 :/i }));
    fireEvent.click(screen.getByRole('button', { name: /2\. Pratiquer/i }));
    // Unlock Step 3 via Step 1 -> Step 2 diagnostic choices -> Step 3
    fireEvent.click(screen.getByRole('button', { name: /Étape 2/i }));
    fireEvent.click(screen.getByRole('button', { name: /Accepter : la certification crée un/i }));
    expect(screen.getByText(/aucune certification ne crée de/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Refuser : joindre les polygones AAC exacts/i }));
    fireEvent.click(screen.getByRole('button', { name: /Non : ségrégation physique à 100 %/i }));
    fireEvent.click(screen.getByRole('button', { name: /Étape 3/i }));

    expect(screen.getByText(/Polygones GeoJSON parcellaires requis/i)).toBeInTheDocument();
    expect(screen.queryByText(/plot_level_geojson/)).not.toBeInTheDocument();
    expect(screen.queryByText(/^RED$/)).not.toBeInTheDocument();
  });

  it('provides 100% Spanish localization fields in ruleset, drills, and all 12 guided lessons', () => {
    for (const hs of eudrRules.productScope.includedHsPrefixes) {
      expect((hs as { descriptionEs?: string }).descriptionEs).toBeTruthy();
    }
    for (const ex of eudrRules.productScope.excludedCategories) {
      expect((ex as { nameEs?: string }).nameEs).toBeTruthy();
      expect((ex as { reasonEs?: string }).reasonEs).toBeTruthy();
    }
    for (const country of getAllCountries()) {
      expect(country.nameEs).toBeTruthy();
      expect(country.pillarEvidenceExamplesEs).toBeDefined();
      for (const pillar of ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] as const) {
        expect(country.pillarEvidenceExamplesEs?.[pillar]).toBeTruthy();
      }
    }
    for (const inst of eudrRules.scbfeFinancingAndSupport.instruments) {
      const hasEs =
        ('preconditionsEs' in inst && Array.isArray(inst.preconditionsEs) && inst.preconditionsEs.length > 0) ||
        ('servicesEs' in inst && Array.isArray(inst.servicesEs) && inst.servicesEs.length > 0);
      expect(hasEs).toBe(true);
    }
    for (const drill of eudrDrills) {
      expect(drill.topicEs).toBeTruthy();
      expect(drill.promptEs).toBeTruthy();
      expect(drill.feedbackCorrectEs).toBeTruthy();
      expect(drill.feedbackTrapEs).toBeTruthy();
    }
    for (let id = 1; id <= 12; id++) {
      const base = ALL_MODULE_LESSONS[id];
      const esLesson = getLocalizedLesson(id, 'es');
      expect(esLesson.subtitleEn).toBeTruthy();
      expect(esLesson.subtitleEn).not.toBe(base.subtitleEn);
      expect(interpolateRuleTokens(esLesson.executiveSummaryEn)).not.toMatch(/\{\{.*\}\}/);
      const pdfBlob = generateModuleTechnicalNotePdf(`Módulo ${id}`, esLesson, 'es');
      expect(pdfBlob.size).toBeGreaterThan(500);
    }
  });

  it('switches UI to Spanish (ES) for Equatorial Guinea users across Dashboard, Module 1, Glossary, and Tool 7', () => {
    localStorage.clear();
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'ES' }));

    expect(screen.getByText(/1 · Por qué el EUDR es vital hoy/i)).toBeInTheDocument();
    expect(screen.getByText(/4 · Programa en 4 Bloques · 12 Módulos/i)).toBeInTheDocument();

    // Open Glosario in Spanish
    fireEvent.click(screen.getByRole('button', { name: /Glosario/i }));
    expect(screen.getByText(/Glosario EUDR en lenguaje claro/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Cerrar glosario/i }));

    // Open Module 1 Lesson in Spanish
    fireEvent.click(screen.getByRole('button', { name: /Comienza la lección 1/i }));
    expect(
      screen.getByRole('heading', { name: /Por qué las PYME de la Cuenca del Congo no pueden esperar a 2027/i })
    ).toBeInTheDocument();

    // Switch to Interactive Lab and verify Lab Brief + Equatorial Guinea option
    fireEvent.click(screen.getByRole('button', { name: /2\. Practica/i }));
    expect(screen.getByText(/Guía del taller: contexto, objetivos e instrucciones/i)).toBeInTheDocument();
    expect(screen.getByText(/Tus objetivos/i)).toBeInTheDocument();
    expect(screen.getByText(/Qué debes hacer/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /2\. País e Incoterm/i }));
    expect(screen.getByText(/Guinea Ecuatorial \(Riesgo estándar\)/i)).toBeInTheDocument();

    // Return to Dashboard and open Tool 7 in Spanish
    fireEvent.click(screen.getAllByRole('button', { name: /Panel principal/i })[0]);
    fireEvent.click(screen.getByRole('button', { name: /Banco de 12 ejercicios 60s/i }));
    expect(screen.getByText(/Repaso Post-Lección/i)).toBeInTheDocument();
  });
});

describe('EUDR 2026 Legal Compliance Regression Suite', () => {
  it('reflects Cameroon VPA termination effective 2025-11-30 under Council Decision (EU) 2025/1976', () => {
    const cm = getAllCountries().find((c) => c.iso2 === 'CM');
    expect(cm).toBeDefined();
    expect(cm?.vpaSigned).toBe(false);
    expect(cm?.vpaTerminatedDate).toBe('2025-11-30');
    expect(eudrRules.deadlines.eutrWoodHasSmeGracePeriodBeyond2026).toBe(false);
  });

  it('covers Guibourtia CITES #15, marks Diospyros crassiflora non-CITES, and flags unknown species as UNVERIFIED in Module 1', () => {
    const guibourtia = findSpeciesRule('Bubinga');
    expect(guibourtia?.citesAppendix).toBe('II');
    expect(guibourtia?.note).toContain('#15');

    const ebony = findSpeciesRule('Diospyros crassiflora');
    expect(ebony?.citesAppendix).toBe('NONE');
    expect(ebony?.requiresExportAndEuImportPermit).toBe(false);

    expect(findSpeciesRule('Unknown Exotic Timber XYZ')).toBeNull();

    localStorage.clear();
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'EN' }));
    fireEvent.click(screen.getByRole('button', { name: /Start Lesson 1/i }));
    fireEvent.click(screen.getByRole('button', { name: /2\. Practice/i }));
    const comboboxes = screen.getAllByRole('combobox');
    const speciesSelect = comboboxes[1];
    fireEvent.change(speciesSelect, { target: { value: '__CUSTOM__' } });
    expect(screen.getByText(/CITES Status UNVERIFIED — Manual Check Required/i)).toBeInTheDocument();
  });

  it('rejects MultiPoint > 4 ha and 3D Z-coordinates while enforcing <= 4 ha Point vs > 4 ha Polygon', () => {
    const multiPointDoc = {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          properties: { Area: 4.5 },
          geometry: { type: 'MultiPoint', coordinates: [[12.123456, 4.123456], [12.223456, 4.223456]] }
        }
      ]
    };
    const mpRes = validateGeoJson(multiPointDoc);
    expect(mpRes.valid).toBe(false);
    expect(mpRes.issues.some((e) => e.category === 'AREA_THRESHOLD_VIOLATION')).toBe(true);

    const zCoordDoc = {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          properties: { Area: 2.0 },
          geometry: { type: 'Point', coordinates: [12.123456, 4.123456, 120] }
        }
      ]
    };
    const zRes = validateGeoJson(zCoordDoc);
    expect(zRes.valid).toBe(false);
    expect(zRes.issues.some((e) => e.id.startsWith('z-coord-'))).toBe(true);

    const exact4HaPoint = {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          properties: { Area: 4 },
          geometry: { type: 'Point', coordinates: [12.123456, 4.123456] }
        }
      ]
    };
    expect(validateGeoJson(exact4HaPoint).valid).toBe(true);

    const over4HaPoint = {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          properties: { Area: 4.1 },
          geometry: { type: 'Point', coordinates: [12.123456, 4.123456] }
        }
      ]
    };
    const overRes = validateGeoJson(over4HaPoint);
    expect(overRes.valid).toBe(false);
    expect(overRes.issues.some((e) => e.category === 'AREA_THRESHOLD_VIOLATION')).toBe(true);
  });

  it('verifies HS 9406 10 and HS 4414 EUTR coverage, and High-Risk 9% quantity rate', () => {
    const prefab = checkProductScope('9406 10');
    expect(prefab.covered).toBe(true);
    expect(prefab.eutrCovered).toBe(true);

    const frames = checkProductScope('4414');
    expect(frames.covered).toBe(true);
    expect(frames.eutrCovered).toBe(true);

    expect(eudrRules.countryBenchmarking.tiers.HIGH_RISK.annualCheckRatePercent).toBe(9);
    expect(eudrRules.countryBenchmarking.tiers.HIGH_RISK.annualQuantityCheckRatePercent).toBe(9);
  });

  it('verifies country log export bans, active RoC VPA, SNTBG naming, and SIGIF 2 paper bridge', () => {
    const countries = getAllCountries();
    const cm = countries.find((c) => c.iso2 === 'CM');
    const cg = countries.find((c) => c.iso2 === 'CG');
    const ga = countries.find((c) => c.iso2 === 'GA');
    const gq = countries.find((c) => c.iso2 === 'GQ');

    expect(cg?.vpaSigned).toBe(true);
    expect(cg?.vpaTerminatedDate).toBeUndefined();
    expect(cg?.roundLogExportBanActive).toBe(true);
    expect(gq?.roundLogExportBanActive).toBe(true);
    expect(ga?.roundLogExportBanActive).toBe(true);
    expect(ga?.traceabilitySystem).toBe('SNTBG');
    expect(ga?.traceabilityStatus).toMatch(/TRACER-Nkok suspended/i);
    expect(cm?.requiresPaperToDigitalBridge).toBe(true);
  });

  it('displays footer credit, Legal Disclaimer modal, and Meet the Team page', () => {
    localStorage.clear();
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'EN' }));
    expect(screen.getByText(/Last updated:/i)).toBeInTheDocument();
    expect(screen.getByText(/Prototype & Disclaimer \(Work in Progress\)/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Read Full Legal Disclaimer/i }));
    expect(screen.getByRole('heading', { name: /Prototype Status & Full Legal Disclaimer/i })).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole('button', { name: /Close/i })[0]);

    fireEvent.click(screen.getByRole('button', { name: /Meet the Team/i }));
    expect(screen.getByRole('heading', { name: /Project Team & Acknowledgements/i })).toBeInTheDocument();
    expect(screen.getByText('Andres F. Garcia')).toBeInTheDocument();
    expect(screen.getByText('Iryna Sikora')).toBeInTheDocument();
    expect(screen.getByText('Klas Sander')).toBeInTheDocument();
    expect(screen.getByText('Olman Serrano')).toBeInTheDocument();
  });
});

describe('Multilingual Sector Terminology & Register Audit', () => {
  it('ensures zero French/English acronym leaks in Spanish drills and localized Spanish lessons', () => {
    for (const d of eudrDrills) {
      const esTexts = [
        d.topicEs,
        d.promptEs,
        d.feedbackCorrectEs,
        d.feedbackTrapEs,
        ...d.options.map((o) => o.labelEs)
      ];
      for (const txt of esTexts) {
        expect(txt, `Drill ${d.drillId} ES leak`).not.toMatch(/\b(RBUE|DDR|ACNP|APV)\b/);
      }
    }

    const bilingualTableChapters = new Set(['m3-ch3', 'm6-ch3', 'm11-ch1']);
    for (let id = 1; id <= 12; id++) {
      const esLesson = getLocalizedLesson(id, 'es');
      expect(esLesson.executiveSummaryEn, `M${id} ES summary`).not.toMatch(/\b(RBUE|DDR|ACNP|APV)\b/);
      for (const ch of esLesson.chapters) {
        for (const p of ch.paragraphsEn) {
          expect(p, `${ch.id} ES paragraph`).not.toMatch(/\b(RBUE|DDR|ACNP|APV)\b/);
        }
        if (ch.table && !bilingualTableChapters.has(ch.id)) {
          const tableText = [ch.table.captionEn ?? '', ...ch.table.headersEn, ...ch.table.rowsEn.flat()].join(' ');
          expect(tableText, `${ch.id} ES table`).not.toMatch(/\b(RBUE|DDR|ACNP|APV)\b/);
        }
      }
    }
  });

  it('ensures zero English DDS/VPA leaks, hors-ligne, or file-dump in French drills and lessons', () => {
    for (const d of eudrDrills) {
      const frTexts = [
        d.topicFr,
        d.promptFr,
        d.feedbackCorrectFr,
        d.feedbackTrapFr,
        ...d.options.map((o) => o.labelFr)
      ];
      for (const txt of frTexts) {
        expect(txt, `Drill ${d.drillId} FR leak`).not.toMatch(/\b(DDS|VPA)\b|hors-ligne|file-dump/i);
      }
    }

    for (let id = 1; id <= 12; id++) {
      const frLesson = getLocalizedLesson(id, 'fr');
      expect(frLesson.executiveSummaryFr, `M${id} FR summary`).not.toMatch(/\b(DDS|VPA)\b|hors-ligne|file-dump/i);
      for (const ch of frLesson.chapters) {
        for (const p of ch.paragraphsFr) {
          expect(p, `${ch.id} FR paragraph`).not.toMatch(/\b(DDS|VPA)\b|hors-ligne|file-dump/i);
        }
        if (ch.quickCheck) {
          for (const opt of ch.quickCheck.options) {
            expect(opt.labelFr, `${ch.id} FR quickCheck`).not.toMatch(/\b(DDS|VPA)\b|hors-ligne|file-dump/i);
          }
        }
      }
    }
  });

  it('ensures previously missing Spanish lesson tables (m7-ch2, m9-ch2, m10-ch1) are localized', () => {
    const m7 = getLocalizedLesson(7, 'es').chapters.find((c) => c.id === 'm7-ch2');
    expect(m7?.table?.headersEn[0]).toBe('Enfoque de respuesta');

    const m9 = getLocalizedLesson(9, 'es').chapters.find((c) => c.id === 'm9-ch2');
    expect(m9?.table?.headersEn[0]).toBe('Estructura');

    const m10 = getLocalizedLesson(10, 'es').chapters.find((c) => c.id === 'm10-ch1');
    expect(m10?.table?.headersEn[0]).toBe('Parámetro');
  });
});
