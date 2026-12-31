import type { jsPDF } from 'jspdf';
import type { VisualDiagramId } from '../components/visuals/ModuleDiagrams';
import { eudrRules } from '../rules/rulesLoader';

export function normalizePdfText(input: string): string {
  return input
    .replace(/\u2014/g, ' - ')
    .replace(/\u2013/g, '-')
    .replace(/\u2192/g, '->')
    .replace(/\u2265/g, '>=')
    .replace(/\u2264/g, '<=')
    .replace(/\u2260/g, '!=')
    .replace(/\u00D7/g, 'x')
    .replace(/\u2018|\u2019/g, "'")
    .replace(/\u201C|\u201D/g, '"')
    .replace(/\u00AB|\u00BB/g, '"')
    .replace(/\u2713|\u2705/g, '[OK]')
    .replace(/\u274C/g, '[X]')
    .replace(/\u26A0\uFE0F?/g, '[!]')
    .replace(/\u2611/g, '[x]')
    .replace(/\u00B3/g, '3')
    .replace(/\u00B1/g, '+/-')
    .replace(/\u2022/g, '*');
}

const t3 = (lang: 'fr' | 'en' | 'es', fr: string, en: string, es: string) =>
  lang === 'fr' ? fr : lang === 'es' ? es : en;

