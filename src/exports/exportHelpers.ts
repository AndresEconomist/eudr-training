import { jsPDF } from 'jspdf';
import JSZip from 'jszip';
import type { ModuleLesson } from '../content/lessons/lessonTypes';
import { interpolateRuleTokens } from '../rules/rulesLoader';
import { drawModuleDiagramPdf, normalizePdfText as cleanDiagramText } from './pdfDiagrams';

function normalizePdfText(str: string): string {
  return cleanDiagramText(interpolateRuleTokens(str));
}

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN = 14;
const CONTENT_W = PAGE_W - MARGIN * 2; // 182 mm
const BOTTOM_LIMIT = PAGE_H - 18;

function addRunningFooters(doc: jsPDF, lang: 'fr' | 'en' | 'es'): void {
  const totalPages = doc.getNumberOfPages();
  const footerLeft =
    lang === 'fr'
      ? 'Groupe Banque mondiale · Umbrella Facility for Trade · Conservation 5 ans (Art. 12(5))'
      : lang === 'es'
        ? 'Grupo Banco Mundial · Umbrella Facility for Trade · Retencion 5 anos (Art. 12(5))'
        : 'World Bank Group · Umbrella Facility for Trade · 5-Year Retention (Art. 12(5))';
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setDrawColor(226, 223, 215);
    doc.setLineWidth(0.3);
    doc.line(MARGIN, PAGE_H - 13, PAGE_W - MARGIN, PAGE_H - 13);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(normalizePdfText(footerLeft), MARGIN, PAGE_H - 8.5);
    doc.setFont('helvetica', 'bold');
    doc.text(`${p} / ${totalPages}`, PAGE_W - MARGIN, PAGE_H - 8.5, { align: 'right' });
  }
}

function drawHeaderBanner(
  doc: jsPDF,
  badge: string,
  title: string,
  subtitle?: string
): number {
  doc.setFillColor(12, 41, 30); // #0C291E
  const titleLines = doc.splitTextToSize(normalizePdfText(title), CONTENT_W - 10) as string[];
  const subLines = subtitle
    ? (doc.splitTextToSize(normalizePdfText(subtitle), CONTENT_W - 10) as string[])
    : [];
  const bannerH = 14 + titleLines.length * 5.8 + (subLines.length > 0 ? subLines.length * 4.2 + 2 : 0);

  doc.rect(0, 0, PAGE_W, bannerH, 'F');
  doc.setFillColor(5, 150, 105); // #059669 accent strip
  doc.rect(0, bannerH, PAGE_W, 1.5, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(167, 243, 208);
  doc.text(normalizePdfText(badge.toUpperCase()), MARGIN, 8);

  doc.setFontSize(13.5);
  doc.setTextColor(255, 255, 255);
  let ty = 14.5;
  titleLines.forEach((line) => {
    doc.text(line, MARGIN, ty);
    ty += 5.8;
  });

  if (subLines.length > 0) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(209, 250, 229);
    subLines.forEach((line) => {
      doc.text(line, MARGIN, ty);
      ty += 4.2;
    });
  }

  return bannerH + 7;
}

