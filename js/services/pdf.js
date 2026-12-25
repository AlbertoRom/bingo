/** Dibuja los cartones en un PDF A4 con jsPDF. Todas las medidas están en milímetros. */

import { DEFAULT_TITLE } from '../config.js';

const PAGE = { width: 210, height: 297 };
const EMPTY_CELL_GRAY = [222, 222, 222];

export const isPdfReady = () => Boolean(window.jspdf);

function getLayout(perPage) {
  const isSmall = perPage === 8;
  const columns = isSmall ? 2 : 1;
  const rows = perPage / columns;
  const slot = { width: PAGE.width / columns, height: PAGE.height / rows };
  const margin = isSmall ? 6 : 10;
  const header = isSmall ? 8 : 11;
  const width = slot.width - 2 * margin;
  const cellWidth = width / 9;
  const cellHeight = Math.min(cellWidth * 1.15, (slot.height - 2 * margin - header) / 3);

  return {
    columns, rows, slot, margin, header, width, cellWidth, cellHeight,
    height: header + 3 * cellHeight,
    titleSize: isSmall ? 10 : 15,
  };
}

/** Versión clara del color, para las casillas vacías. */
function lighten(rgb) {
  const isBlack = rgb.every((value) => value === 0);
  return isBlack ? EMPTY_CELL_GRAY : rgb.map((value) => Math.round(value + (255 - value) * 0.82));
}

function drawCutLines(pdf, { columns, rows, slot }) {
  pdf.setLineDashPattern([2, 2], 0);
  pdf.setDrawColor(170);
  pdf.setLineWidth(0.2);
  for (let row = 1; row < rows; row++) pdf.line(0, row * slot.height, PAGE.width, row * slot.height);
  for (let col = 1; col < columns; col++) pdf.line(col * slot.width, 0, col * slot.width, PAGE.height);
  pdf.setLineDashPattern([], 0);
}

function drawCard(pdf, card, position, layout, { title, color }) {
  const { columns, slot, margin, header, width, height, cellWidth, cellHeight, titleSize } = layout;
  const x = (position % columns) * slot.width + margin;
  const y = Math.floor(position / columns) * slot.height + (slot.height - height) / 2;
  const centered = { align: 'center', baseline: 'middle' };
  const emptyColor = lighten(color);

  pdf.setFont('helvetica', 'bold');
  pdf.setFillColor(...color);
  pdf.rect(x, y, width, header, 'F');
  pdf.setTextColor(255);
  pdf.setFontSize(titleSize);
  pdf.text(title || DEFAULT_TITLE, x + width / 2, y + header / 2, centered);

  pdf.setDrawColor(...color);
  pdf.setLineWidth(0.35);
  pdf.setTextColor(20);
  pdf.setFontSize(Math.min(cellWidth, cellHeight) * 1.75);
  card.forEach((row, rowIndex) => row.forEach((number, columnIndex) => {
    const cellX = x + columnIndex * cellWidth;
    const cellY = y + header + rowIndex * cellHeight;
    pdf.setFillColor(...(number ? [255, 255, 255] : emptyColor));
    pdf.rect(cellX, cellY, cellWidth, cellHeight, 'FD');
    if (number) pdf.text(String(number), cellX + cellWidth / 2, cellY + cellHeight / 2, centered);
  }));

  pdf.setLineWidth(0.9);
  pdf.rect(x, y, width, height);
}

/** Devuelve el PDF como Blob. */
export function createCardsPdf(cards, { title, color, perPage }) {
  const pdf = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4' });
  const layout = getLayout(perPage);

  cards.forEach((card, index) => {
    const position = index % perPage;
    if (position === 0) {
      if (index > 0) pdf.addPage();
      drawCutLines(pdf, layout);
    }
    drawCard(pdf, card, position, layout, { title, color });
  });
  return pdf.output('blob');
}
