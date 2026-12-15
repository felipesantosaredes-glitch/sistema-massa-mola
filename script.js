function desenharGrafico(idCanvas, config) {
  const canvas = document.getElementById(idCanvas);
  if (!canvas) return;

  const dpr = window.devicePixelRatio || 1;
  const largura = 520;
  const altura = 320;
  canvas.width = largura * dpr;
  canvas.height = altura * dpr;
  canvas.style.width = '100%';
  canvas.style.height = 'auto';

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const padTop = 42;
  const padRight = 25;
  const padBottom = 48;
  const padLeft = 58;
  const areaW = largura - padLeft - padRight;
  const areaH = altura - padTop - padBottom;

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, largura, altura);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(config.titulo, largura / 2, 22);

  const xs = config.pontos.map(p => p.x);
  const ys = config.pontos.map(p => p.y);
  const minX = config.minX !== undefined ? config.minX : Math.min.apply(null, xs);
  const maxX = config.maxX !== undefined ? config.maxX : Math.max.apply(null, xs);
  const minY = config.minY !== undefined ? config.minY : Math.min.apply(null, ys);
  const maxY = config.maxY !== undefined ? config.maxY : Math.max.apply(null, ys);

  const spanX = (maxX - minX) || 1;
  const spanY = (maxY - minY) || 1;

  const mapX = x => padLeft + ((x - minX) / spanX) * areaW;
  const mapY = y => padTop + areaH - ((y - minY) / spanY) * areaH;

  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  ctx.fillStyle = '#475569';
  ctx.font = '11px sans-serif';

  const passos = 5;
  for (let i = 0; i <= passos; i++) {
    const frac = i / passos;
    const py = padTop + areaH - frac * areaH;
    const valY = minY + frac * spanY;

    ctx.beginPath();
    ctx.moveTo(padLeft, py);
    ctx.lineTo(padLeft + areaW, py);
    ctx.stroke();

    ctx.textAlign = 'right';
    ctx.fillText(valY.toFixed(config.decY || 2).replace('.', ','), padLeft - 8, py + 4);

    const px = padLeft + frac * areaW;
    const valX = minX + frac * spanX;
    ctx.textAlign = 'center';
    ctx.fillText(valX.toFixed(config.decX || 2).replace('.', ','), px, padTop + areaH + 18);
  }

  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(padLeft, padTop);
  ctx.lineTo(padLeft, padTop + areaH);
  ctx.lineTo(padLeft + areaW, padTop + areaH);
  ctx.stroke();

  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 11px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(config.eixoX, padLeft + areaW / 2, altura - 10);

  ctx.save();
  ctx.translate(15, padTop + areaH / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText(config.eixoY, 0, 0);
  ctx.restore();

  if (config.reta) {
    ctx.save();
    ctx.strokeStyle = '#cd191e';
    ctx.lineWidth = 2;
    ctx.setLineDash(new Array(6, 4));
    ctx.beginPath();
    ctx.moveTo(mapX(minX), mapY(config.reta.a * minX + config.reta.b));
    ctx.lineTo(mapX(maxX), mapY(config.reta.a * maxX + config.reta.b));
    ctx.stroke();
    ctx.restore();
  }

  if (config.conectar) {
    ctx.strokeStyle = '#2f9e41';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    config.pontos.forEach((p, idx) => {
      if (idx === 0) ctx.moveTo(mapX(p.x), mapY(p.y));
      else ctx.lineTo(mapX(p.x), mapY(p.y));
    });
    ctx.stroke();
  }

  config.pontos.forEach(p => {
    const cx = mapX(p.x);
    const cy = mapY(p.y);
    ctx.fillStyle = config.corPonto || '#0f172a';
    ctx.beginPath();
    ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  });
}

desenharGrafico('chart1A', {
  titulo: 'Gráfico 1A — Período Médio (T) vs. Massa (m)',
  eixoX: 'Massa Suspensa M (kg)',
  eixoY: 'Período T (s)',
  decX: 3,
  decY: 2,
  minY: 0.3,
  maxY: 0.65,
  conectar: true,
  corPonto: '#2f9e41',
  pontos: new Array(
    { x: 0.0191, y: 0.382 },
    { x: 0.0285, y: 0.404 },
    { x: 0.0379, y: 0.417 },
    { x: 0.0473, y: 0.522 },
    { x: 0.0567, y: 0.595 }
  )
});

desenharGrafico('chart1B', {
  titulo: 'Gráfico 1B — Linearização: T² vs. Massa (M)',
  eixoX: 'Massa Suspensa M (kg)',
  eixoY: 'T² (s²)',
  decX: 3,
  decY: 2,
  minY: 0.1,
  maxY: 0.4,
  reta: { a: 5.5901, b: 0.0100 },
  pontos: new Array(
    { x: 0.0191, y: 0.1459 },
    { x: 0.0285, y: 0.1632 },
    { x: 0.0379, y: 0.1739 },
    { x: 0.0473, y: 0.2725 },
    { x: 0.0567, y: 0.3540 }
  )
});

desenharGrafico('chart2A', {
  titulo: 'Gráfico 2A — Período Médio (T) vs. Constante (k)',
  eixoX: 'Constante Elástica k (N/m)',
  eixoY: 'Período T (s)',
  decX: 1,
  decY: 2,
  minY: 0.4,
  maxY: 1.25,
  conectar: true,
  corPonto: '#2f9e41',
  pontos: new Array(
    { x: 2.25, y: 1.142 },
    { x: 3.00, y: 0.961 },
    { x: 5.30, y: 0.722 },
    { x: 9.81, y: 0.528 }
  )
});

desenharGrafico('chart2B', {
  titulo: 'Gráfico 2B — Linearização: T² vs. Inverso de k (1/k)',
  eixoX: 'Inverso da Constante 1/k (m/N)',
  eixoY: 'T² (s²)',
  decX: 2,
  decY: 2,
  minY: 0.2,
  maxY: 1.4,
  reta: { a: 2.9673, b: -0.0356 },
  pontos: new Array(
    { x: 0.102, y: 0.279 },
    { x: 0.189, y: 0.521 },
    { x: 0.333, y: 0.924 },
    { x: 0.444, y: 1.303 }
  )
});

desenharGrafico('chart3', {
  titulo: 'Gráfico 3 — Verificação do Isocronismo (TA0/T0 vs. A0)',
  eixoX: 'Amplitude Inicial A₀ (cm)',
  eixoY: 'Razão TA0 / T0',
  decX: 0,
  decY: 3,
  minY: 0.96,
  maxY: 1.01,
  corPonto: '#2f9e41',
  reta: { a: -0.0064, b: 1.4118 },
  pontos: new Array(
    { x: 64, y: 1.00 },
    { x: 66, y: 0.99 },
    { x: 68, y: 0.97 }
  )
});