function drawStyledTable(
  doc: jsPDF,
  headers: string[],
  rows: string[][],
  startY: number,
  caption?: string
): number {
  let y = startY;
  const colCount = Math.max(1, headers.length);
  const colW = CONTENT_W / colCount;
  const padX = 2.5;
  const padY = 2.5;

  if (caption) {
    if (y + 8 > BOTTOM_LIMIT) {
      doc.addPage();
      y = 16;
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(12, 41, 30);
    doc.text(normalizePdfText(caption), MARGIN, y);
    y += 4.5;
  }

  const drawTableHeader = () => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    const headerWrapped = headers.map((h) => doc.splitTextToSize(normalizePdfText(h), colW - padX * 2) as string[]);
    const maxLines = Math.max(...headerWrapped.map((w) => w.length), 1);
    const rowH = maxLines * 3.8 + padY * 2;
    if (y + rowH > BOTTOM_LIMIT) {
      doc.addPage();
      y = 16;
    }
    doc.setFillColor(12, 41, 30);
    doc.rect(MARGIN, y, CONTENT_W, rowH, 'F');
    doc.setTextColor(255, 255, 255);
    headerWrapped.forEach((lines, cIdx) => {
      lines.forEach((ln, lIdx) => {
        doc.text(ln, MARGIN + cIdx * colW + padX, y + padY + 3 + lIdx * 3.8);
      });
    });
    y += rowH;
  };

  drawTableHeader();

  rows.forEach((row, rIdx) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.6);
    const cellWrapped = headers.map((_, cIdx) =>
      doc.splitTextToSize(normalizePdfText(row[cIdx] ?? ''), colW - padX * 2) as string[]
    );
    const maxLines = Math.max(...cellWrapped.map((w) => w.length), 1);
    const rowH = maxLines * 3.7 + padY * 2;
    if (y + rowH > BOTTOM_LIMIT) {
      doc.addPage();
      y = 16;
      drawTableHeader();
    }
    if (rIdx % 2 === 1) {
      doc.setFillColor(251, 249, 245);
    } else {
      doc.setFillColor(255, 255, 255);
    }
    doc.setDrawColor(226, 223, 215);
    doc.setLineWidth(0.2);
    doc.rect(MARGIN, y, CONTENT_W, rowH, 'FD');

    doc.setTextColor(30, 41, 59);
    cellWrapped.forEach((lines, cIdx) => {
      doc.setFont('helvetica', cIdx === 0 ? 'bold' : 'normal');
      lines.forEach((ln, lIdx) => {
        doc.text(ln, MARGIN + cIdx * colW + padX, y + padY + 2.8 + lIdx * 3.7);
      });
    });
    y += rowH;
  });

  return y + 4;
}

