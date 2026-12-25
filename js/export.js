// Client-side PNG exporter (zero backend, zero external CORS taint).
// Renders crisp front, back, or combined two-sided keepsake sheet via Canvas 2D.

import { THEMES, STAMPS } from './themes.js';

const CARD_W = 1200;
const CARD_H = 800;

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function loadSvgImage(svgString) {
  return new Promise((resolve, reject) => {
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

function wrapText(ctx, text, maxWidth, maxLines = 8) {
  const paragraphs = String(text || '').split('\n');
  const lines = [];
  for (const para of paragraphs) {
    const words = para.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push('');
      continue;
    }
    let current = words[0];
    for (let i = 1; i < words.length; i += 1) {
      const candidate = `${current} ${words[i]}`;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        lines.push(current);
        current = words[i];
        if (lines.length >= maxLines) return lines;
      }
    }
    lines.push(current);
    if (lines.length >= maxLines) return lines;
  }
  return lines.slice(0, maxLines);
}

function addPaperTexture(ctx, x, y, w, h) {
  ctx.save();
  ctx.globalAlpha = 0.04;
  for (let i = 0; i < 650; i += 1) {
    const px = x + ((i * 197) % w);
    const py = y + ((i * 353) % h);
    ctx.fillStyle = i % 2 === 0 ? '#ffffff' : '#000000';
    ctx.fillRect(px, py, 2, 2);
  }
  ctx.restore();
}

async function drawFront(ctx, card, x, y, w, h) {
  const t = THEMES[card.theme] || THEMES.ivory;
  ctx.save();
  roundRectPath(ctx, x, y, w, h, 26);
  ctx.clip();

  const grad = ctx.createLinearGradient(x, y, x + w, y + h);
  grad.addColorStop(0, t.frontGrad[0]);
  grad.addColorStop(1, t.frontGrad[1]);
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);

  try {
    const art = await loadSvgImage(t.artSvg);
    ctx.drawImage(art, x, y, w, h);
  } catch {
    // Proceed even if SVG decode fails
  }

  addPaperTexture(ctx, x, y, w, h);

  // Typography
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = t.ink;
  ctx.font = '600 66px "Fraunces", Georgia, serif';
  ctx.fillText(card.headline || 'Warm Wishes', x + w / 2, y + h * 0.66, w * 0.82);

  if (card.subtitle) {
    ctx.globalAlpha = 0.82;
    ctx.font = '400 28px "Inter", system-ui, sans-serif';
    ctx.fillText(card.subtitle, x + w / 2, y + h * 0.745, w * 0.82);
    ctx.globalAlpha = 1;
  }

  if (card.postmark) {
    ctx.fillStyle = t.accent;
    ctx.font = '600 22px "Inter", system-ui, sans-serif';
    const spaced = String(card.postmark).toUpperCase().split('').join(' ');
    ctx.fillText(spaced, x + w / 2, y + h * 0.84, w * 0.78);
  }

  ctx.restore();
}