export function drawModuleDiagramPdf(
  doc: jsPDF,
  id: VisualDiagramId,
  lang: 'fr' | 'en' | 'es',
  x: number,
  y: number,
  width = 182
): number {
  const cutoff = eudrRules.deadlines.deforestationAndDegradationCutoff;
  const deadlineEutr = eudrRules.deadlines.applicationDateLargeMediumAndEutrTimber;
  const deadlineNonEutr = eudrRules.deadlines.applicationDateMicroSmallNonEutr;

  const drawBoxTitle = (title: string, h: number) => {
    doc.setFillColor(251, 249, 245);
    doc.setDrawColor(226, 223, 215);
    doc.roundedRect(x, y, width, h, 3, 3, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(12, 41, 30);
    doc.text(normalizePdfText(title), x + 4, y + 6);
  };

  switch (id) {
    case 'm1_timeline_locks': {
      const h = 46;
      drawBoxTitle(
        t3(
          lang,
          'Repère visuel : 3 Dates Clés & Les 3 Verrous Cumulatifs',
          'Visual Anchor: 3 Binding Dates & 3 Cumulative Locks',
          'Referencia visual: 3 Fechas Clave y 3 Candados Acumulativos'
        ),
        h
      );

      // Timeline line
      const lineY = y + 14;
      doc.setDrawColor(203, 213, 225);
      doc.setLineWidth(1);
      doc.line(x + 20, lineY, x + width - 20, lineY);

      const milestones = [
        { cx: x + 28, color: [12, 41, 30] as const, date: cutoff, label: t3(lang, 'Seuil forêt', 'Cutoff', 'Corte') },
        { cx: x + width / 2, color: [220, 38, 38] as const, date: deadlineEutr, label: t3(lang, 'BOIS (0 report PME)', 'TIMBER (No Delay)', 'MADERA (0 prórroga)') },
        { cx: x + width - 28, color: [217, 119, 6] as const, date: deadlineNonEutr, label: t3(lang, 'Micro hors ex-RBUE', 'Non-EUTR Micro', 'Micro fuera ex-EUTR') }
      ];
      milestones.forEach((m) => {
        doc.setFillColor(m.color[0], m.color[1], m.color[2]);
        doc.circle(m.cx, lineY, 2.2, 'F');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.5);
        doc.setTextColor(m.color[0], m.color[1], m.color[2]);
        doc.text(m.date, m.cx, lineY - 3.5, { align: 'center' });
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(6.8);
        doc.setTextColor(51, 65, 85);
        doc.text(normalizePdfText(m.label), m.cx, lineY + 5.5, { align: 'center' });
      });

      // 3 Lock Cards
      const locks = [
        {
          fill: [236, 253, 245] as const,
          stroke: [5, 150, 105] as const,
          t1: t3(lang, 'VERROU 1 · FORÊT', 'LOCK 1 · FOREST', 'CANDADO 1 · BOSQUE'),
          t2: t3(lang, '0 déforestation / dégrad.', 'Zero deforest. / degrad.', '0 deforest. / degrad.'),
          t3: t3(lang, 'après le 31 déc. 2020', 'after 31 Dec 2020', 'tras el 31 dic. 2020')
        },
        {
          fill: [239, 246, 255] as const,
          stroke: [37, 99, 235] as const,
          t1: t3(lang, 'VERROU 2 · LÉGALITÉ', 'LOCK 2 · LEGALITY', 'CANDADO 2 · LEGALIDAD'),
          t2: t3(lang, '8 piliers Art. 2(40)', 'All 8 Art. 2(40) Pillars', '8 pilares Art. 2(40)'),
          t3: t3(lang, '+ CITES si listé', '+ CITES if listed', '+ CITES si aplica')
        },
        {
          fill: [254, 243, 199] as const,
          stroke: [217, 119, 6] as const,
          t1: t3(lang, 'VERROU 3 · DÉCLARATION', 'LOCK 3 · FILING', 'CANDADO 3 · DECLARACIÓN'),
          t2: t3(lang, 'DDR TRACES-NT', 'DDS in TRACES-NT', 'DDD en TRACES-NT'),
          t3: t3(lang, 'avec GeoJSON parcellaire', 'with plot GeoJSON', 'con GeoJSON parcela')
        }
      ];
      const cw = (width - 16) / 3;
      locks.forEach((c, idx) => {
        const cx = x + 4 + idx * (cw + 4);
        const cy = y + 23;
        doc.setFillColor(c.fill[0], c.fill[1], c.fill[2]);
        doc.setDrawColor(c.stroke[0], c.stroke[1], c.stroke[2]);
        doc.setLineWidth(0.4);
        doc.roundedRect(cx, cy, cw, 19, 2, 2, 'FD');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.2);
        doc.setTextColor(12, 41, 30);
        doc.text(normalizePdfText(c.t1), cx + cw / 2, cy + 5.5, { align: 'center' });
        doc.setFontSize(7.5);
        doc.text(normalizePdfText(c.t2), cx + cw / 2, cy + 11, { align: 'center' });
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(6.8);
        doc.setTextColor(71, 85, 105);
        doc.text(normalizePdfText(c.t3), cx + cw / 2, cy + 16, { align: 'center' });
      });
      return h + 4;
    }

    case 'm2_eutr_vs_eudr': {
      const h = 44;
      drawBoxTitle(
        t3(
          lang,
          'Avant (RBUE) vs Maintenant (RDUE) — Ce qui change concrètement',
          'Before (EUTR) vs. Now (EUDR) — Concrete Shift',
          'Antes (EUTR) vs. Ahora (EUDR) — El cambio concreto'
        ),
        h
      );
      const colW = (width - 16) / 2;
      // Left Old World
      doc.setFillColor(241, 245, 249);
      doc.setDrawColor(148, 163, 184);
      doc.roundedRect(x + 4, y + 9, colW, 31, 2, 2, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(71, 85, 105);
      doc.text(t3(lang, 'ANCIEN MONDE : RBUE (2013)', 'OLD WORLD: EUTR (2013)', 'MUNDO ANTERIOR: EUTR (2013)'), x + 4 + colW / 2, y + 14, { align: 'center' });
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      const oldBullets = [
        t3(lang, '* Volume UE : ~132 M m3', '* EU wood: ~132M m3', '* Volumen UE: ~132 M m3'),
        t3(lang, '* Carte globale concession', '* Concession-wide map', '* Mapa global concesión'),
        t3(lang, '* Bilan massique toléré', '* Mass-balance allowed', '* Balance de masas tolerado'),
        t3(lang, '* Case 44 papier (DAU)', '* Paper SAD Box 44', '* Casilla 44 papel (DUA)')
      ];
      oldBullets.forEach((b, i) => doc.text(normalizePdfText(b), x + 7, y + 20 + i * 5));

      // Right New World
      const rx = x + 12 + colW;
      doc.setFillColor(12, 41, 30);
      doc.roundedRect(rx, y + 9, colW, 31, 2, 2, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(110, 231, 183);
      doc.text(t3(lang, 'NOUVEAU MONDE : RDUE (2026)', 'NEW WORLD: EUDR (2026)', 'NUEVO MUNDO: EUDR (2026)'), rx + colW / 2, y + 14, { align: 'center' });
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.setTextColor(255, 255, 255);
      const newBullets = [
        t3(lang, '[OK] Volume x6,5 (>860 M m3)', '[OK] Volume 6.5x (>860M m3)', '[OK] Volumen x6,5 (>860 M m3)'),
        t3(lang, '[OK] Polygone GPS (6 déc.)', '[OK] Plot GeoJSON (6 dec.)', '[OK] Polígono GPS (6 dec.)'),
        t3(lang, '[OK] Ségrégation 100 % stricte', '[OK] 100% physical segregation', '[OK] Segregación 100 % estricta'),
        t3(lang, '[OK] DDR TRACES-NT pré-douane', '[OK] TRACES-NT DDS pre-border', '[OK] DDD TRACES-NT preaduana')
      ];
      newBullets.forEach((b, i) => doc.text(normalizePdfText(b), rx + 3, y + 20 + i * 5));
      return h + 4;
    }

    case 'm3_supply_chain_flow': {
      const h = 34;
      drawBoxTitle(
        t3(
          lang,
          'Chaîne de responsabilité : Qui envoie quoi ?',
          'Chain of Responsibility: Who Sends What?',
          'Cadena de responsabilidad: ¿Quién envía qué?'
        ),
        h
      );
      const steps = [
        { t: t3(lang, '1. Parcelle', '1. Plot', '1. Parcela'), s: t3(lang, 'GeoJSON + 8 pil.', 'GeoJSON + 8 pil.', 'GeoJSON + 8 pil.') },
        { t: t3(lang, '2. Scierie', '2. Sawmill', '2. Aserradero'), s: t3(lang, 'Tri & Rendement', 'Yard & Yield', 'Triaje y Rend.') },
        { t: t3(lang, '3. Export FOB', '3. FOB Port', '3. Puerto FOB'), s: t3(lang, 'Dossier acheteur', 'Data Pack', 'Paquete de datos') },
        { t: t3(lang, '4. Import. UE', '4. EU Importer', '4. Import. UE'), s: t3(lang, 'DDR (EORI)', 'Files DDS (EORI)', 'DDD (EORI)') },
        { t: t3(lang, '5. Douane UE', '5. EU Customs', '5. Aduana UE'), s: t3(lang, 'N° Réf. DDR', 'Checks Ref.', 'Verifica Ref.') }
      ];
      const sw = (width - 20) / 5;
      steps.forEach((s, i) => {
        const sx = x + 4 + i * (sw + 3);
        const isImporter = i === 3;
        doc.setFillColor(isImporter ? 12 : 255, isImporter ? 41 : 255, isImporter ? 30 : 255);
        doc.setDrawColor(isImporter ? 5 : 203, isImporter ? 150 : 213, isImporter ? 105 : 225);
        doc.roundedRect(sx, y + 10, sw, 19, 2, 2, 'FD');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.2);
        doc.setTextColor(isImporter ? 255 : 12, isImporter ? 255 : 41, isImporter ? 255 : 30);
        doc.text(normalizePdfText(s.t), sx + sw / 2, y + 17.5, { align: 'center' });
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(6.8);
        doc.setTextColor(isImporter ? 167 : 71, isImporter ? 243 : 85, isImporter ? 208 : 105);
        doc.text(normalizePdfText(s.s), sx + sw / 2, y + 23.5, { align: 'center' });
      });
      return h + 4;
    }

    case 'm4_point_vs_polygon': {
      const h = 34;
      drawBoxTitle(
        t3(
          lang,
          'Règle GPS : Point (<= 4 ha) vs Polygone (> 4 ha) vs Rejets',
          'GPS Rule: Point (<=4 ha) vs. Polygon (>4 ha) vs. Rejections',
          'Regla GPS: Punto (<= 4 ha) vs. Polígono (> 4 ha) vs. Rechazos'
        ),
        h
      );
      const cards = [
        { fill: [236, 253, 245] as const, stroke: [5, 150, 105] as const, t: t3(lang, '<= 4 ha : Point GPS OK', '<= 4 ha: GPS Point OK', '<= 4 ha: Punto GPS OK'), s: t3(lang, '[lon, lat] à 6 décimales', '[lon, lat] at 6 decimals', '[lon, lat] con 6 decimales') },
        { fill: [236, 253, 245] as const, stroke: [5, 150, 105] as const, t: t3(lang, '> 4 ha : Polygone fermé', '> 4 ha: Closed Polygon', '> 4 ha: Polígono cerrado'), s: t3(lang, '1er = dernier · Sans trou', '1st = last · Zero holes', '1.o = último · Sin huecos') },
        { fill: [254, 242, 242] as const, stroke: [220, 38, 38] as const, t: t3(lang, 'REJETÉ par TRACES-NT', 'REJECTED by TRACES-NT', 'RECHAZADO por TRACES-NT'), s: t3(lang, 'Croisement en 8 · Trou · Cercle', 'Figure-8 · Hole · Circle', 'Cruce en 8 · Hueco · Círculo') }
      ];
      const cw = (width - 16) / 3;
      cards.forEach((c, i) => {
        const cx = x + 4 + i * (cw + 4);
        doc.setFillColor(c.fill[0], c.fill[1], c.fill[2]);
        doc.setDrawColor(c.stroke[0], c.stroke[1], c.stroke[2]);
        doc.roundedRect(cx, y + 10, cw, 20, 2, 2, 'FD');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.5);
        doc.setTextColor(c.stroke[0], c.stroke[1], c.stroke[2]);
        doc.text(normalizePdfText(c.t), cx + cw / 2, y + 18, { align: 'center' });
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7);
        doc.setTextColor(51, 65, 85);
        doc.text(normalizePdfText(c.s), cx + cw / 2, y + 24.5, { align: 'center' });
      });
      return h + 4;
    }

    case 'm5_yard_and_douala': {
      const h = 38;
      drawBoxTitle(
        t3(
          lang,
          'Plan visuel : Parc scierie (Zéro mélange) & Corridor RCA -> Douala',
          'Visual Blueprint: Sawmill Yard Segregation & CAR -> Douala Corridor',
          'Esquema visual: Parque de aserradero (Cero mezcla) y Corredor RCA -> Duala'
        ),
        h
      );
      const half = (width - 12) / 2;
      doc.setFillColor(236, 253, 245);
      doc.setDrawColor(5, 150, 105);
      doc.roundedRect(x + 4, y + 10, half, 24, 2, 2, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(6, 95, 70);
      doc.text(t3(lang, 'PARC A (UE) vs PARC B (QUARANTAINE)', 'YARD A (EU) vs. YARD B (QUARANTINE)', 'PATIO A (UE) vs. PATIO B (CUARENTENA)'), x + 4 + half / 2, y + 16, { align: 'center' });
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.text(normalizePdfText(t3(lang, '100 m3 grumes GPS -> 42 m3 (42%) OK\nPlafond FAO : +15 % max (48,3 m3)', '100 m3 GPS logs -> 42 m3 (42%) OK\nFAO Cap: +15% max (48.3 m3)', '100 m3 trozas GPS -> 42 m3 (42%) OK\nTope FAO: +15 % máx. (48,3 m3)')), x + 4 + half / 2, y + 22, { align: 'center' });

      const rx = x + 8 + half;
      doc.setFillColor(12, 41, 30);
      doc.roundedRect(rx, y + 10, half, 24, 2, 2, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(252, 211, 77);
      doc.text(normalizePdfText(t3(lang, 'CORRIDOR RCA -> CAMEROUN -> DOUALA', 'CAR -> CAMEROON -> DOUALA CORRIDOR', 'CORREDOR RCA -> CAMERÚN -> DUALA')), rx + half / 2, y + 16, { align: 'center' });
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.setTextColor(209, 250, 229);
      doc.text(normalizePdfText(t3(lang, 'Lettre voiture -> 5 Postes CEMAC (Arr. 00135)\nScellés intacts + Connaissement Douala', 'Waybill -> 5 CEMAC Posts (Order 00135)\nIntact seals + Douala Bill of Lading', 'Carta porte -> 5 Puestos CEMAC (Ord. 00135)\nPrecintos intactos + B/L Duala')), rx + half / 2, y + 22, { align: 'center' });
      return h + 4;
    }

    case 'm6_cites_gate': {
      const h = 32;
      drawBoxTitle(
        t3(
          lang,
          'Feu Rouge CITES Annexe II (Doussié, Padouk, Acajou, Assamela)',
          'CITES Appendix II Loading Gate (Doussié, Padouk, Khaya, Assamela)',
          'Semáforo Rojo CITES Apéndice II (Doussié, Padouk, Caoba, Assamela)'
        ),
        h
      );
      const steps = [
        { t: t3(lang, '1. Avis ACNP', '1. NDF (Non-Detriment)', '1. Dictamen DENP'), s: t3(lang, 'Scientifique', 'Scientific', 'Científico'), fin: false },
        { t: t3(lang, '2. Permis Export', '2. Export Permit', '2. Permiso Export'), s: t3(lang, 'Pays origine', 'Origin state', 'País origen'), fin: false },
        { t: t3(lang, '3. Permis Import UE', '3. EU Import', '3. Import UE'), s: t3(lang, '26-30 mois (BE)!', '26-30 mos (BE)!', '26-30 meses (BE)!'), fin: false },
        { t: t3(lang, '4. CHARGEMENT OK', '4. LOAD OK', '4. EMBARQUE OK'), s: t3(lang, 'Jamais avant #1-3', 'Never before #1-3', 'Nunca antes #1-3'), fin: true }
      ];
      const cw = (width - 20) / 4;
      steps.forEach((b, i) => {
        const cx = x + 4 + i * (cw + 4);
        doc.setFillColor(b.fin ? 12 : 255, b.fin ? 41 : 255, b.fin ? 30 : 255);
        doc.setDrawColor(b.fin ? 5 : 217, b.fin ? 150 : 119, b.fin ? 105 : 6);
        doc.roundedRect(cx, y + 10, cw, 18, 2, 2, 'FD');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.2);
        doc.setTextColor(b.fin ? 110 : 146, b.fin ? 231 : 64, b.fin ? 183 : 14);
        doc.text(normalizePdfText(b.t), cx + cw / 2, y + 17, { align: 'center' });
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(6.8);
        doc.setTextColor(b.fin ? 255 : 71, b.fin ? 255 : 85, b.fin ? 255 : 105);
        doc.text(normalizePdfText(b.s), cx + cw / 2, y + 23, { align: 'center' });
      });
      return h + 4;
    }

    case 'm7_hold_timeline': {
      const h = 36;
      drawBoxTitle(
        t3(
          lang,
          'Chrono controle douanier et regle anti-envoi en vrac',
          'Customs Hold Clock & Targeted Proof vs. File-Dump',
          'Reloj de retencion aduanera y regla contra envios masivos'
        ),
        h
      );
      doc.setFillColor(12, 41, 30);
      doc.roundedRect(x + 4, y + 9, width - 8, 10, 2, 2, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.2);
      doc.setTextColor(252, 211, 77);
      doc.text(
        normalizePdfText(
          t3(
            lang,
            'ALERTE (Art. 17/31)  ->  DÉLAI : 3 jours ouvrés (port) / 2 sem. (audit)  ->  MAINLEVÉE (preuve ciblée)',
            'TRIGGER (Art. 17/31)  ->  WINDOW: 3 Working Days (Port) / 2 Wks (Desk)  ->  RELEASE (targeted proof)',
            'DETONANTE (Art. 17/31)  ->  PLAZO: 3 días hábiles (puerto) / 2 sem.  ->  LEVANTE (prueba específica)'
          )
        ),
        x + width / 2,
        y + 15.2,
        { align: 'center' }
      );

      const hw = (width - 12) / 2;
      doc.setFillColor(254, 242, 242);
      doc.setDrawColor(220, 38, 38);
      doc.roundedRect(x + 4, y + 21, hw, 12, 2, 2, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.2);
      doc.setTextColor(153, 27, 27);
      doc.text(normalizePdfText(t3(lang, '[X] 450 Mo en vrac (non indexes) = REJETE', '[X] 450 MB Archive ("File-Dump") = FAILS', '[X] 450 MB sin ordenar (envio masivo) = FALLA')), x + 4 + hw / 2, y + 28, { align: 'center' });

      doc.setFillColor(236, 253, 245);
      doc.setDrawColor(5, 150, 105);
      doc.roundedRect(x + 8 + hw, y + 21, hw, 12, 2, 2, 'FD');
      doc.setTextColor(6, 95, 70);
      doc.text(normalizePdfText(t3(lang, '[OK] 3 Preuves indexées (< 6 Mo) = MAINLEVÉE', '[OK] 3 Indexed Proofs (< 6 MB) = CLEARED', '[OK] 3 Pruebas indexadas (< 6 MB) = LEVANTE')), x + 8 + hw + hw / 2, y + 28, { align: 'center' });
      return h + 4;
    }

    case 'm8_visual_folders': {
      const h = 34;
      drawBoxTitle(
        t3(
          lang,
          'Architecture standardisée du dossier acheteur (5 dossiers + fiche de garde 00)',
          'Standardized Buyer-Ready Data Pack Tree (5 Folders + Cover Sheet 00)',
          'Estructura estándar del paquete de datos (5 carpetas + portada 00)'
        ),
        h
      );
      const folders = [
        { c: '00', n: t3(lang, 'Fiche Garde\nPDF + JSON', 'Cover Sheet\nPDF + JSON', 'Portada\nPDF + JSON') },
        { c: '01', n: t3(lang, 'GeoJSON\n< 25 Mo', 'GeoJSON\n< 25 MB', 'GeoJSON\n< 25 MB') },
        { c: '02', n: t3(lang, 'Légalité\n8 Piliers', 'Legality\n8 Pillars', 'Legalidad\n8 Pilares') },
        { c: '03', n: t3(lang, 'Scierie &\nScellés', 'Mill Yield\n& Seals', 'Aserradero\ny Precintos') },
        { c: '04-05', n: t3(lang, 'CITES, Art.11\n& Certifs', 'CITES, Art.11\n& Certs', 'CITES, Art.11\ny Certif.') }
      ];
      const fw = (width - 20) / 5;
      folders.forEach((f, i) => {
        const fx = x + 4 + i * (fw + 3);
        doc.setFillColor(236, 253, 245);
        doc.setDrawColor(5, 150, 105);
        doc.roundedRect(fx, y + 10, fw, 20, 2, 2, 'FD');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.5);
        doc.setTextColor(12, 41, 30);
        doc.text(f.c, fx + fw / 2, y + 16, { align: 'center' });
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(6.8);
        doc.text(normalizePdfText(f.n), fx + fw / 2, y + 21.5, { align: 'center' });
      });
      return h + 4;
    }

    case 'm9_dds_tree': {
      const h = 38;
      drawBoxTitle(
        t3(
          lang,
          'Arbre de décision DDR & Fenêtre de 72 h',
          'DDS Grouping Decision Tree & 72h Edit Window',
          'Árbol de decisión DDD y Ventana de 72 h'
        ),
        h
      );
      const cols = [
        { t: t3(lang, '1. DDR UNIQUE', '1. SINGLE DDS', '1. DDD ÚNICA'), d: t3(lang, '1 conteneur · < 25 Mo', '1 container · < 25 MB', '1 cont. · < 25 MB'), fill: [255, 255, 255] as const, border: [5, 150, 105] as const },
        { t: t3(lang, '2. MULTI-LOTS', '2. MULTI-BATCH', '2. MULTILOTES'), d: t3(lang, 'Flux réguliers <= 12 mois', 'Repeat lots <= 12 mos', 'Flujos <= 12 meses'), fill: [239, 246, 255] as const, border: [37, 99, 235] as const },
        { t: '3. GROUP HEAD', d: t3(lang, '>25 Mo -> Membres GROUPED', '>25 MB -> Members GROUPED', '>25 MB -> Miembros GROUPED'), fill: [254, 243, 199] as const, border: [217, 119, 6] as const }
      ];
      const cw = (width - 16) / 3;
      cols.forEach((c, i) => {
        const cx = x + 4 + i * (cw + 4);
        doc.setFillColor(c.fill[0], c.fill[1], c.fill[2]);
        doc.setDrawColor(c.border[0], c.border[1], c.border[2]);
        doc.roundedRect(cx, y + 10, cw, 15, 2, 2, 'FD');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.5);
        doc.setTextColor(12, 41, 30);
        doc.text(normalizePdfText(c.t), cx + cw / 2, y + 16, { align: 'center' });
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(6.8);
        doc.text(normalizePdfText(c.d), cx + cw / 2, y + 21.5, { align: 'center' });
      });
      doc.setFillColor(12, 41, 30);
      doc.roundedRect(x + 4, y + 27, width - 8, 8, 1.5, 1.5, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.8);
      doc.setTextColor(252, 211, 77);
      doc.text(
        normalizePdfText(
          t3(
            lang,
            'Règle d’or : Dès que le N° de Référence passe en douane UE, la DDR est verrouillée à vie (même avant 72 h).',
            'Golden Rule: Once the Reference Number enters EU customs, the DDS locks permanently (even before 72h).',
            'Regla de oro: En cuanto el N.º de referencia entra en aduana UE, la DDD se bloquea de por vida (incluso antes de 72 h).'
          )
        ),
        x + width / 2,
        y + 32.2,
        { align: 'center' }
      );
      return h + 4;
    }

    case 'm10_traces_wireframe': {
      const h = 36;
      drawBoxTitle(
        t3(
          lang,
          'Aperçu TRACES-NT V3 (4 champs critiques annotés)',
          'TRACES-NT V3 Screen Preview (4 Critical Fields)',
          'Vista previa TRACES-NT V3 (4 campos críticos)'
        ),
        h
      );
      const fields = [
        { t: t3(lang, 'Champ 2 · Réf. interne', 'Field 2 · Internal Ref.', 'Campo 2 · Ref. interna'), v: 'CAR-SAPELLI-2026-01 (<=35, 0 space)' },
        { t: t3(lang, 'Champ 4 · Lieu d’activité', 'Field 4 · Place of Activity', 'Campo 4 · Lugar actividad'), v: t3(lang, 'BE (Entrée UE, jamais RCA)', 'BE (EU entry, never CAR)', 'BE (Entrada UE, nunca RCA)') },
        { t: t3(lang, 'Champ 5 · Masse nette', 'Field 5 · Net Mass', 'Campo 5 · Masa neta'), v: '22 400 kg (netWeight) · SH 4407' },
        { t: t3(lang, 'Champ 6 · Confidentialité', 'Field 6 · Privacy Flag', 'Campo 6 · Privacidad'), v: '[x] geoLocationConfidential = TRUE' }
      ];
      const fw = (width - 12) / 2;
      fields.forEach((f, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const fx = x + 4 + col * (fw + 4);
        const fy = y + 10 + row * 12;
        doc.setFillColor(240, 249, 255);
        doc.setDrawColor(125, 211, 252);
        doc.roundedRect(fx, fy, fw, 10.5, 1.5, 1.5, 'FD');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7);
        doc.setTextColor(7, 89, 133);
        doc.text(normalizePdfText(f.t), fx + 3, fy + 4.3);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(15, 23, 42);
        doc.text(normalizePdfText(f.v), fx + 3, fy + 8.5);
      });
      return h + 4;
    }

    case 'm11_contract_split': {
      const h = 34;
      drawBoxTitle(
        t3(
          lang,
          'Clauses Contractuelles : Toxiques vs Accord Équilibré + SCBFE',
          'Contract Clauses: Toxic vs. Balanced Deal + SCBFE',
          'Cláusulas Contractuales: Tóxicas vs. Acuerdo Equilibrado + SCBFE'
        ),
        h
      );
      const hw = (width - 12) / 2;
      doc.setFillColor(254, 242, 242);
      doc.setDrawColor(220, 38, 38);
      doc.roundedRect(x + 4, y + 10, hw, 20, 2, 2, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.3);
      doc.setTextColor(153, 27, 27);
      doc.text(normalizePdfText(t3(lang, '[X] Clauses toxiques à refuser', '[X] Toxic Clauses to Reject', '[X] Cláusulas tóxicas a rechazar')), x + 7, y + 15);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.8);
      doc.text(normalizePdfText(t3(lang, '* 100 % surestaries au vendeur\n* GPS public en aval / Compte TRACES en FOB', '* 100% port demurrage on seller\n* Open GPS polygons / TRACES under FOB', '* 100 % demoras al vendedor\n* GPS público aguas abajo / TRACES en FOB')), x + 7, y + 20.5);

      const rx = x + 8 + hw;
      doc.setFillColor(236, 253, 245);
      doc.setDrawColor(5, 150, 105);
      doc.roundedRect(rx, y + 10, hw, 20, 2, 2, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.3);
      doc.setTextColor(6, 95, 70);
      doc.text(normalizePdfText(t3(lang, '[OK] Accord équilibré + SCBFE', '[OK] Balanced Deal + SCBFE', '[OK] Acuerdo equilibrado + SCBFE')), rx + 3, y + 15);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.8);
      doc.text(normalizePdfText(t3(lang, '* Délai dossier 5-7 j + partage selon la faute\n* Cofinancement Art. 11(1) + PCG RCA 60/70 %', '* 5-7d Data Pack + fault-based hold split\n* Art. 11(1) co-funding + CAR 60/70% PCG', '* Plazo paquete 5-7 d + reparto por culpa\n* Cofinanciación Art. 11(1) + PCG RCA 60/70 %')), rx + 3, y + 20.5);
      return h + 4;
    }

    case 'm1_forest_vs_degradation': {
      const h = 30;
      drawBoxTitle(
        t3(
          lang,
          'Coupe selective durable vs Degradation interdite',
          'Sustainable Selective Logging vs. Banned Degradation',
          'Tala selectiva sostenible vs. Degradacion prohibida'
        ),
        h
      );
      const hw = (width - 12) / 2;
      doc.setFillColor(236, 253, 245);
      doc.setDrawColor(5, 150, 105);
      doc.roundedRect(x + 4, y + 10, hw, 16, 2, 2, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.2);
      doc.setTextColor(6, 95, 70);
      doc.text(normalizePdfText(t3(lang, '[OK] Coupe selective + plan regeneration', '[OK] Selective logging + regeneration plan', '[OK] Tala selectiva + plan regeneracion')), x + 7, y + 17);

      doc.setFillColor(254, 242, 242);
      doc.setDrawColor(220, 38, 38);
      doc.roundedRect(x + 8 + hw, y + 10, hw, 16, 2, 2, 'FD');
      doc.setTextColor(153, 27, 27);
      doc.text(normalizePdfText(t3(lang, '[X] Conversion / degradation post-2020', '[X] Post-2020 conversion / degradation', '[X] Conversion / degradacion post-2020')), x + 11 + hw, y + 17);
      return h + 4;
    }

    case 'm6_eight_pillars_house': {
      const h = 30;
      drawBoxTitle(
        t3(lang, 'Les 8 Piliers de Legalite Art. 2(40)', 'The 8 Art. 2(40) Legality Pillars', 'Los 8 Pilares de Legalidad Art. 2(40)'),
        h
      );
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.8);
      doc.setTextColor(15, 23, 42);
      doc.text(
        normalizePdfText(
          t3(
            lang,
            '1. Droits fonciers | 2. Environnement (EIES) | 3. Regeneration (*) | 4. Tiers\n5. Travail | 6. Droits humains | 7. CLIP / FPIC signe (*) | 8. Taxes & douanes (*)',
            '1. Land rights | 2. Environment (ESIA) | 3. Regeneration (*) | 4. Third parties\n5. Labour | 6. Human rights | 7. Signed FPIC (*) | 8. Tax & customs (*)',
            '1. Tierras | 2. Ambiente (EIA) | 3. Regeneracion (*) | 4. Terceros\n5. Laboral | 6. DDHH | 7. CLPI firmado (*) | 8. Tasas y aduanas (*)'
          )
        ),
        x + 5,
        y + 15
      );
      return h + 4;
    }

    case 'm12_five_gates_lock': {
      const h = 30;
      drawBoxTitle(
        t3(lang, 'Score Final : 40 % Audit-Assiste · 30 % GeoJSON Verrou Dur', 'Readiness: 40% Audit-Assisted · 30% Plot GeoJSON Hard Lock', 'Puntaje Final: 40 % Asistido · 30 % GeoJSON Candado Duro'),
        h
      );
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.8);
      doc.setTextColor(15, 23, 42);
      doc.text(
        normalizePdfText(
          t3(
            lang,
            '15% Role (M1-M3) | 30% GeoJSON [VERROU DUR] | 20% Scierie (CdC) | 20% Legalite (Audit) | 15% Dossier & DDR',
            '15% Role (M1-M3) | 30% GeoJSON [HARD LOCK] | 20% Mill (CoC) | 20% Legality (Audit) | 15% Data Pack & DDS',
            '15% Rol (M1-M3) | 30% GeoJSON [BLOQUEO DURO] | 20% Aserradero (CdC) | 20% Legalidad | 15% Paquete y DDD'
          )
        ),
        x + 5,
        y + 16
      );
      return h + 4;
    }

    default:
      return 0;
  }
}
