import { Course } from '../types';

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(/\s+/);
  let line = '';
  let currY = y;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && line) {
      ctx.fillText(line, x, currY);
      line = words[i];
      currY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currY);
    currY += lineHeight;
  }
  return currY;
}

function buildPdfFromJpeg(jpegBytes: Uint8Array, imgW: number, imgH: number): Blob {
  // A4 in points: 595.28 x 841.89
  const pageW = 595;
  const pageH = 842;
  const enc = new TextEncoder();
  const chunks: Uint8Array[] = [];
  const offsets: number[] = [0];
  let byteLen = 0;

  const pushStr = (s: string) => {
    const b = enc.encode(s);
    chunks.push(b);
    byteLen += b.length;
  };
  const pushBytes = (b: Uint8Array) => {
    chunks.push(b);
    byteLen += b.length;
  };

  pushStr('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');

  // 1: Catalog
  offsets.push(byteLen);
  pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  // 2: Pages
  offsets.push(byteLen);
  pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

  // 3: Page
  offsets.push(byteLen);
  pushStr(
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`
  );

  // 4: Image XObject (JPEG /DCTDecode)
  offsets.push(byteLen);
  pushStr(
    `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${imgW} /Height ${imgH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
  );
  pushBytes(jpegBytes);
  pushStr('\nendstream\nendobj\n');

  // 5: Content stream
  const contentStr = `q\n${pageW} 0 0 ${pageH} 0 0 cm\n/Im0 Do\nQ\n`;
  offsets.push(byteLen);
  pushStr(`5 0 obj\n<< /Length ${contentStr.length} >>\nstream\n${contentStr}endstream\nendobj\n`);

  const xrefOffset = byteLen;
  pushStr(`xref\n0 ${offsets.length}\n`);
  pushStr('0000000000 65535 f \n');
  for (let i = 1; i < offsets.length; i++) {
    pushStr(String(offsets[i]).padStart(10, '0') + ' 00000 n \n');
  }
  pushStr(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);

  return new Blob(chunks as unknown as BlobPart[], { type: 'application/pdf' });
}

export function downloadCourseSyllabusPdf(course: Partial<Course>, lang: 'en' | 'mr'): void {
  const W = 1240;
  const H = 1754;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Background
  ctx.fillStyle = '#FAF7F2';
  ctx.fillRect(0, 0, W, H);

  // Top Header Banner
  ctx.fillStyle = '#651728';
  ctx.fillRect(0, 0, W, 190);
  ctx.fillStyle = '#D49622';
  ctx.fillRect(0, 190, W, 8);

  ctx.fillStyle = '#F8EFD3';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText(
    lang === 'mr' ? 'सुरवाणी ज्ञानमंदिर, ठाणे (स्था. १९५८)' : 'SURAWANEE DNYANMANDIR, THANE (EST. 1958)',
    70,
    65
  );

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 40px Georgia, serif';
  const title = (lang === 'mr' ? course.titleMr : course.titleEn) || course.titleEn || 'Course Syllabus';
  ctx.fillText(title, 70, 122);

  ctx.fillStyle = '#FDE68A';
  ctx.font = '20px sans-serif';
  ctx.fillText(
    `${course.duration || ''}  |  ${course.mode || ''}  |  ${course.fee || ''}`,
    70,
    162
  );

  let y = 255;
  const margin = 70;
  const maxW = W - margin * 2;

  // Overview Section
  ctx.fillStyle = '#C85413';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText(lang === 'mr' ? 'अभ्यासक्रम परिचय (Overview)' : 'COURSE OVERVIEW', margin, y);
  y += 36;

  ctx.fillStyle = '#221D18';
  ctx.font = '22px sans-serif';
  const desc = (lang === 'mr' ? course.descriptionMr : course.descriptionEn) || course.descriptionEn || '';
  y = wrapText(ctx, desc, margin, y, maxW, 32);
  y += 28;

  // Learning Outcomes
  if (course.learningOutcomes && course.learningOutcomes.length > 0) {
    ctx.fillStyle = '#C85413';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(lang === 'mr' ? 'अभ्यासक्रमाची उद्दिष्टे (Outcomes)' : 'KEY LEARNING OUTCOMES', margin, y);
    y += 36;

    ctx.fillStyle = '#221D18';
    ctx.font = '21px sans-serif';
    for (const outcome of course.learningOutcomes) {
      y = wrapText(ctx, `•  ${outcome}`, margin + 10, y, maxW - 10, 30);
      y += 8;
    }
    y += 20;
  }

  // Modules & Topics
  if (course.modules && course.modules.length > 0) {
    ctx.fillStyle = '#C85413';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(lang === 'mr' ? 'अभ्यासक्रम घटक व विषय (Syllabus Modules)' : 'SYLLABUS MODULES & TOPICS', margin, y);
    y += 38;

    for (const mod of course.modules) {
      if (y > H - 200) break;
      ctx.fillStyle = '#651728';
      ctx.font = 'bold 22px sans-serif';
      const modTitle = (lang === 'mr' ? mod.titleMr : mod.titleEn) || mod.titleEn;
      y = wrapText(ctx, `${modTitle} (${mod.duration || ''})`, margin, y, maxW, 30);

      ctx.fillStyle = '#4A433B';
      ctx.font = '20px sans-serif';
      for (const topic of mod.topics || []) {
        if (y > H - 170) break;
        y = wrapText(ctx, `   - ${topic}`, margin + 12, y, maxW - 12, 28);
      }
      y += 16;
    }
  }

  // Footer
  ctx.fillStyle = '#EFE8DA';
  ctx.fillRect(0, H - 120, W, 120);
  ctx.fillStyle = '#651728';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText('Surawanee Dnyanmandir — Reg. No. E-225 Thane', margin, H - 72);
  ctx.fillStyle = '#5C5348';
  ctx.font = '18px sans-serif';
  ctx.fillText('3rd Floor, Padma Niwas, Ram Maruti Cross Lane, Naupada, Thane (W) 400602 | +91 99672 21246 | info@surawanee.org', margin, H - 40);

  const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
  const base64 = dataUrl.split(',')[1];
  const binStr = atob(base64);
  const bytes = new Uint8Array(binStr.length);
  for (let i = 0; i < binStr.length; i++) {
    bytes[i] = binStr.charCodeAt(i);
  }

  const pdfBlob = buildPdfFromJpeg(bytes, W, H);
  const url = URL.createObjectURL(pdfBlob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Surawanee-${course.id || 'course'}-Syllabus.pdf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