export function generateModuleTechnicalNotePdf(
  moduleTitle: string,
  lesson: ModuleLesson,
  lang: 'fr' | 'en' | 'es'
): Blob {
  const isFr = lang === 'fr';
  const t3 = (fr: string, en: string, es: string) =>
    lang === 'fr' ? fr : lang === 'es' ? es : en;

  const doc = new jsPDF({ unit: 'mm', format: 'a4' });

  const ensureSpace = (needed: number, currentY: number): number => {
    if (currentY + needed > BOTTOM_LIMIT) {
      doc.addPage();
      return 16;
    }
    return currentY;
  };

  const writeWrapped = (
    text: string,
    x: number,
    y: number,
    maxWidth: number,
    fontSize: number,
    lineHeight: number,
    color: readonly [number, number, number] = [30, 41, 59],
    style: 'normal' | 'bold' | 'italic' = 'normal'
  ): number => {
    doc.setFont('helvetica', style);
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);
    const lines = doc.splitTextToSize(normalizePdfText(text), maxWidth) as string[];
    let cy = y;
    lines.forEach((ln) => {
      if (cy + lineHeight > BOTTOM_LIMIT) {
        doc.addPage();
        cy = 16;
      }
      doc.text(ln, x, cy);
      cy += lineHeight;
    });
    return cy;
  };

  let y = drawHeaderBanner(
    doc,
    t3(
      `Note Technique RDUE · Module ${lesson.moduleId}`,
      `EUDR Technical Note · Module ${lesson.moduleId}`,
      `Nota Tecnica EUDR · Modulo ${lesson.moduleId}`
    ),
    moduleTitle,
    isFr ? lesson.subtitleFr : lesson.subtitleEn
  );

  // Executive Summary Card
  const execText = normalizePdfText(isFr ? lesson.executiveSummaryFr : lesson.executiveSummaryEn);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  const execLines = doc.splitTextToSize(execText, CONTENT_W - 10) as string[];
  const execH = 11 + execLines.length * 4.2;
  y = ensureSpace(execH + 4, y);
  doc.setFillColor(251, 249, 245);
  doc.setDrawColor(226, 223, 215);
  doc.roundedRect(MARGIN, y, CONTENT_W, execH, 2.5, 2.5, 'FD');
  doc.setFillColor(12, 41, 30);
  doc.rect(MARGIN, y, 2, execH, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(12, 41, 30);
  doc.text(
    normalizePdfText(t3('RESUME EXECUTIF', 'EXECUTIVE SUMMARY', 'RESUMEN EJECUTIVO')),
    MARGIN + 5,
    y + 6
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.6);
  doc.setTextColor(30, 41, 59);
  execLines.forEach((ln, idx) => doc.text(ln, MARGIN + 5, y + 11 + idx * 4.2));
  y += execH + 4;

  // Story Context & Learning Goals Card
  const storyText = normalizePdfText(isFr ? lesson.storyBridgeFr : lesson.storyBridgeEn);
  const goals = isFr ? lesson.learningGoalsFr : lesson.learningGoalsEn;
  const storyLines = doc.splitTextToSize(storyText, CONTENT_W - 10) as string[];
  const goalLineGroups = goals.map((g, i) =>
    doc.splitTextToSize(`${i + 1}. ${normalizePdfText(g)}`, CONTENT_W - 12) as string[]
  );
  const goalsTotalLines = goalLineGroups.reduce((acc, g) => acc + g.length, 0);
  const goalsH = 14 + storyLines.length * 4.1 + goalsTotalLines * 3.9;
  y = ensureSpace(goalsH + 4, y);
  doc.setFillColor(236, 253, 245);
  doc.setDrawColor(167, 243, 208);
  doc.roundedRect(MARGIN, y, CONTENT_W, goalsH, 2.5, 2.5, 'FD');
  doc.setFillColor(5, 150, 105);
  doc.rect(MARGIN, y, 2, goalsH, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(6, 95, 70);
  doc.text(
    normalizePdfText(
      t3('CONTEXTE & OBJECTIFS PEDAGOGIQUES', 'STORY CONTEXT & LEARNING GOALS', 'CONTEXTO Y OBJETIVOS')
    ),
    MARGIN + 5,
    y + 6
  );
  let gy = y + 11;
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.3);
  doc.setTextColor(12, 41, 30);
  storyLines.forEach((ln) => {
    doc.text(ln, MARGIN + 5, gy);
    gy += 4.1;
  });
  gy += 1.5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.1);
  goalLineGroups.forEach((grp) => {
    grp.forEach((ln) => {
      doc.text(ln, MARGIN + 6, gy);
      gy += 3.9;
    });
  });
  y += goalsH + 6;

  // Chapters
  lesson.chapters.forEach((ch, idx) => {
    y = ensureSpace(24, y);

    // Chapter Header Strip
    doc.setFillColor(237, 234, 226);
    doc.roundedRect(MARGIN, y, CONTENT_W, 7, 1.5, 1.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(6, 95, 70);
    doc.text(
      normalizePdfText(
        `${t3('CHAPITRE', 'CHAPTER', 'CAPITULO')} ${idx + 1} / ${lesson.chapters.length}`
      ),
      MARGIN + 3,
      y + 4.8
    );
    if (ch.legalCitation) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.2);
      doc.setTextColor(71, 85, 105);
      doc.text(normalizePdfText(ch.legalCitation).slice(0, 75), PAGE_W - MARGIN - 3, y + 4.8, {
        align: 'right'
      });
    }
    y += 11;

    y = writeWrapped(
      isFr ? ch.titleFr : ch.titleEn,
      MARGIN,
      y,
      CONTENT_W,
      11.5,
      5.2,
      [12, 41, 30],
      'bold'
    );
    y += 2;

    // Visual Diagram
    if (ch.visualId) {
      y = ensureSpace(48, y);
      y += drawModuleDiagramPdf(doc, ch.visualId, lang, MARGIN, y, CONTENT_W);
    }

    // Paragraphs
    const paras = isFr ? ch.paragraphsFr : ch.paragraphsEn;
    paras.forEach((p) => {
      y = writeWrapped(p, MARGIN, y, CONTENT_W, 8.8, 4.3, [30, 41, 59], 'normal');
      y += 2;
    });

    // Key Points
    const kps = isFr ? ch.keyPointsFr : ch.keyPointsEn;
    if (kps && kps.length > 0) {
      kps.forEach((k) => {
        y = ensureSpace(6, y);
        doc.setFillColor(5, 150, 105);
        doc.circle(MARGIN + 2.5, y - 1, 0.9, 'F');
        y = writeWrapped(k, MARGIN + 6, y, CONTENT_W - 6, 8.5, 4.1, [12, 41, 30], 'normal');
        y += 1;
      });
      y += 2;
    }

    // Colored Horizontal Bar Chart
    if (ch.chart) {
      const barBlockH = 14 + ch.chart.bars.length * 10.5;
      y = ensureSpace(barBlockH, y);
      doc.setFillColor(251, 249, 245);
      doc.setDrawColor(226, 223, 215);
      doc.roundedRect(MARGIN, y, CONTENT_W, barBlockH, 2.5, 2.5, 'FD');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(12, 41, 30);
      doc.text(normalizePdfText(isFr ? ch.chart.titleFr : ch.chart.titleEn), MARGIN + 4, y + 5.5);

      let by = y + 10.5;
      const barX = MARGIN + 4;
      const barMaxW = CONTENT_W - 8;
      ch.chart.bars.forEach((b) => {
        const label = normalizePdfText(isFr ? b.labelFr : b.labelEn);
        const note = b.noteFr || b.noteEn ? normalizePdfText((isFr ? b.noteFr : b.noteEn) ?? '') : '';
        const valStr = normalizePdfText(b.valueDisplay) + (note ? ` (${note})` : '');
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.6);
        doc.setTextColor(30, 41, 59);
        doc.text(label, barX, by);
        doc.setFont('helvetica', 'bold');
        doc.text(valStr, PAGE_W - MARGIN - 4, by, { align: 'right' });

        // Track
        doc.setFillColor(226, 232, 240);
        doc.roundedRect(barX, by + 1.5, barMaxW, 3.2, 1, 1, 'F');

        // Fill by tone
        const toneColor: Record<string, readonly [number, number, number]> = {
          forest: [12, 41, 30],
          emerald: [5, 150, 105],
          amber: [217, 119, 6],
          red: [220, 38, 38],
          slate: [100, 116, 139]
        };
        const rgb = toneColor[b.tone] ?? toneColor.emerald;
        doc.setFillColor(rgb[0], rgb[1], rgb[2]);
        const fillW = Math.max(4, (Math.min(100, Math.max(0, b.percentWidth)) / 100) * barMaxW);
        doc.roundedRect(barX, by + 1.5, fillW, 3.2, 1, 1, 'F');

        by += 10;
      });

      doc.setFont('helvetica', 'italic');
      doc.setFontSize(6.8);
      doc.setTextColor(100, 116, 139);
      doc.text(normalizePdfText(ch.chart.sourceRef), barX, y + barBlockH - 2);
      y += barBlockH + 4;
    }

    // Styled Table
    if (ch.table) {
      const headers = isFr ? ch.table.headersFr : ch.table.headersEn;
      const rows = isFr ? ch.table.rowsFr : ch.table.rowsEn;
      const caption = ch.table.captionFr || ch.table.captionEn ? (isFr ? ch.table.captionFr : ch.table.captionEn) : undefined;
      y = drawStyledTable(doc, headers, rows, y, caption);
    }

    // Explorable / Scenario Outcomes
    if (ch.explorable) {
      y = ensureSpace(24, y);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.8);
      doc.setTextColor(12, 41, 30);
      doc.text(
        normalizePdfText(isFr ? ch.explorable.titleFr : ch.explorable.titleEn),
        MARGIN,
        y
      );
      y += 4.5;
      ch.explorable.states.forEach((st) => {
        const lbl = normalizePdfText(isFr ? st.labelFr : st.labelEn);
        const head = normalizePdfText(isFr ? st.headlineFr : st.headlineEn);
        const exp = normalizePdfText(isFr ? st.explanationFr : st.explanationEn);
        const expLines = doc.splitTextToSize(exp, CONTENT_W - 10) as string[];
        const cardH = 12 + expLines.length * 3.8;
        y = ensureSpace(cardH + 2, y);

        const palette =
          st.outcomeTone === 'success'
            ? { fill: [236, 253, 245] as const, border: [5, 150, 105] as const, text: [6, 95, 70] as const }
            : st.outcomeTone === 'warning'
              ? { fill: [254, 243, 199] as const, border: [217, 119, 6] as const, text: [146, 64, 14] as const }
              : { fill: [254, 242, 242] as const, border: [220, 38, 38] as const, text: [153, 27, 27] as const };

        doc.setFillColor(palette.fill[0], palette.fill[1], palette.fill[2]);
        doc.setDrawColor(palette.border[0], palette.border[1], palette.border[2]);
        doc.roundedRect(MARGIN, y, CONTENT_W, cardH, 2, 2, 'FD');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.6);
        doc.setTextColor(15, 23, 42);
        doc.text(`${t3('Scenario', 'Scenario', 'Escenario')}: ${lbl}`.slice(0, 105), MARGIN + 3.5, y + 4.8);
        doc.setTextColor(palette.text[0], palette.text[1], palette.text[2]);
        doc.text(head.slice(0, 105), MARGIN + 3.5, y + 9.2);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.5);
        doc.setTextColor(30, 41, 59);
        expLines.forEach((ln, li) => doc.text(ln, MARGIN + 3.5, y + 13.5 + li * 3.8));
        y += cardH + 2.5;
      });
      y += 2;
    }

    // Practitioner Voice Card
    if (ch.voice) {
      const qLines = doc.splitTextToSize(`"${normalizePdfText(isFr ? ch.voice.quoteFr : ch.voice.quoteEn)}"`, CONTENT_W - 12) as string[];
      const tkLines = doc.splitTextToSize(`${t3('A retenir :', 'Takeaway:', 'Clave:')} ${normalizePdfText(isFr ? ch.voice.takeawayFr : ch.voice.takeawayEn)}`, CONTENT_W - 12) as string[];
      const vH = 11 + qLines.length * 4 + tkLines.length * 3.8;
      y = ensureSpace(vH + 4, y);
      doc.setFillColor(251, 249, 245);
      doc.setDrawColor(226, 223, 215);
      doc.roundedRect(MARGIN, y, CONTENT_W, vH, 2, 2, 'FD');
      doc.setFillColor(217, 119, 6); // Amber stripe
      doc.rect(MARGIN, y, 2, vH, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(146, 64, 14);
      doc.text(
        normalizePdfText(`${t3('VOIX DU TERRAIN', 'VOICE FROM THE CHAIN', 'VOZ DEL TERRENO')} · ${isFr ? ch.voice.roleFr : ch.voice.roleEn}`),
        MARGIN + 5,
        y + 5.2
      );
      let vy = y + 9.8;
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(8.2);
      doc.setTextColor(30, 41, 59);
      qLines.forEach((ln) => {
        doc.text(ln, MARGIN + 5, vy);
        vy += 4;
      });
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.6);
      doc.setTextColor(12, 41, 30);
      tkLines.forEach((ln) => {
        doc.text(ln, MARGIN + 5, vy);
        vy += 3.8;
      });
      y += vH + 4;
    }

    // Callout Box
    if (ch.callout) {
      const bLines = doc.splitTextToSize(normalizePdfText(isFr ? ch.callout.bodyFr : ch.callout.bodyEn), CONTENT_W - 10) as string[];
      const cH = 10 + bLines.length * 4;
      y = ensureSpace(cH + 4, y);
      const isForest = ch.callout.variant === 'forest';
      if (isForest) {
        doc.setFillColor(12, 41, 30);
        doc.roundedRect(MARGIN, y, CONTENT_W, cH, 2, 2, 'F');
        doc.setTextColor(252, 211, 77);
      } else {
        doc.setFillColor(254, 243, 199);
        doc.setDrawColor(217, 119, 6);
        doc.roundedRect(MARGIN, y, CONTENT_W, cH, 2, 2, 'FD');
        doc.setTextColor(146, 64, 14);
      }
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.2);
      doc.text(normalizePdfText(isFr ? ch.callout.titleFr : ch.callout.titleEn), MARGIN + 4, y + 5.5);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(isForest ? 255 : 30, isForest ? 255 : 41, isForest ? 255 : 59);
      bLines.forEach((ln, li) => doc.text(ln, MARGIN + 4, y + 10 + li * 4));
      y += cH + 4;
    }

    // Deep Dive
    if (ch.deepDive) {
      y = ensureSpace(18, y);
      doc.setFillColor(248, 250, 252);
      doc.setDrawColor(203, 213, 225);
      doc.roundedRect(MARGIN, y, CONTENT_W, 7.5, 1.5, 1.5, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.3);
      doc.setTextColor(12, 41, 30);
      doc.text(
        normalizePdfText(`${t3('APPROFONDISSEMENT', 'DEEP DIVE', 'PROFUNDIZACION')}: ${isFr ? ch.deepDive.titleFr : ch.deepDive.titleEn}`),
        MARGIN + 3.5,
        y + 5.1
      );
      y += 10.5;
      (isFr ? ch.deepDive.paragraphsFr : ch.deepDive.paragraphsEn).forEach((dp) => {
        y = writeWrapped(dp, MARGIN + 2, y, CONTENT_W - 4, 8.3, 4, [51, 65, 85], 'normal');
        y += 1.5;
      });
      if (ch.deepDive.table) {
        const dh = isFr ? ch.deepDive.table.headersFr : ch.deepDive.table.headersEn;
        const dr = isFr ? ch.deepDive.table.rowsFr : ch.deepDive.table.rowsEn;
        y = drawStyledTable(doc, dh, dr, y);
      }
      y += 2;
    }

    // Quick Check Decision Exercise
    if (ch.quickCheck) {
      const qLines = doc.splitTextToSize(normalizePdfText(isFr ? ch.quickCheck.questionFr : ch.quickCheck.questionEn), CONTENT_W - 10) as string[];
      const optLines = ch.quickCheck.options.map((o) =>
        doc.splitTextToSize(
          `${o.isCorrect ? '[OK]' : '[ ]'} ${o.id}. ${normalizePdfText(isFr ? o.labelFr : o.labelEn)}`,
          CONTENT_W - 12
        ) as string[]
      );
      const expLines = doc.splitTextToSize(
        `${t3('Decryptage :', 'Debrief:', 'Analisis:')} ${normalizePdfText(isFr ? ch.quickCheck.explanationFr : ch.quickCheck.explanationEn)}`,
        CONTENT_W - 10
      ) as string[];
      const totalOptLines = optLines.reduce((a, b) => a + b.length, 0);
      const qcH = 14 + qLines.length * 4 + totalOptLines * 3.8 + expLines.length * 3.8;
      y = ensureSpace(qcH + 4, y);
      doc.setFillColor(240, 249, 255);
      doc.setDrawColor(125, 211, 252);
      doc.roundedRect(MARGIN, y, CONTENT_W, qcH, 2.5, 2.5, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.2);
      doc.setTextColor(7, 89, 133);
      doc.text(
        normalizePdfText(
          (ch.quickCheck.personaFr || ch.quickCheck.personaEn
            ? isFr
              ? ch.quickCheck.personaFr
              : ch.quickCheck.personaEn
            : t3('MISE EN SITUATION', 'FIELD DECISION CHECK', 'CASO PRACTICO')) ?? ''
        ),
        MARGIN + 4,
        y + 5.5
      );
      let qy = y + 10;
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(8);
      doc.setTextColor(15, 23, 42);
      qLines.forEach((ln) => {
        doc.text(ln, MARGIN + 4, qy);
        qy += 4;
      });
      optLines.forEach((grp, oi) => {
        const isCorrect = ch.quickCheck!.options[oi].isCorrect;
        doc.setFont('helvetica', isCorrect ? 'bold' : 'normal');
        doc.setFontSize(7.6);
        doc.setTextColor(isCorrect ? 6 : 71, isCorrect ? 95 : 85, isCorrect ? 70 : 105);
        grp.forEach((ln) => {
          doc.text(ln, MARGIN + 5, qy);
          qy += 3.8;
        });
      });
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.6);
      doc.setTextColor(12, 41, 30);
      expLines.forEach((ln) => {
        doc.text(ln, MARGIN + 4, qy);
        qy += 3.8;
      });
      y += qcH + 5;
    }
  });

  // Key Operational Takeaways
  const takeaways = isFr ? lesson.takeawaysFr : lesson.takeawaysEn;
  const tkGroups = takeaways.map((tk, i) =>
    doc.splitTextToSize(`${i + 1}. ${normalizePdfText(tk)}`, CONTENT_W - 10) as string[]
  );
  const tkH = 11 + tkGroups.reduce((a, b) => a + b.length, 0) * 4.2;
  y = ensureSpace(tkH + 4, y);
  doc.setFillColor(236, 253, 245);
  doc.setDrawColor(5, 150, 105);
  doc.roundedRect(MARGIN, y, CONTENT_W, tkH, 2.5, 2.5, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.8);
  doc.setTextColor(6, 95, 70);
  doc.text(
    normalizePdfText(t3('POINTS CLES A RETENIR', 'KEY OPERATIONAL TAKEAWAYS', 'PUNTOS CLAVE A RECORDAR')),
    MARGIN + 4,
    y + 6
  );
  let tky = y + 11;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.3);
  doc.setTextColor(12, 41, 30);
  tkGroups.forEach((grp) => {
    grp.forEach((ln) => {
      doc.text(ln, MARGIN + 4, tky);
      tky += 4.2;
    });
  });
  y += tkH + 6;

  // References
  y = ensureSpace(16, y);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(12, 41, 30);
  doc.text(
    normalizePdfText(t3('References & Sources officielles', 'References & Source Attribution', 'Referencias y fuentes oficiales')),
    MARGIN,
    y
  );
  y += 5;
  lesson.references.forEach((r, i) => {
    y = writeWrapped(`[${i + 1}] ${r}`, MARGIN, y, CONTENT_W, 7.5, 3.6, [71, 85, 105], 'normal');
    y += 1;
  });

  addRunningFooters(doc, lang);

  const filename = `EUDR_Module_${String(lesson.moduleId).padStart(2, '0')}_${t3(
    'Note_Technique',
    'Technical_Note',
    'Nota_Tecnica'
  )}_${lang.toUpperCase()}.pdf`;

  const blob = doc.output('blob');
  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    triggerBlobDownload(blob, filename);
  }
  return blob;
}

