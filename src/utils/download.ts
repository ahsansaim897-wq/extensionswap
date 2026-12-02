// Tiny download helper, kept separate from the converters index so importing
// it does not pull the heavy conversion libraries (heic2any, pdfjs, jspdf,
// UTIF, JSZip) into the first-load bundle.
export function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
