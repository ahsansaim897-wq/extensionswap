import { audioBufferToWav } from './converters/audioConverter';
import * as UTIFModule from 'utif';
import { jsPDF } from 'jspdf';

const UTIF: typeof import('utif') = (UTIFModule as any).default || UTIFModule;

// Create a rich test JPEG file
export async function createSampleJpg(): Promise<File> {
  const canvas = document.createElement('canvas');
  canvas.width = 800;
  canvas.height = 600;
  const ctx = canvas.getContext('2d')!;

  // Sunset sky gradient
  const grad = ctx.createLinearGradient(0, 0, 0, 600);
  grad.addColorStop(0, '#0f172a');
  grad.addColorStop(0.5, '#3b82f6');
  grad.addColorStop(0.8, '#f59e0b');
  grad.addColorStop(1, '#ef4444');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 800, 600);

  // Glowing sun
  ctx.beginPath();
  ctx.arc(400, 420, 90, 0, Math.PI * 2);
  ctx.fillStyle = '#fef08a';
  ctx.shadowColor = '#fbbf24';
  ctx.shadowBlur = 40;
  ctx.fill();
  ctx.shadowBlur = 0;

  // Mountain silhouettes
  ctx.beginPath();
  ctx.moveTo(0, 600);
  ctx.lineTo(150, 400);
  ctx.lineTo(350, 520);
  ctx.lineTo(550, 360);
  ctx.lineTo(720, 480);
  ctx.lineTo(800, 430);
  ctx.lineTo(800, 600);
  ctx.closePath();
  ctx.fillStyle = '#090d16';
  ctx.fill();

  // Typography badge
  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.font = 'bold 32px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Sample Sunset Landscape', 400, 100);

  ctx.font = '18px sans-serif';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
  ctx.fillText('800x600 High Definition JPG Test File', 400, 140);

  const blob = await new Promise<Blob>((res) => canvas.toBlob((b) => res(b!), 'image/jpeg', 0.95));
  return new File([blob], 'sample_sunset.jpg', { type: 'image/jpeg' });
}

// Create a transparent PNG file
export async function createSamplePng(): Promise<File> {
  const canvas = document.createElement('canvas');
  canvas.width = 500;
  canvas.height = 500;
  const ctx = canvas.getContext('2d')!;

  ctx.beginPath();
  ctx.arc(250, 250, 180, 0, Math.PI * 2);
  ctx.fillStyle = '#6366f1';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(250, 250, 150, 0, Math.PI * 2);
  ctx.fillStyle = '#4f46e5';
  ctx.fill();

  // Draw star / sparkle shape
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 120px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('✦', 250, 250);

  ctx.font = 'bold 22px sans-serif';
  ctx.fillText('TRANSPARENT PNG', 250, 340);

  const blob = await new Promise<Blob>((res) => canvas.toBlob((b) => res(b!), 'image/png'));
  return new File([blob], 'sample_badge_transparent.png', { type: 'image/png' });
}

