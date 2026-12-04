(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${String(r).padStart(2, '0')}`;
  }

  function fmtVtt(sec) {
    const ms = Math.round(Math.max(0, sec) * 1000);
    const h = Math.floor(ms / 3600000);
    const m = Math.floor((ms % 3600000) / 60000);
    const s = Math.floor((ms % 60000) / 1000);
    const f = ms % 1000;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(f).padStart(3, '0')}`;
  }

  /* ==================== Exact Scroll-Spy Navigation & Progress ==================== */
  function initNav() {
    const nav = $('#topnav');
    const bar = $('#readProgress');
    const links = $$('.tn-link');
    const sections = links.map(a => $(a.getAttribute('href'))).filter(Boolean);

    function onScroll() {
      const y = window.scrollY;
      nav.classList.toggle('scrolled', y > 40);
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      bar.style.setProperty('--read', `${Math.min(100, (y / maxScroll) * 100).toFixed(2)}%`);

      let current = '';
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 160) current = sec.id;
      }
      if (!current && sections.length && y > 180) current = sections[0].id;
      for (const a of links) {
        const active = current && a.getAttribute('href') === `#${current}`;
        if (active) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();
  }

  /* ==================== Animated Paper Charts: Fig 1(b) Radar + Fig 1(c) Bubble ==================== */
  function initPaperCharts() {
    const radarHost = $('#radarChartHost');
    const radarLegend = $('#radarLegend');
    const bubbleHost = $('#bubbleChartHost');
    const replayBtn = $('#chartsReplay');
    if (!radarHost || !bubbleHost) return;

    const NS = 'http://www.w3.org/2000/svg';
    const svgEl = (tag, attrs = {}) => {
      const el = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
      return el;
    };

    /* ---- 1. 7-Axis Streaming Benchmark Radar (Paper Fig. 1b) ---- */
    const AXES = [
      { label: 'OVO-Bench', sub: 'Acc. 50–70%', min: 50, max: 70, color: '#60A5FA' },
      { label: 'OVBench', sub: 'Acc. 40–70%', min: 40, max: 70, color: '#F59E0B' },
      { label: 'SVCBench', sub: 'GPA 10–35', min: 10, max: 35, color: '#F472B6' },
      { label: 'StreamingBench-RT', sub: 'Acc. 70–85%', min: 70, max: 85, color: '#38BDF8' },
      { label: 'StreamingBench-PO', sub: 'Acc. 10–70%', min: 10, max: 70, color: '#60A5FA' },
      { label: 'RTV-Bench', sub: 'Score 10–30', min: 10, max: 30, color: '#34D399' },
      { label: 'OVO-Timing', sub: 'Mean F1 10–40', min: 10, max: 40, color: '#38BDF8' }
    ];

    const RADAR_MODELS = [
      { name: 'MOSS-VL-Realtime-11B', color: '#F472B6', dashed: true,  ours: false, vals: [58.56, 51.46, 19.99, 81.20, 49.20, 21.70, 29.64] },
      { name: 'StreamForest-7B',      color: '#A3E635', dashed: true,  ours: false, vals: [55.57, 65.37, 22.41, 77.26, 29.50, 22.21, 13.95] },
      { name: 'VideoChat3-4B',        color: '#A78BFA', dashed: true,  ours: false, vals: [58.50, 62.50, 16.84, 81.90, 14.00, 16.60, 33.60] },
      { name: 'AURA-8B',              color: '#34D399', dashed: true,  ours: false, vals: [65.30, 58.30, 28.91, 83.20, 36.40, 24.84, 11.10] },
      { name: 'StreamDLM-4B',         color: '#F59E0B', dashed: false, ours: true,  vals: [64.36, 60.83, 28.25, 78.84, 56.80, 20.30, 35.35] },
      { name: 'StreamDLM-8B',         color: '#38BDF8', dashed: false, ours: true,  vals: [68.68, 65.99, 32.33, 83.12, 65.60, 26.41, 36.14] }
    ];

    const rW = 540, rH = 404, cx = 270, cy = 204, R = 132;
    const rSvg = svgEl('svg', { viewBox: `0 0 ${rW} ${rH}`, role: 'img', 'aria-label': '7-axis streaming benchmark radar chart' });

    const rTip = document.createElement('div');
    rTip.className = 'chart-tip';
    radarHost.innerHTML = '';
    radarHost.appendChild(rSvg);
    radarHost.appendChild(rTip);

    const angleAt = i => (-Math.PI / 2) + (i * 2 * Math.PI) / AXES.length;
    const pt = (i, norm) => {
      const a = angleAt(i);
      const rad = Math.max(0.06, Math.min(1, norm)) * R;
      return [cx + Math.cos(a) * rad, cy + Math.sin(a) * rad];
    };

    // Grid rings
    [0.25, 0.5, 0.75, 1].forEach(level => {
      const pts = AXES.map((_, i) => pt(i, level).map(v => v.toFixed(1)).join(',')).join(' ');
      rSvg.appendChild(svgEl('polygon', {
        points: pts,
        fill: level === 1 ? 'rgba(255,255,255,0.018)' : 'none',
        stroke: level === 1 ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.075)',
        'stroke-width': level === 1 ? 1.2 : 1
      }));
    });

    // Spokes & Axis Labels
    AXES.forEach((ax, i) => {
      const [x2, y2] = pt(i, 1);
      rSvg.appendChild(svgEl('line', {
        x1: cx, y1: cy, x2: x2.toFixed(1), y2: y2.toFixed(1),
        stroke: 'rgba(255,255,255,0.08)', 'stroke-width': 1
      }));

      const a = angleAt(i);
      const lr = R + 28;
      let lx = cx + Math.cos(a) * lr;
      let ly = cy + Math.sin(a) * lr;
      let anchor = 'middle';
      if (Math.cos(a) > 0.25) anchor = 'start';
      else if (Math.cos(a) < -0.25) anchor = 'end';
      if (i === 0) ly -= 6;
      if (i === 3 || i === 4) ly += 6;

      const t1 = svgEl('text', {
        x: lx.toFixed(1), y: ly.toFixed(1),
        'text-anchor': anchor, fill: '#E5E8EF',
        'font-size': '11.5', 'font-weight': '650', 'font-family': 'Inter, sans-serif'
      });
      t1.textContent = ax.label;
      rSvg.appendChild(t1);

      const t2 = svgEl('text', {
        x: lx.toFixed(1), y: (ly + 14).toFixed(1),
        'text-anchor': anchor, fill: '#767E8E',
        'font-size': '9.8', 'font-family': 'JetBrains Mono, monospace'
      });
      t2.textContent = ax.sub;
      rSvg.appendChild(t2);
    });

    // Model polygons & interactive vertices
    const radarGroups = RADAR_MODELS.map((m, mi) => {
      const g = svgEl('g', { 'data-model': mi });
      const norms = m.vals.map((v, i) => (v - AXES[i].min) / (AXES[i].max - AXES[i].min));
      const poly = svgEl('polygon', {
        points: AXES.map((_, i) => `${cx},${cy}`).join(' '),
        fill: m.ours ? m.color : 'none',
        'fill-opacity': m.name === 'StreamDLM-8B' ? '0.16' : (m.ours ? '0.09' : '0'),
        stroke: m.color,
        'stroke-width': m.ours ? '2.4' : '1.4',
        'stroke-dasharray': m.dashed ? '4 3.5' : 'none',
        'stroke-linejoin': 'round',
        class: 'radar-poly'
      });
      g.appendChild(poly);

      const dots = norms.map((nv, i) => {
        const c = svgEl('circle', {
          cx: cx, cy: cy, r: m.ours ? 3.8 : 2.5,
          fill: m.ours ? m.color : '#0D1016',
          stroke: m.color, 'stroke-width': m.ours ? 1.5 : 1.3,
          class: 'radar-vertex'
        });
        c.addEventListener('mouseenter', () => {
          focusRadar(mi);
          const [px, py] = pt(i, nv);
          rTip.innerHTML = `<strong>${m.name}</strong><span>${AXES[i].label}: ${m.vals[i].toFixed(2)}</span>`;
          rTip.style.left = `${(px / rW) * 100}%`;
          rTip.style.top = `${(py / rH) * 100}%`;
          rTip.classList.add('show');
        });
        c.addEventListener('mouseleave', () => {
          focusRadar(-1);
          rTip.classList.remove('show');
        });
        g.appendChild(c);
        return c;
      });
      rSvg.appendChild(g);
      return { g, poly, dots, norms, model: m };
    });

    function focusRadar(activeIdx) {
      radarGroups.forEach((rg, idx) => {
        const dim = activeIdx >= 0 && idx !== activeIdx;
        rg.g.style.opacity = dim ? '0.14' : '1';
        rg.poly.setAttribute('stroke-width', idx === activeIdx ? '3.2' : (rg.model.ours ? '2.4' : '1.4'));
      });
      if (radarLegend) {
        $$('.cleg-item', radarLegend).forEach(btn => {
          btn.classList.toggle('active', Number(btn.dataset.mi) === activeIdx);
        });
      }
    }

    if (radarLegend) {
      // Display StreamDLM first in legend for immediate clarity
      const order = [5, 4, 3, 0, 1, 2];
      radarLegend.innerHTML = order.map(mi => {
        const m = RADAR_MODELS[mi];
        return `
          <button class="cleg-item ${m.ours ? 'ours' : ''}" type="button" data-mi="${mi}">
            <span class="cleg-swatch ${m.dashed ? 'dashed' : ''}" style="background:${m.color};color:${m.color}"></span>
            <span>${m.name}</span>
          </button>
        `;
      }).join('');
      $$('.cleg-item', radarLegend).forEach(btn => {
        const mi = Number(btn.dataset.mi);
        btn.addEventListener('mouseenter', () => focusRadar(mi));
        btn.addEventListener('mouseleave', () => focusRadar(-1));
        btn.addEventListener('click', () => focusRadar(btn.classList.contains('active') ? -1 : mi));
      });
    }

    /* ---- 2. TPS vs TTFT Log-Scale Efficiency Bubble Chart (Paper Fig. 1c) ---- */
    const BUBBLES = [
      { name: 'VST',              ttft: 1059.7, tps: 42.1,  mem: 18.1, color: '#67E8F9', dx: 0,   dy: -19, anchor: 'middle' },
      { name: 'VideoChat3',       ttft: 899.3,  tps: 33.0,  mem: 12.1, color: '#C4B5FD', dx: 0,   dy: 22,  anchor: 'middle' },
      { name: 'Mage-VL',          ttft: 334.8,  tps: 32.6,  mem: 11.2, color: '#FDBA74', dx: 0,   dy: 22,  anchor: 'middle' },
      { name: 'StreamForest',     ttft: 276.4,  tps: 46.8,  mem: 16.9, color: '#A3E635', dx: -14, dy: -13, anchor: 'end' },
      { name: 'MOSS-VL-Realtime', ttft: 228.7,  tps: 19.0,  mem: 25.1, color: '#94A3B8', dx: -20, dy: 4,   anchor: 'end' },
      { name: 'Flash-VStream',    ttft: 227.0,  tps: 45.6,  mem: 15.2, color: '#FB7185', dx: 15,  dy: -11, anchor: 'start' },
      { name: 'ViSpeak',          ttft: 204.0,  tps: 29.9,  mem: 18.8, color: '#F472B6', dx: 0,   dy: 24,  anchor: 'middle' },
      { name: 'VideoChat-Online', ttft: 147.7,  tps: 33.1,  mem: 9.8,  color: '#6EE7B7', dx: 13,  dy: -6,  anchor: 'start' },
      { name: 'VideoLLM-Online',  ttft: 126.1,  tps: 25.1,  mem: 19.0, color: '#38BDF8', dx: 0,   dy: 24,  anchor: 'middle' },
      { name: 'AURA',             ttft: 141.9,  tps: 86.4,  mem: 75.6, color: '#34D399', dx: -32, dy: 4,   anchor: 'end' },
      { name: 'StreamDLM-8B',     ttft: 100.9,  tps: 139.1, mem: 43.5, color: '#60A5FA', dx: -25, dy: 4,   anchor: 'end', ours: true },
      { name: 'StreamDLM-4B',     ttft: 97.5,   tps: 194.4, mem: 27.1, color: '#38BDF8', dx: -22, dy: 4,   anchor: 'end', ours: true }
    ];

    const bW = 540, bH = 382;
    const pL = 62, pR = 514, pT = 24, pB = 330;
    const logXMin = Math.log10(1250), logXMax = Math.log10(80);
    const logYMin = Math.log10(10),   logYMax = Math.log10(260);
    const xOf = v => pL + ((logXMin - Math.log10(v)) / (logXMin - logXMax)) * (pR - pL);
    const yOf = v => pB - ((Math.log10(v) - logYMin) / (logYMax - logYMin)) * (pB - pT);
    const rOf = mem => 2.95 * Math.sqrt(mem);

    const bSvg = svgEl('svg', { viewBox: `0 0 ${bW} ${bH}`, role: 'img', 'aria-label': 'Throughput versus TTFT efficiency bubble chart' });
    const bTip = document.createElement('div');
    bTip.className = 'chart-tip';
    bubbleHost.innerHTML = '';
    bubbleHost.appendChild(bSvg);
    bubbleHost.appendChild(bTip);

    // Subtle plot background + Pareto corner glow
    bSvg.appendChild(svgEl('rect', {
      x: pL, y: pT, width: pR - pL, height: pB - pT, rx: 10,
      fill: 'rgba(255,255,255,0.018)', stroke: 'rgba(255,255,255,0.08)'
    }));

    // Y gridlines & ticks
    [10, 25, 50, 100, 200].forEach(val => {
      const y = yOf(val);
      bSvg.appendChild(svgEl('line', {
        x1: pL, y1: y.toFixed(1), x2: pR, y2: y.toFixed(1),
        stroke: 'rgba(255,255,255,0.065)', 'stroke-dasharray': '3 4'
      }));
      const t = svgEl('text', {
        x: pL - 10, y: (y + 4).toFixed(1), 'text-anchor': 'end',
        fill: '#767E8E', 'font-size': '10.5', 'font-family': 'JetBrains Mono, monospace'
      });
      t.textContent = String(val);
      bSvg.appendChild(t);
    });

    // X gridlines & ticks (reversed log scale)
    [1000, 500, 200, 100].forEach(val => {
      const x = xOf(val);
      bSvg.appendChild(svgEl('line', {
        x1: x.toFixed(1), y1: pT, x2: x.toFixed(1), y2: pB,
        stroke: 'rgba(255,255,255,0.065)', 'stroke-dasharray': '3 4'
      }));
      const t = svgEl('text', {
        x: x.toFixed(1), y: pB + 18, 'text-anchor': 'middle',
        fill: '#767E8E', 'font-size': '10.5', 'font-family': 'JetBrains Mono, monospace'
      });
      t.textContent = val === 1000 ? '1,000' : String(val);
      bSvg.appendChild(t);
    });

    // Axis captions
    const xCap = svgEl('text', {
      x: (pL + pR) / 2, y: bH - 6, 'text-anchor': 'middle',
      fill: '#B5BCC9', 'font-size': '11.5', 'font-weight': '600', 'font-family': 'Inter, sans-serif'
    });
    xCap.textContent = 'TTFT (ms) ↓  (Faster →)';
    bSvg.appendChild(xCap);

    const yCap = svgEl('text', {
      x: 16, y: (pT + pB) / 2, 'text-anchor': 'middle',
      transform: `rotate(-90 16 ${(pT + pB) / 2})`,
      fill: '#B5BCC9', 'font-size': '11.5', 'font-weight': '600', 'font-family': 'Inter, sans-serif'
    });
    yCap.textContent = 'Throughput (tokens/s) ↑';
    bSvg.appendChild(yCap);

    // Inset Memory Size Legend (16 / 32 / 64 GB)
    const legG = svgEl('g', {});
    legG.appendChild(svgEl('rect', {
      x: pL + 12, y: pT + 10, width: 176, height: 74, rx: 9,
      fill: 'rgba(5,6,8,0.72)', stroke: 'rgba(255,255,255,0.12)', 'stroke-dasharray': '3 3'
    }));
    const legTitle = svgEl('text', {
      x: pL + 24, y: pT + 27, fill: '#B5BCC9',
      'font-size': '10', 'font-family': 'Inter, sans-serif', 'font-weight': '500'
    });
    legTitle.textContent = 'Mean peak memory (GB)';
    legG.appendChild(legTitle);
    [{ gb: 16, x: pL + 40 }, { gb: 32, x: pL + 88 }, { gb: 64, x: pL + 148 }].forEach(it => {
      const rr = rOf(it.gb) * 0.56;
      legG.appendChild(svgEl('circle', {
        cx: it.x, cy: pT + 50, r: rr.toFixed(1),
        fill: 'rgba(255,255,255,0.06)', stroke: 'rgba(255,255,255,0.34)', 'stroke-width': 1
      }));
      const lt = svgEl('text', {
        x: it.x, y: pT + 75, 'text-anchor': 'middle', fill: '#767E8E',
        'font-size': '9.5', 'font-family': 'JetBrains Mono, monospace'
      });
      lt.textContent = String(it.gb);
      legG.appendChild(lt);
    });
    bSvg.appendChild(legG);

    // Render bubbles
    const bubbleNodes = BUBBLES.map(b => {
      const bx = xOf(b.ttft);
      const by = yOf(b.tps);
      const br = rOf(b.mem);
      const g = svgEl('g', { class: 'bubble-g' });

      const circle = svgEl('circle', {
        cx: bx.toFixed(1), cy: by.toFixed(1), r: 0,
        fill: b.color, 'fill-opacity': b.ours ? '0.86' : '0.36',
        stroke: b.ours ? '#FFFFFF' : b.color,
        'stroke-width': b.ours ? '1.8' : '1.2',
        class: 'bubble-circle'
      });

      const lbl = svgEl('text', {
        x: (bx + b.dx).toFixed(1), y: (by + b.dy).toFixed(1),
        'text-anchor': b.anchor,
        fill: b.ours ? '#FFFFFF' : '#B5BCC9',
        'font-size': b.ours ? '11.5' : '10',
        'font-weight': b.ours ? '700' : '500',
        'font-family': 'Inter, sans-serif',
        opacity: '0'
      });
      lbl.textContent = b.name;

      g.appendChild(circle);
      g.appendChild(lbl);

      g.addEventListener('mouseenter', () => {
        bubbleNodes.forEach(n => { n.g.style.opacity = n.b === b ? '1' : '0.28'; });
        bTip.innerHTML = `<strong>${b.name}</strong><span>TTFT: ${b.ttft} ms</span><span>Throughput: ${b.tps} tok/s</span><span>Peak Memory: ${b.mem} GB</span>`;
        bTip.style.left = `${(bx / bW) * 100}%`;
        bTip.style.top = `${(by / bH) * 100}%`;
        bTip.classList.add('show');
      });
      g.addEventListener('mouseleave', () => {
        bubbleNodes.forEach(n => { n.g.style.opacity = '1'; });
        bTip.classList.remove('show');
      });

      bSvg.appendChild(g);
      return { g, circle, lbl, b, br };
    });

    /* ---- Synchronized Animation Controller (Radar + Bubbles) ---- */
    let animRaf = null;
    function runChartsAnimation() {
      if (animRaf) cancelAnimationFrame(animRaf);
      const t0 = performance.now();
      const totalDur = 1250;

      const tick = now => {
        const elapsed = now - t0;
        // Radar staggered sweep
        radarGroups.forEach((rg, mi) => {
          const delay = rg.model.ours ? (mi === 4 ? 220 : 340) : mi * 65;
          const p = Math.max(0, Math.min(1, (elapsed - delay) / 760));
          const e = 1 - Math.pow(1 - p, 3);
          const pts = rg.norms.map((nv, i) => {
            const [px, py] = pt(i, nv * e);
            rg.dots[i].setAttribute('cx', px.toFixed(1));
            rg.dots[i].setAttribute('cy', py.toFixed(1));
            rg.dots[i].setAttribute('opacity', p > 0.05 ? '1' : '0');
            return `${px.toFixed(1)},${py.toFixed(1)}`;
          }).join(' ');
          rg.poly.setAttribute('points', pts);
        });

        // Bubble staggered pop-in
        bubbleNodes.forEach((node, bi) => {
          const delay = node.b.ours ? 420 + (bi - 10) * 130 : bi * 42;
          const p = Math.max(0, Math.min(1, (elapsed - delay) / 620));
          const easeOutBack = p < 1 ? 1 + 1.45 * Math.pow(p - 1, 3) + 0.45 * Math.pow(p - 1, 2) : 1;
          const rad = Math.max(0, node.br * Math.max(0, easeOutBack));
          node.circle.setAttribute('r', rad.toFixed(1));
          node.lbl.setAttribute('opacity', p > 0.35 ? String(Math.min(1, (p - 0.35) / 0.4)) : '0');
        });

        if (elapsed < totalDur) animRaf = requestAnimationFrame(tick);
      };
      animRaf = requestAnimationFrame(tick);
    }

    if (replayBtn) replayBtn.addEventListener('click', runChartsAnimation);

    if ('IntersectionObserver' in window) {
      let played = false;
      const obs = new IntersectionObserver(entries => {
        if (entries.some(e => e.isIntersecting) && !played) {
          played = true;
          runChartsAnimation();
          obs.disconnect();
        }
      }, { threshold: 0.18 });
      obs.observe(radarHost);
    } else {
      runChartsAnimation();
    }
  }

  /* ==================== Core Capabilities Live Schematics (All 3 Actively Animated) ==================== */
  function initCapabilitiesViz() {
    const gateSlots = $$('#capGateViz .vg-slot');
    const gatePill = $('#capGatePill');
    const gateCap = $('#capGateCaption');
    const diffEl = $('#capDiffViz');
    const diffDots = $$('#capDiffSteps .vds-dot');
    const diffCap = $('#capDiffCaption');
    const memStages = $$('#capMemViz .vma-stage');
    const memCap = $('#capMemCaption');

    // Card 01: Scanning timeline -> fires glowing emerald ANSWER spike ONLY on cue slot!
    if (gateSlots.length) {
      let gi = 0;
      const stepGate = () => {
        const slot = gateSlots[gi];
        const isCue = slot.dataset.trigger === '1';
        gateSlots.forEach((s, k) => {
          s.classList.toggle('scanning', k === gi && !isCue);
          s.classList.toggle('firing', k === gi && isCue);
        });
        if (gatePill) {
          gatePill.textContent = isCue ? 'ANSWER' : 'WAIT';
          gatePill.classList.toggle('is-answer', isCue);
        }
        if (gateCap) {
          gateCap.textContent = isCue
            ? 'Visual cue detected — pre-answer gate fires <answer>'
            : 'Observing stream silently — gate outputs <wait>';
        }
        gi = (gi + 1) % gateSlots.length;
      };
      // Start directly on cue so first impression is vivid, then cycle continuously
      gi = 3;
      stepGate();
      setInterval(stepGate, 1150);
    }

    // Card 02: Parallel Block Diffusion denoising loop
    if (diffEl) {
      const diffSteps = [
        { toks: ['[M]', '[M]', '[M]', '[M]'], cls: ['', '', '', ''], cap: 'Masked block initialized from KV snapshot' },
        { toks: ['Pink', '[M]', 'in', '[M]'], cls: ['draft', '', 'draft', ''], cap: 'Parallel confidence-guided unmasking' },
        { toks: ['Pink', 'flower', 'in', 'front.'], cls: ['locked', 'locked', 'locked', 'locked'], cap: 'Full block converged and committed together' }
      ];
      let di = 1;
      const stepDiff = () => {
        const s = diffSteps[di];
        diffEl.innerHTML = s.toks.map((t, k) => `<span class="vd-tok ${s.cls[k]}">${t}</span>`).join('');
        diffDots.forEach((d, k) => d.classList.toggle('active', k === di));
        if (diffCap) diffCap.textContent = s.cap;
        di = (di + 1) % diffSteps.length;
      };
      stepDiff();
      setInterval(stepDiff, 1500);
    }

    // Card 03: Bounded Stream Memory animated 3-stage cycle
    if (memStages.length) {
      const caps = [
        'Older frames are subsampled & similarity-merged into compact chunks',
        'Recent frames remain at full resolution inside the sliding window',
        'Intra-block denoising runs on a frozen KV snapshot, then refreshes'
      ];
      let mi = 1;
      const stepMem = () => {
        memStages.forEach((st, k) => st.classList.toggle('active', k === mi));
        if (memCap) memCap.textContent = caps[mi];
        mi = (mi + 1) % memStages.length;
      };
      stepMem();
      setInterval(stepMem, 1650);
    }
  }

  /* ==================== 3D Stacked Coverflow + Cinema Stage ==================== */
  function initDemoTheater() {
    if (typeof DEMOS === 'undefined' || !DEMOS.length) return;

    const catBarEl = $('#demoCatBar');
    const langBarEl = $('#demoLangBar');
    const deckWrap = $('#coverflowWrap');
    const deckEl = $('#coverflowDeck');
    const gridEl = $('#demoGrid');
    const dotsEl = $('#railDots');
    const counterEl = $('#demoCounter');
    const prevBtn = $('#prevDemoBtn');
    const nextBtn = $('#nextDemoBtn');
    const viewToggle = $('#deckViewToggle');
    const theaterEl = $('#theaterShell');
    const player = $('#demoPlayer');
    const badgesEl = $('#demoBadges');
    const headingEl = $('#demoHeading');
    const metaEl = $('#transcriptMeta');
    const turnsEl = $('#turnList');
    const jumpBarge = $('#jumpBarge');
    const jumpRecall = $('#jumpRecall');

    const CAT_LABELS = {
      all: 'All Demos',
      navigation: 'Navigation & Egocentric',
      proactive: 'Proactive Alerts',
      procedural: 'Procedural & Hands-On',
      dynamic: 'Dynamic & Long-Horizon'
    };

    let activeCat = 'all';
    let activeLang = 'all';
    let activeDemoIdx = 0;
    let currentTrackUrl = null;
    let activeTurnIdx = -1;
    let gridMode = false;

    function buildVtt(demo) {
      const isZh = demo.lang === 'zh';
      const userPrefix = isZh ? '用户：' : 'User: ';
      const aiPrefix = isZh ? 'StreamDLM：' : 'StreamDLM: ';
      const lines = ['WEBVTT', ''];
      demo.turns.forEach((t, i) => {
        const qEnd = t.qEnd ? Math.min(t.qEnd, t.answerStart - 0.08) : Math.max(t.start + 0.8, t.answerStart - 0.08);
        lines.push(`${i * 2 + 1}`);
        lines.push(`${fmtVtt(t.start)} --> ${fmtVtt(qEnd)}`);
        lines.push(`${userPrefix}${t.q}`);
        lines.push('');
        lines.push(`${i * 2 + 2}`);
        lines.push(`${fmtVtt(t.answerStart)} --> ${fmtVtt(t.end)}`);
        lines.push(`${aiPrefix}${t.a}`);
        lines.push('');
      });
      return URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/vtt' }));
    }

    function tagClass(tag) {
      const lower = (tag || '').toLowerCase();
      if (lower.includes('proactive') || lower.includes('主动')) return 'turn-tag proactive';
      if (lower.includes('barge') || lower.includes('interrupt') || lower.includes('打断')) return 'turn-tag barge';
      if (lower.includes('false') || lower.includes('premise') || lower.includes('纠错')) return 'turn-tag premise';
      if (lower.includes('recall') || lower.includes('回溯') || lower.includes('compare') || lower.includes('对比')) return 'turn-tag recall';
      if (lower.includes('ocr')) return 'turn-tag ocr';
      return 'turn-tag';
    }

    function cfTagTone(label) {
      const s = (label || '').toLowerCase();
      if (s.includes('interrupt') || s.includes('打断')) return 'interrupt';
      if (s.includes('proactive') || s.includes('alert') || s.includes('主动')) return 'proactive';
      if (s.includes('false') || s.includes('premise') || s.includes('纠错')) return '';
      if (s.includes('ocr') || s.includes('subtitle') || s.includes('caption') || s.includes('招牌') || s.includes('横幅')) return 'ocr';
      return 'neutral';
    }

    function cardExcerpt(d) {
      if (!d.turns || !d.turns.length) return '';
      // Prefer a highlight turn (proactive, interrupt, false-premise, or first turn)
      const pick = d.turns.find(t => {
        const tg = (t.tag || '').toLowerCase();
        return tg.includes('proactive') || tg.includes('主动') || tg.includes('false') || tg.includes('纠错') || tg.includes('barge') || tg.includes('打断');
      }) || d.turns[0];
      return pick.a || pick.q || '';
    }

    function matchesFilters(d) {
      const catOk = activeCat === 'all' || (d.category || 'navigation') === activeCat;
      const langOk = activeLang === 'all' || d.lang === activeLang;
      return catOk && langOk;
    }

    function getVisible() {
      return DEMOS.map((d, i) => ({ d, i })).filter(({ d }) => matchesFilters(d));
    }

    function highlightTurn(idx, scrollIntoView = false) {
      if (idx === activeTurnIdx) return;
      activeTurnIdx = idx;
      const btns = $$('.turn-btn', turnsEl);
      btns.forEach((b, i) => b.classList.toggle('active', i === idx));
      if (scrollIntoView && idx >= 0 && btns[idx]) {
        const el = btns[idx];
        const top = el.offsetTop - turnsEl.clientHeight * 0.3;
        turnsEl.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }
    }

    function seekTo(sec, autoplay = true) {
      const apply = () => {
        player.currentTime = Math.max(0, sec);
        if (autoplay) player.play().catch(() => {});
      };
      if (player.readyState >= 1) apply();
      else player.addEventListener('loadedmetadata', apply, { once: true });
    }

    function renderCatBar() {
      if (!catBarEl) return;
      const cats = ['all', 'navigation', 'proactive', 'procedural', 'dynamic'];
      const items = cats.map(c => {
        const cnt = c === 'all'
          ? DEMOS.filter(d => activeLang === 'all' || d.lang === activeLang).length
          : DEMOS.filter(d => (d.category || 'navigation') === c && (activeLang === 'all' || d.lang === activeLang)).length;
        return { c, cnt };
      }).filter(it => it.c === 'all' || it.cnt > 0);

      // If active category vanished due to language filter, reset to all
      if (!items.some(it => it.c === activeCat)) activeCat = 'all';

      catBarEl.innerHTML = items.map(({ c, cnt }) => `
        <button class="cbtn ${activeCat === c ? 'active' : ''}" type="button" role="tab" aria-selected="${activeCat === c}" data-cat="${c}">
          <span>${CAT_LABELS[c] || c}</span>
          <span class="cbtn-count">${cnt}</span>
        </button>
      `).join('');

      $$('.cbtn', catBarEl).forEach(btn => {
        btn.addEventListener('click', () => {
          activeCat = btn.dataset.cat;
          renderCatBar();
          const vis = getVisible();
          if (vis.length && !vis.some(v => v.i === activeDemoIdx)) {
            loadDemo(vis[0].i);
          } else {
            renderDeck();
            renderGrid();
          }
        });
      });
    }

    function renderLangBar() {
      if (!langBarEl) return;
      const enCount = DEMOS.filter(d => d.lang === 'en').length;
      const zhCount = DEMOS.filter(d => d.lang === 'zh').length;
      if (!enCount || !zhCount) {
        langBarEl.innerHTML = '';
        return;
      }
      const opts = [
        { id: 'all', label: `All (${DEMOS.length})` },
        { id: 'en', label: `English (${enCount})` },
        { id: 'zh', label: `中文 (${zhCount})` }
      ];
      langBarEl.innerHTML = opts.map(o => `
        <button class="lbtn ${activeLang === o.id ? 'active' : ''}" type="button" data-lang="${o.id}">${o.label}</button>
      `).join('');

      $$('.lbtn', langBarEl).forEach(btn => {
        btn.addEventListener('click', () => {
          activeLang = btn.dataset.lang;
          renderLangBar();
          renderCatBar();
          const vis = getVisible();
          if (vis.length && !vis.some(v => v.i === activeDemoIdx)) {
            loadDemo(vis[0].i);
          } else {
            renderDeck();
            renderGrid();
          }
        });
      });
    }

    function circularOffset(pos, center, n) {
      if (n <= 1) return 0;
      let diff = pos - center;
      if (diff > n / 2) diff -= n;
      if (diff < -n / 2) diff += n;
      return diff;
    }

    function renderDeck() {
      if (!deckEl) return;
      const visible = getVisible();
      const n = visible.length;
      if (!n) return;
      let centerPos = visible.findIndex(v => v.i === activeDemoIdx);
      if (centerPos < 0) centerPos = 0;

      // Update counter
      if (counterEl) {
        counterEl.textContent = `${String(centerPos + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
      }

      // Build or update cards cleanly
      const existing = $$('.cf-card', deckEl);
      const sameSet = existing.length === n && existing.every((el, idx) => Number(el.dataset.demo) === visible[idx].i);

      if (!sameSet) {
        deckEl.innerHTML = visible.map(({ d, i }) => {
          const langLabel = d.lang === 'zh' ? 'ZH' : 'EN';
          const tagsHtml = d.badges.slice(0, 3).map(b => `<span class="cf-tag ${cfTagTone(b)}">${b}</span>`).join('');
          return `
            <article class="cf-card" role="tab" tabindex="0" data-demo="${i}" data-pos="hidden">
              <div class="cf-thumb">
                <img src="${d.poster}" alt="${d.title}" loading="lazy">
                <span class="cf-rec-tag">${langLabel}</span>
              </div>
              <div class="cf-body">
                <h3 class="cf-title">${d.title}</h3>
                <div class="cf-tags">${tagsHtml}</div>
                <p class="cf-excerpt">${cardExcerpt(d)}</p>
                <div class="cf-action">
                  <span>Play Demo &nearr;</span>
                  <small>${fmtTime(d.duration)} &mdash; ${d.turns.length} turns</small>
                </div>
              </div>
            </article>
          `;
        }).join('');

        $$('.cf-card', deckEl).forEach(card => {
          const onPick = () => {
            const demoIdx = Number(card.dataset.demo);
            const pos = card.dataset.pos;
            if (pos === '0') {
              // Center card clicked: jump straight to synchronized player and play
              theaterEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
              setTimeout(() => {
                player.muted = false;
                player.play().catch(() => {});
              }, 260);
            } else {
              const dir = Number(pos) > 0 ? 'next' : 'prev';
              loadDemo(demoIdx, dir);
            }
          };
          card.addEventListener('click', onPick);
          card.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onPick();
            }
          });
        });
      }

      // Position every card in the 3D fan deck
      $$('.cf-card', deckEl).forEach((card, idx) => {
        const off = circularOffset(idx, centerPos, n);
        let posAttr = 'hidden';
        if (off === 0) posAttr = '0';
        else if (off === -1 || off === 1) posAttr = String(off);
        else if ((off === -2 || off === 2) && n >= 5) posAttr = String(off);
        card.dataset.pos = posAttr;
        card.setAttribute('aria-selected', String(off === 0));
      });

      // Render dot pagination
      if (dotsEl) {
        dotsEl.innerHTML = visible.map(({ i }, idx) => `
          <button class="rdot ${idx === centerPos ? 'active' : ''}" type="button" aria-label="Show demo ${idx + 1}" data-demo="${i}"></button>
        `).join('');
        $$('.rdot', dotsEl).forEach(dot => {
          dot.addEventListener('click', () => loadDemo(Number(dot.dataset.demo)));
        });
      }
    }

    function renderGrid() {
      if (!gridEl) return;
      const visible = getVisible();
      gridEl.innerHTML = visible.map(({ d, i }) => {
        const topTone = cfTagTone(d.badges[0]);
        return `
          <button class="dcard ${i === activeDemoIdx ? 'active' : ''}" type="button" data-demo="${i}">
            <div class="dcard-thumb">
              <img src="${d.poster}" alt="${d.title}" loading="lazy">
              <span class="dcard-pill ${topTone}"><i></i>${d.badges[0] || 'Demo'}</span>
              <span class="dcard-meta-br">
                <span class="dcard-lang">${d.lang === 'zh' ? 'ZH' : 'EN'}</span>
                <span class="dcard-dur">${fmtTime(d.duration)}</span>
              </span>
            </div>
            <div class="dcard-body">
              <span class="dcard-title">${d.title}</span>
              <span class="dcard-excerpt">${cardExcerpt(d)}</span>
              <span class="dcard-tags">${d.badges.slice(0, 3).map(b => `<span class="dtag ${cfTagTone(b)}">${b}</span>`).join('')}</span>
            </div>
          </button>
        `;
      }).join('');

      $$('.dcard', gridEl).forEach(btn => {
        btn.addEventListener('click', () => {
          loadDemo(Number(btn.dataset.demo));
          theaterEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      });
    }

    function stepDemo(delta) {
      const visible = getVisible();
      if (!visible.length) return;
      const curPos = Math.max(0, visible.findIndex(v => v.i === activeDemoIdx));
      const nextPos = (curPos + delta + visible.length) % visible.length;
      loadDemo(visible[nextPos].i, delta > 0 ? 'next' : 'prev');
    }

    function loadDemo(idx, flipDir = null) {
      activeDemoIdx = idx;
      activeTurnIdx = -1;
      const demo = DEMOS[idx];
      const isZh = demo.lang === 'zh';

      if (flipDir && theaterEl) {
        const cls = flipDir === 'next' ? 'flipping-next' : 'flipping-prev';
        theaterEl.classList.add(cls);
        setTimeout(() => theaterEl.classList.remove(cls), 200);
      }

      renderCatBar();
      renderDeck();
      renderGrid();

      headingEl.textContent = demo.title;
      if (metaEl) {
        metaEl.textContent = isZh ? '中文字幕时间轴（原声中文）' : 'English timeline (original audio in English)';
      }
      badgesEl.innerHTML = demo.badges.map(b => `<span class="sbadge">${b}</span>`).join('');

      $$('track', player).forEach(t => t.remove());
      if (currentTrackUrl) URL.revokeObjectURL(currentTrackUrl);
      currentTrackUrl = buildVtt(demo);

      player.pause();
      player.poster = demo.poster;
      player.src = demo.video;

      const track = document.createElement('track');
      track.kind = 'subtitles';
      track.label = isZh ? '中文' : 'English';
      track.srclang = isZh ? 'zh' : 'en';
      track.src = currentTrackUrl;
      track.default = false;
      player.appendChild(track);
      player.load();

      turnsEl.innerHTML = demo.turns.map((t, i) => `
        <button class="turn-btn" type="button" data-idx="${i}" data-start="${t.start}">
          <span class="turn-top">
            <span class="turn-ts">Q${i + 1} (${fmtTime(t.start)})</span>
            <span class="${tagClass(t.tag)}">${t.tag}</span>
          </span>
          <span class="turn-q">${t.q}</span>
          ${t.waitNote ? `<span class="turn-wait">${t.waitNote}</span>` : ''}
          <span class="turn-a"><em>${fmtTime(t.answerStart)}</em>${t.a}</span>
        </button>
      `).join('');
      turnsEl.scrollTop = 0;

      $$('.turn-btn', turnsEl).forEach(btn => {
        btn.addEventListener('click', () => {
          const tIdx = Number(btn.dataset.idx);
          highlightTurn(tIdx, false);
          seekTo(Number(btn.dataset.start), true);
        });
      });

      if (demo.proactiveTurns && demo.proactiveTurns.length >= 1) {
        const p1 = demo.proactiveTurns[0] - 1;
        const p2 = (demo.proactiveTurns[1] || demo.proactiveTurns[0]) - 1;
        const t1 = demo.turns[p1];
        const t2 = demo.turns[p2];
        jumpBarge.innerHTML = isZh ? `主动提醒 1 (${fmtTime(t1.answerStart)}) &rarr;` : `Alert 1 (${fmtTime(t1.answerStart)}) &rarr;`;
        jumpRecall.innerHTML = demo.proactiveTurns.length >= 2
          ? (isZh ? `主动提醒 2 (${fmtTime(t2.answerStart)}) &rarr;` : `Alert 2 (${fmtTime(t2.answerStart)}) &rarr;`)
          : (isZh ? '从头播放 &rarr;' : 'Start of clip &rarr;');
        jumpBarge.onclick = () => {
          if (t1) {
            highlightTurn(p1, true);
            seekTo(Math.max(t1.start, t1.answerStart - 3.5), true);
          }
        };
        jumpRecall.onclick = () => {
          if (demo.proactiveTurns.length >= 2 && t2) {
            highlightTurn(p2, true);
            seekTo(Math.max(t2.start, t2.answerStart - 3.5), true);
          } else {
            highlightTurn(0, true);
            seekTo(0, true);
          }
        };
      } else if (demo.bargeInPair && demo.bargeInPair.length >= 1) {
        const bargeIdx = (demo.bargeInPair[0] || 1) - 1;
        const recallIdx = (demo.recallTurn || demo.turns.length) - 1;
        jumpBarge.innerHTML = isZh ? '打断问答 &rarr;' : 'Live interrupt &rarr;';
        jumpRecall.innerHTML = isZh ? '历史回溯 &rarr;' : 'Recall &rarr;';
        jumpBarge.onclick = () => {
          const target = demo.turns[bargeIdx];
          if (target) {
            highlightTurn(bargeIdx, true);
            seekTo(target.start, true);
          }
        };
        jumpRecall.onclick = () => {
          const target = demo.turns[recallIdx];
          if (target) {
            highlightTurn(recallIdx, true);
            seekTo(target.start, true);
          }
        };
      } else {
        const firstIdx = 0;
        const recallIdx = (demo.recallTurn || demo.turns.length) - 1;
        jumpBarge.innerHTML = isZh ? '开场问答 &rarr;' : 'Opening Q1 &rarr;';
        jumpRecall.innerHTML = isZh ? '历史回溯 &rarr;' : 'Recall &rarr;';
        jumpBarge.onclick = () => {
          const target = demo.turns[firstIdx];
          if (target) {
            highlightTurn(firstIdx, true);
            seekTo(target.start, true);
          }
        };
        jumpRecall.onclick = () => {
          const target = demo.turns[recallIdx];
          if (target) {
            highlightTurn(recallIdx, true);
            seekTo(target.start, true);
          }
        };
      }
    }

    if (prevBtn) prevBtn.addEventListener('click', () => stepDemo(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepDemo(1));

    if (viewToggle && deckWrap && gridEl) {
      viewToggle.addEventListener('click', () => {
        gridMode = !gridMode;
        viewToggle.setAttribute('aria-pressed', String(gridMode));
        viewToggle.textContent = gridMode ? '3D Coverflow' : 'Grid View';
        deckWrap.hidden = gridMode;
        gridEl.hidden = !gridMode;
      });
    }

    // Touch swipe on the 3D Coverflow stage
    let touchX = null;
    if (deckWrap) {
      deckWrap.addEventListener('touchstart', e => {
        touchX = e.touches[0]?.clientX ?? null;
      }, { passive: true });
      deckWrap.addEventListener('touchend', e => {
        if (touchX === null) return;
        const dx = (e.changedTouches[0]?.clientX ?? touchX) - touchX;
        touchX = null;
        if (Math.abs(dx) > 40) stepDemo(dx < 0 ? 1 : -1);
      }, { passive: true });
    }

    // Keyboard Left/Right navigation when demos section is visible
    document.addEventListener('keydown', e => {
      if (e.target.closest('input, textarea, select')) return;
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const sec = $('#demos');
      if (!sec) return;
      const r = sec.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.7 && r.bottom > window.innerHeight * 0.3) {
        stepDemo(e.key === 'ArrowRight' ? 1 : -1);
      }
    });

    player.addEventListener('timeupdate', () => {
      const demo = DEMOS[activeDemoIdx];
      const t = player.currentTime;
      let match = -1;
      for (let i = 0; i < demo.turns.length; i++) {
        const turn = demo.turns[i];
        if (t >= turn.start - 0.15 && t <= turn.end + 0.6) {
          match = i;
        }
      }
      if (match >= 0) highlightTurn(match, true);
    });

    renderLangBar();
    renderCatBar();
    loadDemo(0);
  }

  /* ==================== Native Dark Animated Method Framework ==================== */
  function initFrameworkAnim() {
    const panel = $('#frameworkPanel');
    const bar = $('#fwBar');
    const note = $('#fwStepNote');
    const replayBtn = $('#fwReplay');
    if (!panel || !bar) return;

    const chips = $$('.fw-chip', panel);
    const notes = [
      'Step 1 / 6 — Merged long-term chunks and recent stream frames stay in context; pre-answer gate outputs <wait>.',
      'Step 2 / 6 — Next video frame enters the sliding window; gate maintains silence without leaking response tokens.',
      'Step 3 / 6 — User query Q arrives; pre-answer gate flips to <answer> and directly reuses the exact KV snapshot.',
      'Step 4 / 6 — Parallel diffusion block denoises multiple tokens concurrently against the frozen intra-block snapshot.',
      'Step 5 / 6 — One clean forward pass commits Block 1 KV states and refreshes the snapshot with newly arrived frames.',
      'Step 6 / 6 — Next block denoises in parallel until EOS while the live video stream continues uninterrupted.'
    ];

    let timer = null;
    let step = -1;

    function applyStep(s) {
      chips.forEach(c => {
        const cs = Number(c.dataset.step);
        c.classList.toggle('lit', cs <= s);
      });
      bar.style.width = `${(((s + 1) / notes.length) * 100).toFixed(1)}%`;
      if (note) note.textContent = notes[s] || notes[0];
    }

    function startReplay() {
      if (timer) clearInterval(timer);
      step = 0;
      applyStep(0);
      timer = setInterval(() => {
        step += 1;
        if (step >= notes.length) {
          clearInterval(timer);
          timer = null;
          return;
        }
        applyStep(step);
      }, 900);
    }

    if (replayBtn) replayBtn.addEventListener('click', startReplay);

    if ('IntersectionObserver' in window) {
      let played = false;
      const obs = new IntersectionObserver(entries => {
        if (entries.some(e => e.isIntersecting) && !played) {
          played = true;
          startReplay();
          obs.disconnect();
        }
      }, { threshold: 0.28 });
      obs.observe(panel);
    } else {
      applyStep(notes.length - 1);
    }
  }

  /* ==================== Animated Benchmark Spotlight Cards ==================== */
  function initBenchmarkSpotlight() {
    const wrap = $('#benchSpotlight');
    const replayBtn = $('#benchReplay');
    if (!wrap) return;

    const CARDS = [
      {
        title: 'OVO-Bench',
        sub: 'Overall accuracy (%)',
        max: 75,
        suffix: '%',
        decimals: 2,
        rows: [
          { name: 'StreamDLM-8B', val: 68.68, tone: 'ours' },
          { name: 'AURA (8B)', val: 65.30, tone: '' },
          { name: 'StreamDLM-4B', val: 64.36, tone: 'ours ours-alt' },
          { name: 'Foresight (8B)', val: 62.16, tone: '' },
          { name: 'MOSS-VL-Realtime (11B)', val: 58.56, tone: '' }
        ]
      },
      {
        title: 'StreamingBench-PO',
        sub: 'Proactive output (%)',
        max: 72,
        suffix: '%',
        decimals: 2,
        rows: [
          { name: 'StreamDLM-8B', val: 65.60, tone: 'ours' },
          { name: 'StreamDLM-4B', val: 56.80, tone: 'ours ours-alt' },
          { name: 'MOSS-VL-Realtime (11B)', val: 49.20, tone: '' },
          { name: 'ViSpeak (7B)', val: 44.40, tone: '' },
          { name: 'AURA (8B)', val: 36.40, tone: '' }
        ]
      },
      {
        title: 'OVBench',
        sub: 'Streaming average (%)',
        max: 72,
        suffix: '%',
        decimals: 2,
        rows: [
          { name: 'StreamDLM-8B', val: 65.99, tone: 'ours' },
          { name: 'StreamForest (7B)', val: 65.37, tone: '' },
          { name: 'VideoChat3 (4B)', val: 62.50, tone: '' },
          { name: 'JoyAI-VL-Interaction (8B)', val: 62.30, tone: '' },
          { name: 'AURA (8B)', val: 58.30, tone: '' }
        ]
      },
      {
        title: 'Throughput',
        sub: 'Decoding speed (tok/s)',
        max: 205,
        suffix: '',
        decimals: 1,
        rows: [
          { name: 'StreamDLM-4B', val: 194.4, tone: 'ours' },
          { name: 'StreamDLM-8B', val: 139.1, tone: 'ours ours-alt' },
          { name: 'AURA (8B)', val: 86.4, tone: '' },
          { name: 'StreamForest (7B)', val: 46.8, tone: '' },
          { name: 'MOSS-VL-Realtime (11B)', val: 19.0, tone: '' }
        ]
      }
    ];

    wrap.innerHTML = CARDS.map(card => `
      <article class="spot-card">
        <div class="spot-head">
          <strong>${card.title}</strong>
          <span>${card.sub}</span>
        </div>
        <div class="spot-bars">
          ${card.rows.map(r => {
            const pct = Math.min(100, (r.val / card.max) * 100).toFixed(1);
            return `
              <div class="spot-row ${r.tone}">
                <div class="spot-meta">
                  <span class="spot-name">${r.name}</span>
                  <span class="spot-val" data-target="${r.val}" data-dec="${card.decimals}" data-suf="${card.suffix}">${r.val.toFixed(card.decimals)}${card.suffix}</span>
                </div>
                <div class="spot-track"><div class="spot-fill" data-pct="${pct}" style="width:${pct}%"></div></div>
              </div>
            `;
          }).join('')}
        </div>
      </article>
    `).join('');

    let rafId = null;
    function animateBars() {
      if (rafId) cancelAnimationFrame(rafId);
      const fills = $$('.spot-fill', wrap);
      const vals = $$('.spot-val', wrap);
      fills.forEach(f => { f.style.transition = 'none'; f.style.width = '0%'; });
      void wrap.offsetWidth;
      fills.forEach(f => { f.style.transition = ''; f.style.width = `${f.dataset.pct}%`; });

      const t0 = performance.now();
      const dur = 760;
      const tick = now => {
        const p = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        vals.forEach(v => {
          const target = parseFloat(v.dataset.target);
          const dec = Number(v.dataset.dec);
          v.textContent = `${(target * eased).toFixed(dec)}${v.dataset.suf}`;
        });
        if (p < 1) rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }

    if (replayBtn) replayBtn.addEventListener('click', animateBars);

    if ('IntersectionObserver' in window) {
      let played = false;
      const obs = new IntersectionObserver(entries => {
        if (entries.some(e => e.isIntersecting) && !played) {
          played = true;
          animateBars();
          obs.disconnect();
        }
      }, { threshold: 0.25 });
      obs.observe(wrap);
    }
  }

  /* ==================== Qualitative Tabs ==================== */
  function initQualitative() {
    const ITEMS = [
      {
        id: 'rt',
        label: 'Real-Time Interaction',
        title: 'Qualitative Comparison: Real-Time Interaction',
        img: 'assets/figures/qualitative_rt.png',
        caption: '<strong>Real-time interaction.</strong> StreamDLM accurately tracks spatial relations, visual attributes, and dynamic scene states as frames unfold, avoiding the temporal lag and hallucinations observed in autoregressive baselines.'
      },
      {
        id: 'po',
        label: 'Proactive Output',
        title: 'Qualitative Comparison: Proactive Output',
        img: 'assets/figures/qualitative_po.png',
        caption: '<strong>Proactive output.</strong> Pre-answer gating stays silent while awaiting evidence and triggers concise answers at the precise event onset, outperforming baselines that either fire prematurely or miss the visual cue.'
      },
      {
        id: 'bt',
        label: 'Backward Tracing',
        title: 'Qualitative Comparison: Backward Tracing',
        img: 'assets/figures/qualitative_bt.png',
        caption: '<strong>Backward tracing &amp; historical recall.</strong> By retaining recent frames at full fidelity while merging older visual chunks into long-term memory, StreamDLM retrieves earlier actions and object locations long after they leave the camera view.'
      }
    ];

    const tabs = $('#qualTabs');
    const img = $('#qualImg');
    const zoomBtn = $('#qualZoomBtn');
    const caption = $('#qualCaption');
    if (!tabs || !img) return;

    function select(i) {
      const it = ITEMS[i];
      $$('.mbtn', tabs).forEach((b, k) => {
        b.classList.toggle('active', k === i);
        b.setAttribute('aria-selected', String(k === i));
      });
      img.src = it.img;
      img.alt = it.title;
      zoomBtn.dataset.zoom = it.img;
      zoomBtn.dataset.title = it.title;
      caption.innerHTML = it.caption;
    }

    tabs.innerHTML = ITEMS.map((it, i) => `
      <button class="mbtn ${i === 0 ? 'active' : ''}" type="button" role="tab" aria-selected="${i === 0}" data-q="${i}">${it.label}</button>
    `).join('');

    $$('.mbtn', tabs).forEach(b => b.addEventListener('click', () => select(Number(b.dataset.q))));
    select(0);
  }

  /* ==================== References & Superscript Citations ==================== */
  const refOrder = typeof REFS !== 'undefined' ? Object.keys(REFS) : [];
  const refIndex = Object.fromEntries(refOrder.map((k, i) => [k, i + 1]));

  function citeHtml(key) {
    const n = refIndex[key];
    if (!n) return '';
    return `<sup class="cite"><a href="#ref-${n}" data-jump-ref="${n}">[${n}]</a></sup>`;
  }

  function hydrateInlineCitations(root = document) {
    $$('sup.cite[data-ref]', root).forEach(el => {
      const n = refIndex[el.dataset.ref];
      if (!n) return;
      el.innerHTML = `<a href="#ref-${n}" data-jump-ref="${n}">[${n}]</a>`;
    });
  }

  function initReferences() {
    if (!refOrder.length) return;
    const list = $('#refList');
    const moreBtn = $('#refMore');
    const INITIAL = 8;
    let expanded = false;

    list.innerHTML = refOrder.map((k, i) => {
      const n = i + 1;
      const [authors, title, venue] = REFS[k];
      return `
        <li class="ref-item ${n > INITIAL ? 'hidden-ref' : ''}" id="ref-${n}">
          <span class="ref-num">[${n}]</span>
          <div>${authors} <span class="ref-title">${title}</span> <span class="ref-venue">${venue}</span></div>
        </li>`;
    }).join('');

    function setExpanded(state) {
      expanded = state;
      $$('.ref-item', list).forEach((li, i) => {
        li.classList.toggle('hidden-ref', !expanded && i >= INITIAL);
      });
      moreBtn.setAttribute('aria-expanded', String(expanded));
      moreBtn.textContent = expanded
        ? 'Show fewer references'
        : `Show all ${refOrder.length} references`;
    }

    moreBtn.addEventListener('click', () => setExpanded(!expanded));
    setExpanded(false);

    document.addEventListener('click', e => {
      const link = e.target.closest('a[data-jump-ref]');
      if (!link) return;
      e.preventDefault();
      const n = Number(link.dataset.jumpRef);
      if (n > INITIAL && !expanded) setExpanded(true);
      const target = $(`#ref-${n}`);
      if (!target) return;
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      target.classList.remove('flash');
      void target.offsetWidth;
      target.classList.add('flash');
      setTimeout(() => target.classList.remove('flash'), 1800);
    });
  }

  /* ==================== Academic Tables ==================== */
  function cellClass(rank) {
    if (rank === 1) return 'best';
    if (rank === 2) return 'second';
    return '';
  }

  function initTables() {
    if (typeof TABLES === 'undefined') return;

    const filterWrap = $('#mainFilters');
    const mainWrap = $('#mainTableWrap');
    const GROUPS = [
      { id: 'all',       label: 'All (24)' },
      { id: 'Streaming', label: 'Streaming (17)' },
      { id: 'Offline',   label: 'Offline (4)' },
      { id: 'Backbones', label: 'Backbones (3)' }
    ];

    const GROUP_LABELS = {
      Offline: 'Offline Video Models',
      Streaming: 'Streaming Video Models',
      Backbones: 'Base VLM Backbones',
      StreamDLM: 'StreamDLM (Ours)'
    };

    function renderMain(filterId) {
      const rows = TABLES.main.filter(r => {
        if (filterId === 'all') return true;
        if (filterId === 'Streaming') return r.group === 'Streaming' || r.group === 'StreamDLM';
        return r.group === filterId || r.group === 'StreamDLM';
      });

      let lastGroup = '';
      const body = rows.map(r => {
        let sub = '';
        if (r.group !== lastGroup) {
          lastGroup = r.group;
          sub = `<tr class="subhead"><td colspan="11">${GROUP_LABELS[r.group] || r.group}</td></tr>`;
        }
        const isOurs = r.group === 'StreamDLM';
        const tds = r.cells.map((c, ci) => {
          const cls = ci === 0 ? 'center' : cellClass(c.rank);
          return `<td class="${cls}">${c.value}</td>`;
        }).join('');
        return `${sub}<tr class="${isOurs ? 'ours' : ''}"><td class="left">${r.name}</td>${tds}</tr>`;
      }).join('');

      mainWrap.innerHTML = `
        <table class="acad">
          <thead>
            <tr>
              <th rowspan="3" class="left">Model</th>
              <th rowspan="3" class="center">Params</th>
              <th colspan="7" class="group-head">Perception &amp; Memory</th>
              <th colspan="2" class="group-head">Proactive Response</th>
            </tr>
            <tr>
              <th>OVO-Bench</th>
              <th>StreamingBench</th>
              <th>OVBench</th>
              <th colspan="3" class="center">SVCBench</th>
              <th>RTV-Bench</th>
              <th>StreamingBench</th>
              <th>OVO-Timing</th>
            </tr>
            <tr>
              <th>Overall</th>
              <th>Real-Time</th>
              <th>Avg.</th>
              <th>GPA</th>
              <th>MoC</th>
              <th>UDA</th>
              <th>Score</th>
              <th>PO</th>
              <th>Mean F1</th>
            </tr>
          </thead>
          <tbody>${body}</tbody>
        </table>`;
    }

    filterWrap.innerHTML = GROUPS.map((g, i) => `
      <button class="fpill ${i === 0 ? 'active' : ''}" type="button" data-f="${g.id}">${g.label}</button>
    `).join('');

    $$('.fpill', filterWrap).forEach(btn => {
      btn.addEventListener('click', () => {
        $$('.fpill', filterWrap).forEach(b => b.classList.toggle('active', b === btn));
        renderMain(btn.dataset.f);
      });
    });
    renderMain('all');

    const effWrap = $('#effTableWrap');
    const maxTps = 194.4;
    const effRows = TABLES.eff.map(row => {
      const name = row[0].value;
      const isOurs = name === 'StreamDLM';
      const tpsVal = parseFloat(row[4].value);
      const pct = Math.min(100, (tpsVal / maxTps) * 100).toFixed(1);
      return `
        <tr class="${isOurs ? 'ours' : ''}">
          <td class="left">${name}</td>
          <td class="center">${row[1].value}</td>
          <td class="${cellClass(row[2].rank)}">${row[2].value}</td>
          <td class="${cellClass(row[3].rank)}">${row[3].value}</td>
          <td class="${cellClass(row[4].rank)}">
            <span class="tps-bar">
              <span>${row[4].value}</span>
              <span class="tps-track"><span class="tps-fill" style="width:${pct}%"></span></span>
            </span>
          </td>
        </tr>`;
    }).join('');

    effWrap.innerHTML = `
      <table class="acad">
        <thead>
          <tr>
            <th class="left">Model</th>
            <th class="center">Params</th>
            <th>TTFT (ms) &darr;</th>
            <th>Memory (GB) &darr;</th>
            <th>Throughput (TPS) &uarr;</th>
          </tr>
        </thead>
        <tbody>${effRows}</tbody>
      </table>`;

    const ctxWrap = $('#ctxTableWrap');
    const ctxRows = TABLES.context.map(row => {
      const label = row[0];
      const isOurs = label === 'Ours';
      const cells = row.slice(1).map(c => `<td class="${cellClass(c.rank)}">${c.value}</td>`).join('');
      return `<tr class="${isOurs ? 'ours' : ''}"><td class="left">${label}</td>${cells}</tr>`;
    }).join('');

    ctxWrap.innerHTML = `
      <table class="acad">
        <thead>
          <tr>
            <th rowspan="2" class="left">Configuration</th>
            <th colspan="2" class="group-head">OVO-Bench</th>
            <th colspan="3" class="group-head">OVBench</th>
            <th class="group-head">Str.</th>
          </tr>
          <tr>
            <th>RVP</th><th>FAR</th>
            <th>SP</th><th>FP</th><th>PM</th>
            <th>PO</th>
          </tr>
        </thead>
        <tbody>${ctxRows}</tbody>
      </table>`;

    const blkWrap = $('#blkTableWrap');
    const blkRows = TABLES.block.map(row => {
      const label = row[0];
      const isOurs = label === 'B=4';
      const cells = row.slice(1).map(c => `<td class="${cellClass(c.rank)}">${c.value}</td>`).join('');
      return `<tr class="${isOurs ? 'ours' : ''}"><td class="left">${label}</td>${cells}</tr>`;
    }).join('');

    blkWrap.innerHTML = `
      <table class="acad">
        <thead>
          <tr>
            <th rowspan="2" class="left">Block</th>
            <th colspan="3" class="group-head">OVO-Bench</th>
            <th colspan="2" class="group-head">StreamingBench</th>
            <th class="group-head">OVBench</th>
          </tr>
          <tr>
            <th>RVP</th><th>BT</th><th>FAR</th>
            <th>RT</th><th>PO</th>
            <th>Avg.</th>
          </tr>
        </thead>
        <tbody>${blkRows}</tbody>
      </table>`;
  }

  /* ==================== Lightbox & Copy BibTeX ==================== */
  function initLightbox() {
    const dlg = $('#lightbox');
    const img = $('#lbImg');
    const title = $('#lbTitle');
    const body = $('#lbBody');
    const zoomBtn = $('#lbZoom');
    const closeBtn = $('#lbClose');
    if (!dlg) return;

    document.addEventListener('click', e => {
      const trigger = e.target.closest('[data-zoom]');
      if (!trigger) return;
      img.src = trigger.dataset.zoom;
      img.alt = trigger.dataset.title || 'Enlarged figure';
      title.textContent = trigger.dataset.title || 'Figure viewer';
      body.classList.remove('zoomed');
      zoomBtn.textContent = 'Zoom in';
      dlg.showModal();
    });

    zoomBtn.addEventListener('click', () => {
      const z = body.classList.toggle('zoomed');
      zoomBtn.textContent = z ? 'Fit view' : 'Zoom in';
    });

    closeBtn.addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', e => {
      if (e.target === dlg) dlg.close();
    });
  }

  function initBibCopy() {
    const btn = $('#copyBib');
    const pre = $('#bibText');
    if (!btn || !pre) return;
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(pre.textContent);
        btn.textContent = 'Copied';
      } catch (_) {
        const range = document.createRange();
        range.selectNodeContents(pre);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        document.execCommand('copy');
        sel.removeAllRanges();
        btn.textContent = 'Copied';
      }
      setTimeout(() => { btn.textContent = 'Copy'; }, 1600);
    });
  }

  /* ==================== Boot ==================== */
  document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initPaperCharts();
    initCapabilitiesViz();
    initDemoTheater();
    initFrameworkAnim();
    initBenchmarkSpotlight();
    initQualitative();
    initTables();
    initLightbox();
    initBibCopy();
  });
})();
