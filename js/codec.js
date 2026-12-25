// Emoji-safe URL-hash codec with optional native deflate-raw compression.
// Format:
//   #card=z.<base64url>   (deflate-raw compressed JSON)
//   #card=p.<base64url>   (plain UTF-8 JSON fallback)

const HASH_PREFIX = '#card=';

function bytesToBase64Url(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(b64url) {
  const padded = b64url.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  const binary = atob(padded + '='.repeat(padLen));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function compressDeflate(bytes) {
  if (typeof CompressionStream === 'undefined') return null;
  const stream = new CompressionStream('deflate-raw');
  const writer = stream.writable.getWriter();
  writer.write(bytes);
  writer.close();
  const buffer = await new Response(stream.readable).arrayBuffer();
  return new Uint8Array(buffer);
}

async function decompressDeflate(bytes) {
  if (typeof DecompressionStream === 'undefined') {
    throw new Error('DecompressionStream is not supported in this browser.');
  }
  const stream = new DecompressionStream('deflate-raw');
  const writer = stream.writable.getWriter();
  writer.write(bytes);
  writer.close();
  const buffer = await new Response(stream.readable).arrayBuffer();
  return new Uint8Array(buffer);
}

function compactPayload(card) {
  return {
    v: 1,
    o: card.occasion,
    t: card.theme,
    s: card.stamp,
    a: card.ambient,
    h: card.headline,
    sub: card.subtitle,
    p: card.postmark,
    to: card.to,
    fr: card.from,
    m: card.message
  };
}

function expandPayload(data) {
  if (!data || typeof data !== 'object') return null;
  return {
    occasion: typeof data.o === 'string' ? data.o : 'seasons',
    theme: typeof data.t === 'string' ? data.t : 'ivory',
    stamp: typeof data.s === 'string' ? data.s : 'starburst',
    ambient: typeof data.a === 'string' ? data.a : 'motes',
    headline: typeof data.h === 'string' ? data.h.slice(0, 40) : 'Warm Wishes',
    subtitle: typeof data.sub === 'string' ? data.sub.slice(0, 64) : '',
    postmark: typeof data.p === 'string' ? data.p.slice(0, 20) : '',
    to: typeof data.to === 'string' ? data.to.slice(0, 32) : '',
    from: typeof data.fr === 'string' ? data.fr.slice(0, 32) : '',
    message: typeof data.m === 'string' ? data.m.slice(0, 280) : ''
  };
}

export function encodeCardSync(card) {
  const bytes = new TextEncoder().encode(JSON.stringify(compactPayload(card)));
  return `p.${bytesToBase64Url(bytes)}`;
}

export async function encodeCard(card) {
  const raw = new TextEncoder().encode(JSON.stringify(compactPayload(card)));
  try {
    const zipped = await compressDeflate(raw);
    if (zipped && zipped.length < raw.length) {
      return `z.${bytesToBase64Url(zipped)}`;
    }
  } catch {
    // Fall back to plain UTF-8 base64url
  }
  return `p.${bytesToBase64Url(raw)}`;
}

export async function decodeHash(hash = window.location.hash) {
  if (!hash || !hash.startsWith(HASH_PREFIX)) return null;
  const token = hash.slice(HASH_PREFIX.length).trim();
  if (!token) return null;

  let bytes;
  if (token.startsWith('z.')) {
    bytes = await decompressDeflate(base64UrlToBytes(token.slice(2)));
  } else if (token.startsWith('p.')) {
    bytes = base64UrlToBytes(token.slice(2));
  } else {
    // Legacy/unprefixed base64url tolerance
    bytes = base64UrlToBytes(token);
  }

  const parsed = JSON.parse(new TextDecoder().decode(bytes));
  const card = expandPayload(parsed);
  if (!card) throw new Error('Invalid postcard payload.');
  return card;
}

export function buildShareUrl(token) {
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}${HASH_PREFIX}${token}`;
}

export function hasCardHash(hash = window.location.hash) {
  return typeof hash === 'string' && hash.startsWith(HASH_PREFIX) && hash.length > HASH_PREFIX.length;
}
