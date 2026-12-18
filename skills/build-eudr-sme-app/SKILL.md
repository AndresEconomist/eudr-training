---
name: build-eudr-sme-app
description: Builds the 12-module, 7-tool offline-first Congo Basin Timber SME EUDR Learning Web App from declarative regulatory rules (eudr_rules_2026.json) and module developer specifications.
---

# Congo Basin Timber SME EUDR Web App Builder

## 1. Mission & Target User
- **Target End-User:** Owner, mill manager, or export officer of a timber SME in the Congo Basin (Cameroon, Central African Republic, Republic of Congo, Gabon, DRC, Equatorial Guinea) starting with zero prior EUDR knowledge.
- **Core Goal:** Build durable operational decision-making competence (LTEM Tier 5)—not a one-off passive compliance calculator—using **Michael Allen's CCAF**, **Clark & Mayer's Faded Worked Examples & Spatial Contiguity**, **Clark Quinn's consequence-driven simulations**, and **Will Thalheimer's spaced-retrieval discrimination drills**.

## 2. Workspace & Source-of-Truth Files
Before designing or coding any module, read the following files in the project workspace:
1. **Declarative Regulatory Rules Engine:** `data/eudr_rules_2026.json`
   - Single source of truth for all deadlines (Regulation (EU) 2025/2650), country risk tiers (Implementing Regulation (EU) 2025/1093), Annex I HS codes & exclusions (Chapter 49, recycled wood), CITES appendices, Article 2(40) legality pillars, national portals (SIGIF 2.0, SIVL, STMINEF/Tracer Nkok, SIGEF, CAR LAS/SGBD), SCBFE Phase 1 support instruments, GeoJSON/TRACES-NT constraints, chain-of-custody rules, and spaced-retrieval intervals.
   - **NEVER hardcode EUDR dates, HS codes, CITES lists, or country risk tiers inside React/HTML/JS UI components.** Always read from `eudr_rules_2026.json`.
2. **Module Developer Specifications (`docs/specs/`):**
   - `module-1-eudr-essentials-developer-spec.docx` — Tool 1: 60-Second Eligibility & Role Triage Challenge (CCAF + Shared State Initializer)
   - `module-2-eutr-vs-eudr-developer-spec.docx` — Tool 2: "Spot the Legacy Trap" Discrimination Deck
   - `module-3-supply-chain-roles-developer-spec.docx` — Tool 3: Reverse Supply-Chain & Liability Simulator
   - `module-4-geolocation-developer-spec.docx` — Tool 4: In-Canvas GeoJSON Inspector (3-Step Faded + Low-Bandwidth Mode)
   - `module-5-chain-of-custody-transit-developer-spec.docx` — Tool 5: Time-Pressured "Mill & Transit" Simulation Engine
   - `module-6-legality-cites-low-risk-trap-developer-spec.docx` — Tool 6: Dynamic Country Legality Mapper (Worked Example + Gap Finder)
   - `module-7-risk-mitigation-audit-readiness-developer-spec.docx` — Article 11 Mitigation Builder & "Substantiated Concern" Drill
   - `module-8-digitalization-buyer-ready-data-pack-developer-spec.docx` — Standardized Data-Pack Assembler (Faded Template)
   - `module-9-dds-developer-spec.docx` — DDS Decision & Grouping Sandbox
   - `module-10-traces-nt-developer-spec.docx` — 2-Stage Safe-Mode TRACES-NT Simulator
   - `module-11-contracts-costs-financing-developer-spec.docx` — Contract Clause & Cost-Share Negotiator
   - `module-12-certification-public-support-developer-spec.docx` — Certification Pre-Fill & Readiness Dashboard
   - `tool-7-spaced-retrieval-drills-developer-spec.docx` — Cross-Cutting Tool 7: "60-Second Shipment Drills" (Day 1/3/14/30 Spaced Retrieval Engine)

## 3. Non-Negotiable Architecture Rules
1. **Single Shared JSON State (`localStorage` / `IndexedDB`):**
   - Initialized in Module 1 (Tool 1) in under 60 seconds (`country`, `species`, `hsProduct`, `harvestAreaType`, `incotermRole`, `certificationStatus`).
   - Every downstream module (Modules 2–12) and Tool 7 reads and enriches this single state object so the SME never re-enters basic profile data.
2. **Offline-First PWA & Client-Side GIS:**
   - All GeoJSON geometry checks (WGS84 / EPSG:4326, 6-decimal precision, <4 ha point vs. >=4 ha closed polygon, no self-intersections, no interior holes, <=25 MB DDS payload) MUST run **100% client-side** (e.g., `@turf/turf`) with zero server round-trips.
   - Include a **Low-Bandwidth / Schematic Mode** that diagnoses polygon geometry without downloading heavy satellite or OSM map tiles.
3. **Cognitive Load & Instructional Guardrails:**
   - **3-Step Faded Worked Examples:** Complex workspaces (Modules 4, 5, 6, 8, 9, 10, 12) MUST progress through: (1) Solved annotated CEMAC example -> (2) Fix-the-Broken-Example (2 deliberate errors) -> (3) Live SME workspace.
   - **Spatial Contiguity (No Split-Screen Overload):** Pin error badges directly onto offending map vertices or form fields. Hide raw JSON behind an optional "Export / Technical View" toggle.
   - **CCAF Over Passive Wizards:** Frame interactions as *Context -> Challenge -> Activity -> Intrinsic Consequence Feedback* (customs holds, 72-hour verification alerts, cash-flow loss, "declaration in excess" batch collapse).
   - **Plain-Language Legal Translation:** Surface operational questions in French/English (e.g., *"Do you have a post-harvest regeneration plan?"*) with legal article citations tucked into optional tooltips.
4. **Regulatory Accuracy Guardrails:**
   - **No "Green Lane" for Certification:** FSC/PEFC/OLB pre-fills supporting legality/CoC evidence but NEVER waives plot-level GeoJSON or due diligence.
   - **Low-Risk ≠ Zero-Risk:** CAR, Republic of Congo, and Gabon (Low Risk) waive Art. 10–11 risk assessment/mitigation under Art. 13, NOT geolocation or legality proof, and remain exposed to Art. 31 substantiated concerns and Art. 13(1) transit/circumvention checks (e.g., CAR -> Cameroon -> Douala corridor).
   - **EUTR Wood Deadline:** Wood previously covered by EUTR has NO SME grace period beyond **30 December 2026** (30 June 2027 applies only to micro/small enterprises not covered by EUTR).
   - **VPA ≠ FLEGT:** Cameroon, CAR, and Republic of Congo do NOT issue FLEGT licenses.

## 4. Execution Workflow
- Start in `/plan` mode. Propose a phased implementation plan Artifact before writing application code.
- Build the shared state store + `eudr_rules_2026.json` loader first, then implement modules block-by-block (Block 1 -> Block 2 -> Block 3 -> Block 4 -> Tool 7), verifying each module's acceptance criteria against its `.docx` developer specification.