// Create a sample SVG vector illustration
export function createSampleSvg(): File {
  const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="600" height="400">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#312e81"/>
      <stop offset="100%" stop-color="#1e1b4b"/>
    </linearGradient>
    <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#06b6d4"/>
      <stop offset="100%" stop-color="#3b82f6"/>
    </linearGradient>
  </defs>
  <rect width="600" height="400" rx="20" fill="url(#bgGrad)"/>
  <circle cx="300" cy="180" r="90" fill="none" stroke="url(#accentGrad)" stroke-width="8" stroke-dasharray="12 6"/>
  <circle cx="300" cy="180" r="60" fill="#3b82f6" fill-opacity="0.2"/>
  <polygon points="300,130 330,210 270,210" fill="#38bdf8"/>
  <text x="300" y="320" font-family="system-ui, sans-serif" font-size="24" font-weight="bold" fill="#ffffff" text-anchor="middle">Scalable Vector Graphics (.SVG)</text>
  <text x="300" y="350" font-family="system-ui, sans-serif" font-size="14" fill="#94a3b8" text-anchor="middle">Pure XML Vector Geometry</text>
</svg>`;
  const blob = new Blob([svgContent], { type: 'image/svg+xml' });
  return new File([blob], 'sample_vector_graphic.svg', { type: 'image/svg+xml' });
}

// Create a sample TIFF file
export function createSampleTiff(): File {
  const width = 200;
  const height = 200;
  const rgba = new Uint8Array(width * height * 4);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      rgba[idx] = Math.floor((x / width) * 255); // Red
      rgba[idx + 1] = Math.floor((y / height) * 255); // Green
      rgba[idx + 2] = 180; // Blue
      rgba[idx + 3] = 255; // Alpha
    }
  }

  const tiffBuffer = UTIF.encodeImage(rgba, width, height);
  const blob = new Blob([new Uint8Array(tiffBuffer)], { type: 'image/tiff' });
  return new File([blob], 'sample_graphic.tiff', { type: 'image/tiff' });
}

// Create a sample Base64 Data URI file
export function createSampleBase64(): File {
  // Simple 2x2 red-blue dot base64 png
  const sampleBase64 =
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAYAAABytg0kAAAAFElEQVQIW2P8z/D/PwMDAwMDEwMAEQQC/4uY9vEAAAAASUVORK5CYII=';
  const blob = new Blob([sampleBase64], { type: 'text/plain' });
  return new File([blob], 'sample_encoded_image.base64', { type: 'text/plain' });
}

// Create a sample PDF file
export function createSamplePdf(): File {
  const pdf = new jsPDF();
  pdf.setFontSize(22);
  pdf.text('Sample PDF Document', 20, 30);
  pdf.setFontSize(13);
  pdf.text('This PDF document can be rendered into high-definition JPG, PNG,', 20, 50);
  pdf.text('WEBP, SVG, TIFF, or Base64 images directly inside your browser.', 20, 60);

  pdf.setFillColor(79, 70, 229);
  pdf.rect(20, 80, 170, 40, 'F');
  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(16);
  pdf.text('ExtensionSwap PDF Page Conversion', 30, 105);

  const pdfBlob = new Blob([pdf.output('arraybuffer')], { type: 'application/pdf' });
  return new File([pdfBlob], 'sample_document.pdf', { type: 'application/pdf' });
}

// Create a sample CSV spreadsheet
export function createSampleCsv(): File {
  const csvContent = `id,name,role,department,salary,status
101,Alex Rivera,Senior Engineer,Engineering,135000,Active
102,Samantha Chen,Lead Designer,Product,125000,Active
103,Marcus Vance,Data Scientist,Analytics,140000,Active
104,Elena Rostova,DevOps Specialist,Infrastructure,130000,Active
105,David Kim,QA Architect,Quality,115000,On Leave`;
  const blob = new Blob([csvContent], { type: 'text/csv' });
  return new File([blob], 'team_payroll.csv', { type: 'text/csv' });
}

// Create a sample JSON file
export function createSampleJson(): File {
  const jsonContent = JSON.stringify(
    {
      project: "ExtensionSwap Architecture",
      version: "3.0.0",
      extensionsSupported: [
        "JPG", "JPEG", "PNG", "WEBP", "HEIC", "TIFF", "SVG", "BASE64", "PDF"
      ],
      environment: "production",
      clientSide: true
    },
    null,
    2
  );
  const blob = new Blob([jsonContent], { type: 'application/json' });
  return new File([blob], 'service_config.json', { type: 'application/json' });
}

// Create a sample Markdown file
export function createSampleMarkdown(): File {
  const mdContent = `# Universal File Converter
Convert files seamlessly between **JPG, PNG, WEBP, HEIC, TIFF, SVG, BASE64 and PDF**.

## Key Highlights
- **100% Client-Side**: No file leaves your device.
- **Batch Processing**: Convert multiple items concurrently.
- **Session History**: Recent conversions stay in this tab until you close it.
`;
  const blob = new Blob([mdContent], { type: 'text/markdown' });
  return new File([blob], 'conversion_guide.md', { type: 'text/markdown' });
}

// Create a sample audio chime WAV file
export async function createSampleAudio(): Promise<File> {
  const sampleRate = 44100;
  const duration = 1.5;
  const totalSamples = Math.floor(sampleRate * duration);

  const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
  if (!AudioCtx) {
    const empty = new Blob(['RIFF....WAVE'], { type: 'audio/wav' });
    return new File([empty], 'sample_chime.wav', { type: 'audio/wav' });
  }

  const ctx = new AudioCtx();
  const buffer = ctx.createBuffer(1, totalSamples, sampleRate);
  const data = buffer.getChannelData(0);

  // Pleasant triad chime
  const freqs = [523.25, 659.25, 783.99];
  for (let i = 0; i < totalSamples; i++) {
    const t = i / sampleRate;
    const decay = Math.exp(-t * 3.5);
    let sample = 0;
    for (const f of freqs) {
      sample += Math.sin(2 * Math.PI * f * t) * (1 / freqs.length);
    }
    data[i] = sample * decay * 0.7;
  }
  ctx.close();

  const wavBlob = audioBufferToWav(buffer, { channels: 'mono', sampleRate: 44100 });
  return new File([wavBlob], 'sample_chime.wav', { type: 'audio/wav' });
}
