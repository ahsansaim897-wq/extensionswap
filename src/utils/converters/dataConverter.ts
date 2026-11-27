import Papa from 'papaparse';
import * as yaml from 'js-yaml';
import { jsPDF } from 'jspdf';
import { ConversionOptions, ConvertedResult } from '../../types';

// Simple XML to JSON object parser using browser DOMParser
function xmlToJson(xmlDoc: Node): any {
  let obj: any = {};

  if (xmlDoc.nodeType === Node.ELEMENT_NODE) {
    const element = xmlDoc as Element;
    if (element.attributes.length > 0) {
      obj['@attributes'] = {};
      for (let j = 0; j < element.attributes.length; j++) {
        const attribute = element.attributes.item(j);
        if (attribute) {
          obj['@attributes'][attribute.nodeName] = attribute.nodeValue;
        }
      }
    }
  } else if (xmlDoc.nodeType === Node.TEXT_NODE) {
    obj = xmlDoc.nodeValue;
  }

  if (xmlDoc.hasChildNodes()) {
    for (let i = 0; i < xmlDoc.childNodes.length; i++) {
      const item = xmlDoc.childNodes.item(i);
      const nodeName = item.nodeName;

      if (nodeName === '#text') {
        const val = item.nodeValue?.trim();
        if (val) {
          if (Object.keys(obj).length === 0) {
            obj = val;
          } else {
            obj['#text'] = val;
          }
        }
        continue;
      }

      if (typeof obj[nodeName] === 'undefined') {
        obj[nodeName] = xmlToJson(item);
      } else {
        if (!Array.isArray(obj[nodeName])) {
          const old = obj[nodeName];
          obj[nodeName] = [old];
        }
        obj[nodeName].push(xmlToJson(item));
      }
    }
  }
  return obj;
}

// JSON to XML string builder
function jsonToXml(obj: any, rootName = 'root'): string {
  let xml = '';
  function build(node: any, tag: string): string {
    if (node === null || node === undefined) {
      return `<${tag}/>\n`;
    }
    if (typeof node !== 'object') {
      const safe = String(node)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      return `<${tag}>${safe}</${tag}>\n`;
    }
    if (Array.isArray(node)) {
      return node.map((item) => build(item, tag)).join('');
    }
    let res = `<${tag}`;
    let children = '';
    for (const key of Object.keys(node)) {
      if (key === '@attributes' && typeof node[key] === 'object') {
        for (const attr of Object.keys(node[key])) {
          res += ` ${attr}="${String(node[key][attr]).replace(/"/g, '&quot;')}"`;
        }
      } else if (key === '#text') {
        children += String(node[key]);
      } else {
        children += build(node[key], key);
      }
    }
    if (!children) {
      return `${res}/>\n`;
    }
    return `${res}>\n${children}</${tag}>\n`;
  }

  return `<?xml version="1.0" encoding="UTF-8"?>\n${build(obj, rootName)}`;
}

