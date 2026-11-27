import { ConversionOptions, ConvertedResult } from '../../types';

// Convert an AudioBuffer to a 16-bit PCM WAV Blob
export function audioBufferToWav(
  buffer: AudioBuffer,
  options: { channels?: 'stereo' | 'mono'; sampleRate?: number; normalize?: boolean }
): Blob {
  const isMono = options.channels === 'mono' || buffer.numberOfChannels === 1;
  const numChannels = isMono ? 1 : 2;
  const sampleRate = options.sampleRate || buffer.sampleRate;

  // Interleave and resample if needed
  let left = buffer.getChannelData(0);
  let right = buffer.numberOfChannels > 1 ? buffer.getChannelData(1) : left;

  if (isMono && buffer.numberOfChannels > 1) {
    // Average both channels for mono
    const mono = new Float32Array(left.length);
    for (let i = 0; i < left.length; i++) {
      mono[i] = (left[i] + right[i]) / 2;
    }
    left = mono;
  }

  // Normalization
  if (options.normalize) {
    let max = 0;
    for (let i = 0; i < left.length; i++) {
      const absL = Math.abs(left[i]);
      if (absL > max) max = absL;
      if (!isMono) {
        const absR = Math.abs(right[i]);
        if (absR > max) max = absR;
      }
    }
    if (max > 0.001) {
      const multiplier = 0.98 / max;
      for (let i = 0; i < left.length; i++) {
        left[i] *= multiplier;
        if (!isMono) right[i] *= multiplier;
      }
    }
  }

  const length = left.length * numChannels * 2;
  const arrayBuffer = new ArrayBuffer(44 + length);
  const view = new DataView(arrayBuffer);

  // RIFF chunk descriptor
  writeString(view, 0, 'RIFF');
  view.setUint32(4, 36 + length, true);
  writeString(view, 8, 'WAVE');

  // "fmt " sub-chunk
  writeString(view, 12, 'fmt ');
  view.setUint32(16, 16, true); // Subchunk1Size (16 for PCM)
  view.setUint16(20, 1, true);  // AudioFormat (1 for PCM)
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numChannels * 2, true); // ByteRate
  view.setUint16(32, numChannels * 2, true); // BlockAlign
  view.setUint16(34, 16, true); // BitsPerSample (16-bit)

  // "data" sub-chunk
  writeString(view, 36, 'data');
  view.setUint32(40, length, true);

  // Write 16-bit PCM samples
  let offset = 44;
  for (let i = 0; i < left.length; i++) {
    // Clamp to -1 .. 1 and scale to 16-bit signed integer
    const sampleL = Math.max(-1, Math.min(1, left[i]));
    view.setInt16(offset, sampleL < 0 ? sampleL * 0x8000 : sampleL * 0x7fff, true);
    offset += 2;

    if (!isMono) {
      const sampleR = Math.max(-1, Math.min(1, right[i]));
      view.setInt16(offset, sampleR < 0 ? sampleR * 0x8000 : sampleR * 0x7fff, true);
      offset += 2;
    }
  }

  return new Blob([arrayBuffer], { type: 'audio/wav' });
}

function writeString(view: DataView, offset: number, str: string) {
  for (let i = 0; i < str.length; i++) {
    view.setUint8(offset + i, str.charCodeAt(i));
  }
}

export async function convertAudio(
  file: File,
  targetExt: string,
  options: ConversionOptions
): Promise<ConvertedResult> {
  const baseName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
  const ext = targetExt.toLowerCase();

  const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
  if (!AudioCtx) {
    throw new Error('Web Audio API is not supported in this browser environment.');
  }

  const audioContext = new AudioCtx();
  const fileArrayBuffer = await file.arrayBuffer();

  let audioBuffer: AudioBuffer;
  try {
    audioBuffer = await audioContext.decodeAudioData(fileArrayBuffer);
  } catch {
    throw new Error('Could not decode audio data. The file may be corrupt or DRM-protected.');
  } finally {
    audioContext.close();
  }

  let finalBlob: Blob;
  let mimeType = 'audio/wav';
  let outFilename = `${baseName}.${ext}`;

  if (ext === 'wav') {
    mimeType = 'audio/wav';
    finalBlob = audioBufferToWav(audioBuffer, {
      channels: options.audioChannels,
      sampleRate: options.audioSampleRate,
      normalize: options.normalizeAudio,
    });
  } else if (ext === 'base64') {
    mimeType = 'text/plain';
    const wavBlob = audioBufferToWav(audioBuffer, {
      channels: options.audioChannels,
      sampleRate: options.audioSampleRate,
      normalize: options.normalizeAudio,
    });
    const reader = new FileReader();
    const dataUrl = await new Promise<string>((resolve) => {
      reader.onloadend = () => resolve(reader.result as string);
      reader.readAsDataURL(wavBlob);
    });
    finalBlob = new Blob([dataUrl], { type: 'text/plain' });
    outFilename = `${baseName}_audio_base64.txt`;
  } else {
    // No silent fallback: MP3 / WebM cannot be honestly encoded in-browser.
    // Returning a WAV file named .mp3 would mislead the user, so fail clearly.
    throw new Error(`.${ext} export is not supported in-browser. Convert to WAV instead — it is a real, lossless export.`);
  }

  const previewUrl = URL.createObjectURL(finalBlob);

  return {
    blob: finalBlob,
    dataUrl: previewUrl,
    size: finalBlob.size,
    filename: outFilename,
    extension: ext,
    mimeType,
  };
}