export function sanitizeEudrFilename(original: string, batchId: string, prefix?: string): string {
  const dotIdx = original.lastIndexOf('.');
  const ext = dotIdx > 0 ? original.slice(dotIdx).toLowerCase() : '.pdf';
  const base = (dotIdx > 0 ? original.slice(0, dotIdx) : original)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  const parts = [batchId, prefix, base].filter(Boolean);
  return `${parts.join('_')}${ext}`;
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  if (typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') {
    return;
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function generateBilingualPdf(
  title: string,
  sections: Array<{ heading: string; lines: string[] }>,
  filename: string
): Blob {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  let y = drawHeaderBanner(
    doc,
    `EUDR Congo Basin SMEs · ${new Date().toISOString().slice(0, 10)}`,
    title
  );

  for (const sec of sections) {
    const wrappedGroups = sec.lines.map((line) =>
      doc.splitTextToSize(normalizePdfText(line), CONTENT_W - 10) as string[]
    );
    const totalLines = wrappedGroups.reduce((acc, g) => acc + g.length, 0);
    const estH = 11 + totalLines * 4.3;

    if (y + Math.min(estH, 45) > BOTTOM_LIMIT) {
      doc.addPage();
      y = 16;
    }

    doc.setFillColor(251, 249, 245);
    doc.setDrawColor(226, 223, 215);
    if (y + estH <= BOTTOM_LIMIT) {
      doc.roundedRect(MARGIN, y, CONTENT_W, estH, 2.5, 2.5, 'FD');
      doc.setFillColor(5, 150, 105);
      doc.rect(MARGIN, y, 2, estH, 'F');
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(12, 41, 30);
    doc.text(normalizePdfText(sec.heading), MARGIN + 5, y + 6);
    y += 10.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(30, 41, 59);
    for (const grp of wrappedGroups) {
      for (const w of grp) {
        if (y > BOTTOM_LIMIT) {
          doc.addPage();
          y = 16;
        }
        doc.text(w, MARGIN + 5, y);
        y += 4.3;
      }
    }
    y += 5;
  }

  addRunningFooters(doc, 'en');

  const blob = doc.output('blob');
  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    triggerBlobDownload(blob, filename);
  }
  return blob;
}

export async function generateDataPackZip(params: {
  rootFolderName: string;
  coverSheetJson: object;
  coverSheetPdfBlob: Blob;
  geoJsonText?: string;
  geoJsonFilename?: string;
  indexedFiles: Array<{ folder: string; sanitizedName: string; contentText?: string }>;
  includeTransitFolder: boolean;
  includeCitesFolder: boolean;
}): Promise<Blob> {
  const zip = new JSZip();
  const root = zip.folder(params.rootFolderName)!;

  root.file('00_Batch_Cover_Sheet.json', JSON.stringify(params.coverSheetJson, null, 2));
  root.file('00_Batch_Cover_Sheet.pdf', params.coverSheetPdfBlob);

  const f1 = root.folder('01_Geolocation_GeoJSON')!;
  if (params.geoJsonText && params.geoJsonFilename) {
    f1.file(params.geoJsonFilename, params.geoJsonText);
  }

  root.folder('02_Legality_8_Pillars');
  if (params.includeTransitFolder) {
    root.folder('03_CoC_Volume_and_Transit');
  }
  if (params.includeCitesFolder) {
    root.folder('04_CITES_and_Mitigation');
  } else {
    root.folder('04_Mitigation');
  }
  root.folder('05_Certification_Supporting');

  for (const item of params.indexedFiles) {
    const folder = root.folder(item.folder);
    if (folder) {
      folder.file(
        item.sanitizedName,
        item.contentText ?? `Indexed EUDR evidence placeholder: ${item.sanitizedName}`
      );
    }
  }

  const blob = await zip.generateAsync({ type: 'blob' });
  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    triggerBlobDownload(blob, `${params.rootFolderName}.zip`);
  }
  return blob;
}