// Simple Markdown to HTML converter
function simpleMarkdownToHtml(md: string): string {
  let html = md
    .replace(/^### (.*$)/gim, '<h3>$1</h3>')
    .replace(/^## (.*$)/gim, '<h2>$1</h2>')
    .replace(/^# (.*$)/gim, '<h1>$1</h1>')
    .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
    .replace(/\*(.*)\*/gim, '<em>$1</em>')
    .replace(/\[(.*?)\]\((.*?)\)/gim, '<a href="$2">$1</a>')
    .replace(/^\s*-\s+(.*$)/gim, '<li>$1</li>')
    .replace(/\n\n/gim, '<br/><br/>');

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Converted Document</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; line-height: 1.6; max-width: 800px; margin: 40px auto; padding: 0 20px; color: #222; }
    h1, h2, h3 { color: #111; }
    pre, code { background: #f4f4f5; padding: 2px 6px; border-radius: 4px; font-family: monospace; }
  </style>
</head>
<body>
${html}
</body>
</html>`;
}

// Convert table data to clean HTML Table
function dataToHtmlTable(data: any[]): string {
  if (!Array.isArray(data) || data.length === 0) return '<p>No tabular data</p>';
  const headers = Object.keys(data[0] || {});
  let table = '<table border="1" cellpadding="8" cellspacing="0" style="border-collapse: collapse; font-family: sans-serif; width: 100%; text-align: left;">\n';
  table += '  <tr style="background-color: #f3f4f6;">\n';
  headers.forEach((h) => (table += `    <th>${h}</th>\n`));
  table += '  </tr>\n';

  data.forEach((row) => {
    table += '  <tr>\n';
    headers.forEach((h) => {
      const val = row[h] !== undefined ? String(row[h]) : '';
      table += `    <td>${val}</td>\n`;
    });
    table += '  </tr>\n';
  });
  table += '</table>';
  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>Table Data</title></head>
<body style="padding: 24px;">
${table}
</body>
</html>`;
}

export async function convertDataOrDoc(
  file: File,
  sourceExt: string,
  targetExt: string,
  options: ConversionOptions
): Promise<ConvertedResult> {
  const baseName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
  const rawText = await file.text();
  const src = sourceExt.toLowerCase();
  const dest = targetExt.toLowerCase();

  let outputText = '';
  let mimeType = 'text/plain';
  let outFilename = `${baseName}.${dest}`;
  let finalBlob: Blob | null = null;

  // Read data into JS intermediate object where appropriate
  let parsedObject: any = null;

  if (src === 'json') {
    try {
      parsedObject = JSON.parse(rawText);
    } catch {
      throw new Error('Invalid JSON format in source file.');
    }
  } else if (src === 'csv' || src === 'tsv') {
    const parseResult = Papa.parse(rawText, {
      header: options.csvHeader,
      skipEmptyLines: true,
      delimiter: src === 'tsv' ? '\t' : undefined,
    });
    parsedObject = parseResult.data;
  } else if (src === 'yaml' || src === 'yml') {
    try {
      parsedObject = yaml.load(rawText);
    } catch {
      throw new Error('Invalid YAML format in source file.');
    }
  } else if (src === 'xml') {
    try {
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(rawText, 'application/xml');
      parsedObject = xmlToJson(xmlDoc.documentElement);
    } catch {
      throw new Error('Invalid XML structure in source file.');
    }
  }

  // Target conversion logic
  if (dest === 'json') {
    mimeType = 'application/json';
    const indent = options.jsonIndent ?? 2;
    outputText = JSON.stringify(parsedObject ?? { content: rawText }, null, indent);
  } else if (dest === 'csv' || dest === 'tsv') {
    mimeType = dest === 'csv' ? 'text/csv' : 'text/tab-separated-values';
    let dataForCsv = parsedObject;
    if (!Array.isArray(parsedObject)) {
      if (typeof parsedObject === 'object' && parsedObject !== null) {
        dataForCsv = [parsedObject];
      } else {
        dataForCsv = [{ value: rawText }];
      }
    }
    outputText = Papa.unparse(dataForCsv, {
      delimiter: dest === 'tsv' ? '\t' : options.csvDelimiter || ',',
      header: options.csvHeader,
    });
  } else if (dest === 'yaml' || dest === 'yml') {
    mimeType = 'text/yaml';
    outputText = yaml.dump(parsedObject ?? { content: rawText }, { indent: options.jsonIndent || 2 });
  } else if (dest === 'xml') {
    mimeType = 'application/xml';
    outputText = jsonToXml(parsedObject ?? { item: rawText });
  } else if (dest === 'html') {
    mimeType = 'text/html';
    if (src === 'md') {
      outputText = simpleMarkdownToHtml(rawText);
    } else if (Array.isArray(parsedObject)) {
      outputText = dataToHtmlTable(parsedObject);
    } else {
      outputText = `<!DOCTYPE html><html><body><pre>${rawText.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre></body></html>`;
    }
  } else if (dest === 'md') {
    mimeType = 'text/markdown';
    if (src === 'html') {
      // Strip html tags into basic markdown
      outputText = rawText
        .replace(/<h1>(.*?)<\/h1>/gi, '# $1\n\n')
        .replace(/<h2>(.*?)<\/h2>/gi, '## $1\n\n')
        .replace(/<h3>(.*?)<\/h3>/gi, '### $1\n\n')
        .replace(/<p>(.*?)<\/p>/gi, '$1\n\n')
        .replace(/<br\s*[\/]?>/gi, '\n')
        .replace(/<[^>]+>/g, '');
    } else {
      outputText = `# ${baseName}\n\n\`\`\`\n${rawText}\n\`\`\``;
    }
  } else if (dest === 'txt') {
    mimeType = 'text/plain';
    outputText = rawText.replace(/<[^>]+>/g, '');
  } else if (dest === 'pdf') {
    mimeType = 'application/pdf';
    const pdf = new jsPDF();
    pdf.setFont('helvetica');
    pdf.setFontSize(10);

    const margin = 15;
    const pageWidth = pdf.internal.pageSize.getWidth();
    const maxLineWidth = pageWidth - margin * 2;
    const pageHeight = pdf.internal.pageSize.getHeight();

    // Print title
    pdf.setFontSize(16);
    pdf.text(baseName, margin, margin + 5);
    pdf.setFontSize(10);

    const displayContent = outputText || rawText;
    const lines = pdf.splitTextToSize(displayContent, maxLineWidth);
    let y = margin + 15;

    for (let i = 0; i < lines.length; i++) {
      if (y > pageHeight - margin) {
        pdf.addPage();
        y = margin;
      }
      pdf.text(lines[i], margin, y);
      y += 5.5;
    }

    const arrayBuffer = pdf.output('arraybuffer');
    finalBlob = new Blob([arrayBuffer], { type: 'application/pdf' });
  } else if (dest === 'base64') {
    mimeType = 'text/plain';
    outputText = btoa(unescape(encodeURIComponent(rawText)));
    outFilename = `${baseName}_base64.txt`;
  }

  if (!finalBlob) {
    finalBlob = new Blob([outputText], { type: mimeType });
  }

  return {
    blob: finalBlob,
    textContent: outputText.slice(0, 5000), // Preview sample
    size: finalBlob.size,
    filename: outFilename,
    extension: dest,
    mimeType,
  };
}
