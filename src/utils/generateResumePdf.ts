import { CERTIFICATIONS, EDUCATION, PROJECTS, SKILLS } from '../data/portfolioData';

function escapePdfText(input: string): string {
  return input
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, '-');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    if (!currentLine) {
      currentLine = word;
    } else if (currentLine.length + 1 + word.length <= maxChars) {
      currentLine += ` ${word}`;
    } else {
      lines.push(currentLine);
      currentLine = word;
    }
  }

  if (currentLine) {
    lines.push(currentLine);
  }

  return lines.length > 0 ? lines : [''];
}

interface PdfLine {
  text: string;
  fontSize: number;
  bold?: boolean;
  spacingBefore?: number;
}

function buildResumeLines(): PdfLine[] {
  const lines: PdfLine[] = [
    { text: 'B.Tech Artificial Intelligence & Machine Learning', fontSize: 18, bold: true },
    {
      text: `${EDUCATION.yearOfStudy} | ${EDUCATION.institution}, ${EDUCATION.location}`,
      fontSize: 11,
      spacingBefore: 6,
    },
    { text: 'EDUCATION', fontSize: 12, bold: true, spacingBefore: 18 },
    { text: EDUCATION.degree, fontSize: 11, bold: true, spacingBefore: 8 },
    { text: `${EDUCATION.institution}, ${EDUCATION.location}`, fontSize: 10, spacingBefore: 4 },
    {
      text: `Expected Graduation: ${EDUCATION.expectedGraduation}`,
      fontSize: 10,
      spacingBefore: 4,
    },
    {
      text: `Coursework: ${EDUCATION.coursework.join(', ')}`,
      fontSize: 9.5,
      spacingBefore: 4,
    },
    { text: 'TECHNICAL SKILLS', fontSize: 12, bold: true, spacingBefore: 18 },
    {
      text: SKILLS.map((skill) => skill.name).join('  |  '),
      fontSize: 10,
      spacingBefore: 8,
    },
    { text: 'PROJECTS', fontSize: 12, bold: true, spacingBefore: 18 },
  ];

  for (const project of PROJECTS) {
    lines.push({
      text: `- ${project.title} (${project.category})`,
      fontSize: 10.5,
      bold: true,
      spacingBefore: 8,
    });
    lines.push({
      text: `  ${project.summary}`,
      fontSize: 9.5,
      spacingBefore: 3,
    });
    lines.push({
      text: `  Tech: ${project.techStack.join(', ')}`,
      fontSize: 9,
      spacingBefore: 2,
    });
  }

  lines.push({ text: 'CERTIFICATIONS', fontSize: 12, bold: true, spacingBefore: 18 });

  for (const cert of CERTIFICATIONS) {
    lines.push({
      text: `- ${cert.title} - ${cert.issuer} (${cert.domain})`,
      fontSize: 10,
      spacingBefore: 8,
    });
  }

  return lines;
}

function generatePdfBytes(): Uint8Array {
  const lines = buildResumeLines();
  const commands: string[] = [];

  let cursorY = 740;
  const leftMargin = 54;
  const bottomMargin = 54;

  // Header accent rule
  commands.push('0.31 0.27 0.90 RG');
  commands.push('2 w');
  commands.push(`${leftMargin} 762 m 558 762 l S`);

  for (const line of lines) {
    const maxChars = Math.floor(490 / (line.fontSize * 0.52));
    const wrapped = wrapText(line.text, maxChars);
    cursorY -= line.spacingBefore ?? 0;

    for (const segment of wrapped) {
      if (cursorY < bottomMargin) break;
      const fontRef = line.bold ? '/F2' : '/F1';
      commands.push('BT');
      commands.push(`${fontRef} ${line.fontSize} Tf`);
      commands.push('0.10 0.11 0.16 rg');
      commands.push(`1 0 0 1 ${leftMargin} ${cursorY} Tm`);
      commands.push(`(${escapePdfText(segment)}) Tj`);
      commands.push('ET');
      cursorY -= line.fontSize + 4;
    }
  }

  const streamContent = commands.join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new TextEncoder().encode(pdf);
}

export function downloadResumePdf(): void {
  const bytes = generatePdfBytes();
  const blob = new Blob([bytes.buffer as ArrayBuffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'BTech_AIML_Student_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