async function drawBack(ctx, card, x, y, w, h) {
  const t = THEMES[card.theme] || THEMES.ivory;
  const st = STAMPS[card.stamp] || STAMPS.starburst;
  const ink = t.backInk || t.ink;
  const muted = t.backMuted || t.muted;

  ctx.save();
  roundRectPath(ctx, x, y, w, h, 26);
  ctx.clip();

  const grad = ctx.createLinearGradient(x, y, x + w, y + h);
  grad.addColorStop(0, t.backGrad[0]);
  grad.addColorStop(1, t.backGrad[1]);
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);
  addPaperTexture(ctx, x, y, w, h);

  const pad = 74;
  const dividerX = x + w * 0.58;

  // Vertical divider
  ctx.strokeStyle = t.border;
  ctx.globalAlpha = 0.45;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(dividerX, y + pad);
  ctx.lineTo(dividerX, y + h - pad);
  ctx.stroke();
  ctx.globalAlpha = 1;

  // Left: note eyebrow, message, signoff
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillStyle = muted;
  ctx.font = '600 18px "Inter", system-ui, sans-serif';
  ctx.fillText('POSTCARD NOTE', x + pad, y + pad);

  ctx.fillStyle = ink;
  ctx.font = '500 44px "Caveat", "Segoe Print", Georgia, serif';
  const noteMaxW = dividerX - (x + pad) - 42;
  const lines = wrapText(ctx, card.message || '', noteMaxW, 8);
  const lineH = 56;
  const blockH = lines.length * lineH;
  const startY = y + (h - blockH) / 2;
  lines.forEach((line, idx) => {
    ctx.fillText(line, x + pad, startY + idx * lineH);
  });

  ctx.fillStyle = muted;
  ctx.font = 'italic 26px "Fraunces", Georgia, serif';
  ctx.textBaseline = 'bottom';
  ctx.fillText(`— ${card.from || 'A friend'}`, x + pad, y + h - pad);

  // Right: stamp + circular postmark
  const stampSize = 112;
  const stampX = x + w - pad - stampSize;
  const stampY = y + pad;

  ctx.save();
  ctx.fillStyle = '#faf5e8';
  ctx.shadowColor = 'rgba(0,0,0,0.16)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 4;
  ctx.fillRect(stampX - 10, stampY - 10, stampSize + 20, stampSize + 20);
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = 'rgba(90, 72, 48, 0.4)';
  ctx.setLineDash([6, 5]);
  ctx.lineWidth = 2;
  ctx.strokeRect(stampX - 10, stampY - 10, stampSize + 20, stampSize + 20);
  ctx.restore();

  try {
    const stampImg = await loadSvgImage(st.svg);
    ctx.drawImage(stampImg, stampX, stampY, stampSize, stampSize);
  } catch {
    // Ignore stamp decode error
  }

  // Circular postmark
  const pmX = stampX - 88;
  const pmY = stampY + 46;
  ctx.save();
  ctx.translate(pmX, pmY);
  ctx.rotate(-0.22);
  ctx.strokeStyle = ink;
  ctx.fillStyle = ink;
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 0, 56, 0, Math.PI * 2);
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '600 17px ui-monospace, Menlo, monospace';
  ctx.fillText((card.postmark || '2026').slice(0, 9).toUpperCase(), 0, 0);
  ctx.restore();

  // Address lines
  const addrX = dividerX + 46;
  const addrW = x + w - pad - addrX;
  const drawAddr = (label, value, lineY) => {
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillStyle = muted;
    ctx.font = '600 17px "Inter", system-ui, sans-serif';
    ctx.fillText(label.toUpperCase(), addrX, lineY - 50);

    ctx.fillStyle = ink;
    ctx.font = '500 32px "Fraunces", Georgia, serif';
    ctx.fillText(value || '', addrX, lineY - 12, addrW);

    ctx.strokeStyle = ink;
    ctx.globalAlpha = 0.22;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(addrX, lineY);
    ctx.lineTo(addrX + addrW, lineY);
    ctx.stroke();
    ctx.globalAlpha = 1;
  };

  drawAddr('To', card.to || 'Friend', y + h - pad - 110);
  drawAddr('From', card.from || 'Someone', y + h - pad);

  ctx.restore();
}

function drawShadowCard(ctx, x, y, w, h) {
  ctx.save();
  ctx.shadowColor = 'rgba(30, 22, 12, 0.22)';
  ctx.shadowBlur = 42;
  ctx.shadowOffsetY = 16;
  ctx.fillStyle = '#000';
  roundRectPath(ctx, x, y, w, h, 26);
  ctx.fill();
  ctx.restore();
}

function makeFilename(card, variant) {
  const clean = (card.to || card.headline || 'postcard')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'postcard';
  return `postmark-${clean}-${variant}.png`;
}

function triggerDownload(canvas, filename) {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        resolve();
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      resolve();
    }, 'image/png');
  });
}

export async function exportPostcard(card, variant = 'both') {
  if (variant === 'print') {
    window.print();
    return;
  }

  // Wait for custom fonts when available so PNG text matches preview
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  if (variant === 'front') {
    canvas.width = CARD_W;
    canvas.height = CARD_H;
    await drawFront(ctx, card, 0, 0, CARD_W, CARD_H);
  } else if (variant === 'back') {
    canvas.width = CARD_W;
    canvas.height = CARD_H;
    await drawBack(ctx, card, 0, 0, CARD_W, CARD_H);
  } else {
    // Combined two-sided keepsake sheet
    const margin = 80;
    const gap = 64;
    const footer = 64;
    canvas.width = CARD_W + margin * 2;
    canvas.height = margin + CARD_H + gap + CARD_H + footer;

    ctx.fillStyle = '#efe9dc';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    drawShadowCard(ctx, margin, margin, CARD_W, CARD_H);
    await drawFront(ctx, card, margin, margin, CARD_W, CARD_H);

    const backY = margin + CARD_H + gap;
    drawShadowCard(ctx, margin, backY, CARD_W, CARD_H);
    await drawBack(ctx, card, margin, backY, CARD_W, CARD_H);

    ctx.fillStyle = 'rgba(72, 58, 42, 0.55)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '500 22px "Inter", system-ui, sans-serif';
    ctx.fillText('Postmark — Digital Postcard Keepsake', canvas.width / 2, backY + CARD_H + 34);
  }

  await triggerDownload(canvas, makeFilename(card, variant));
}
