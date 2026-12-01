(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  var WARN = '#d9534f';
  var TXT = 'var(--global-text-color)';
  var MUTED = 'var(--global-text-color-light)';
  var THEME = 'var(--global-theme-color)';
  var DIV = 'var(--global-divider-color)';

  function s(tag, attrs, text) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) { if (attrs.hasOwnProperty(k)) e.setAttribute(k, attrs[k]); }
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function h(tag, attrs, text) {
    var e = document.createElement(tag);
    for (var k in attrs) { if (attrs.hasOwnProperty(k)) e.setAttribute(k, attrs[k]); }
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function money(n) {
    return '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  function trim(str) { return str.replace(/\.0+$/, ''); }

  /* ---------- Widget A: share slider ---------- */
  function widgetA(root) {
    root.setAttribute('role', 'group');
    root.setAttribute('aria-label', 'Interactive chart: share of households earning $250,000 versus the smallest possible average income');

    var row = h('div', { 'class': 'markov-controls' });
    var lab = h('label', { 'for': 'markov-share-input' });
    var out = h('span', { 'class': 'markov-value' });
    lab.appendChild(document.createTextNode('Share of households earning $250,000: '));
    lab.appendChild(out);
    var inp = h('input', { type: 'range', id: 'markov-share-input', min: '0', max: '40', step: '1', value: '20' });
    row.appendChild(lab);
    row.appendChild(inp);
    root.appendChild(row);

    var W = 400, H = 262, L = 44, R = 388, T = 30, B = 205;
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'font-size': '13' });
    root.appendChild(svg);

    [0, 50, 100].forEach(function (v) {
      var y = B - (B - T) * v / 100;
      svg.appendChild(s('line', { x1: L, x2: R, y1: y, y2: y, stroke: DIV, 'stroke-width': 1 }));
      svg.appendChild(s('text', { x: L - 6, y: y + 4, 'text-anchor': 'end', fill: MUTED, 'font-size': '12' }, v + '%'));
    });
    svg.appendChild(s('line', { x1: L, x2: R, y1: B, y2: B, stroke: TXT, 'stroke-width': 1, opacity: '0.6' }));

    var bw = 100, cx0 = 137, cx1 = 295;
    var bar0 = s('rect', { x: cx0 - bw / 2, width: bw, rx: 3, fill: MUTED, opacity: '0.55' });
    var bar1 = s('rect', { x: cx1 - bw / 2, width: bw, rx: 3, fill: THEME });
    var t0 = s('text', { x: cx0, 'text-anchor': 'middle', fill: TXT, 'font-weight': '600' });
    var t1 = s('text', { x: cx1, 'text-anchor': 'middle', fill: TXT, 'font-weight': '600' });
    svg.appendChild(bar0); svg.appendChild(bar1); svg.appendChild(t0); svg.appendChild(t1);
    svg.appendChild(s('text', { x: cx0, y: B + 20, 'text-anchor': 'middle', fill: TXT }, '$0'));
    svg.appendChild(s('text', { x: cx1, y: B + 20, 'text-anchor': 'middle', fill: TXT }, '$250,000'));
    svg.appendChild(s('text', { x: (L + R) / 2, y: B + 40, 'text-anchor': 'middle', fill: MUTED, 'font-size': '12' }, 'share of households at each income'));

    var read = h('p', { 'class': 'markov-readout', role: 'status', 'aria-live': 'polite' });
    var avg = h('span', { 'class': 'markov-avg' });
    var note = h('span', { 'class': 'markov-note' });
    read.appendChild(avg);
    read.appendChild(document.createElement('br'));
    read.appendChild(note);
    root.appendChild(read);

    function draw() {
      var p = +inp.value;
      var q = 100 - p;
      var x = p * 2500;
      var bad = x > 50000;
      out.textContent = p + '%';
      var hq = (B - T) * q / 100, hp = (B - T) * p / 100;
      bar0.setAttribute('y', B - hq); bar0.setAttribute('height', hq);
      bar1.setAttribute('y', B - hp); bar1.setAttribute('height', hp);
      bar1.setAttribute('fill', bad ? WARN : THEME);
      t0.setAttribute('y', B - hq - 6); t0.textContent = q + '%';
      t1.setAttribute('y', B - hp - 6); t1.textContent = p + '%';
      avg.textContent = 'Smallest possible average: ' + money(x);
      var msg;
      if (p === 20) msg = 'Exactly the limit: everyone else must earn $0.';
      else if (bad) msg = 'Impossible: the average would exceed $50,000.';
      else msg = 'Possible with an average of $50,000.';
      note.textContent = msg;
      avg.style.color = note.style.color = bad ? WARN : '';
      svg.setAttribute('aria-label', 'Bar chart. ' + q + '% of households earn $0 and ' + p + '% earn $250,000. ' + avg.textContent + '. ' + msg);
    }
    inp.addEventListener('input', draw);
    draw();
  }

  /* ---------- Widget B: static proof figure ---------- */
  function widgetB(root) {
    root.setAttribute('role', 'group');
    root.setAttribute('aria-label', 'Figure: the line X lies on or above the step function a times the indicator of X at least a');
    var W = 420, H = 300, ox = 54, oy = 250, ux = 150, uy = 100; // a = 1 unit
    function px(x) { return ox + x * ux; }
    function py(y) { return oy - y * uy; }
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'font-size': '13',
      'aria-label': 'Plot with value of X on the horizontal axis. The line y equals X rises from the origin. The step function is 0 until X reaches a, then equals a. The gap between the line and the step is shaded.' });
    root.appendChild(svg);

    // shaded gaps
    var gapFill = { fill: THEME, 'fill-opacity': '0.2', stroke: 'none' };
    var g1 = { d: 'M' + px(0) + ' ' + py(0) + ' L' + px(1) + ' ' + py(0) + ' L' + px(1) + ' ' + py(1) + ' Z' };
    var g2 = { d: 'M' + px(1) + ' ' + py(1) + ' L' + px(2) + ' ' + py(1) + ' L' + px(2) + ' ' + py(2) + ' Z' };
    for (var k in gapFill) { g1[k] = gapFill[k]; g2[k] = gapFill[k]; }
    svg.appendChild(s('path', g1));
    svg.appendChild(s('path', g2));

    // axes
    svg.appendChild(s('line', { x1: px(0), y1: py(0), x2: px(2) + 6, y2: py(0), stroke: TXT, 'stroke-width': 1.2 }));
    svg.appendChild(s('line', { x1: px(0), y1: py(0), x2: px(0), y2: py(2) - 8, stroke: TXT, 'stroke-width': 1.2 }));
    svg.appendChild(s('line', { x1: px(1), y1: py(0), x2: px(1), y2: py(0) + 5, stroke: TXT, 'stroke-width': 1.2 }));
    svg.appendChild(s('line', { x1: px(0), y1: py(1), x2: px(0) - 5, y2: py(1), stroke: TXT, 'stroke-width': 1.2 }));
    svg.appendChild(s('text', { x: px(0), y: py(0) + 20, 'text-anchor': 'middle', fill: TXT }, '0'));
    svg.appendChild(s('text', { x: px(1), y: py(0) + 20, 'text-anchor': 'middle', fill: TXT }, 'a'));
    svg.appendChild(s('text', { x: px(0) - 9, y: py(1) + 4, 'text-anchor': 'end', fill: TXT }, 'a'));
    svg.appendChild(s('text', { x: px(2) + 6, y: py(0) + 20, 'text-anchor': 'end', fill: MUTED, 'font-size': '12' }, 'value of X'));

    // jump guide
    svg.appendChild(s('line', { x1: px(1), y1: py(0), x2: px(1), y2: py(1), stroke: MUTED, 'stroke-width': 1, 'stroke-dasharray': '3 3' }));

    // line y = x
    svg.appendChild(s('line', { x1: px(0), y1: py(0), x2: px(2), y2: py(2), stroke: THEME, 'stroke-width': 2.5, 'stroke-linecap': 'round' }));
    svg.appendChild(s('text', { x: px(2) + 8, y: py(2) + 4, fill: THEME, 'font-weight': '600' }, 'X'));

    // step function
    var stepAttrs = { stroke: TXT, 'stroke-width': 2.5, 'stroke-linecap': 'round' };
    function seg(x1, y1, x2, y2) {
      var a = { x1: px(x1), y1: py(y1), x2: px(x2), y2: py(y2) };
      for (var k in stepAttrs) a[k] = stepAttrs[k];
      svg.appendChild(s('line', a));
    }
    seg(0, 0, 0.94, 0);
    seg(1, 1, 2, 1);
    svg.appendChild(s('circle', { cx: px(1), cy: py(0), r: 4.5, fill: 'var(--global-bg-color)', stroke: TXT, 'stroke-width': 2 }));
    svg.appendChild(s('circle', { cx: px(1), cy: py(1), r: 4.5, fill: TXT, stroke: TXT, 'stroke-width': 2 }));
    svg.appendChild(s('text', { x: px(2), y: py(1) + 20, 'text-anchor': 'end', fill: TXT, 'font-weight': '600' }, 'a · 1{X ≥ a}'));

    // gap label with leader
    svg.appendChild(s('line', { x1: px(1.06), y1: py(0.42), x2: px(0.82), y2: py(0.22), stroke: MUTED, 'stroke-width': 1 }));
    svg.appendChild(s('text', { x: px(1.08), y: py(0.42) + 4, fill: MUTED, 'font-size': '12.5' }, 'what the bound'));
    svg.appendChild(s('text', { x: px(1.08), y: py(0.42) + 19, fill: MUTED, 'font-size': '12.5' }, 'throws away'));
  }

  /* ---------- Widget C: tail comparison ---------- */
  function erf(x) {
    var sign = x < 0 ? -1 : 1;
    x = Math.abs(x);
    var t = 1 / (1 + 0.3275911 * x);
    var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return sign * y;
  }
  function Phi(z) { return 0.5 * (1 + erf(z / Math.SQRT2)); }

  var MU = 50000;
  var MODELS = {
    aon: { label: 'All-or-nothing ($0 or $250,000)', tail: function (a) { return a <= 250000 ? 0.2 : 0; } },
    exp: { label: 'Exponential', tail: function (a) { return Math.exp(-a / MU); } },
    logn: { label: 'Log-normal (σ = 1)', tail: function (a) { return 1 - Phi((Math.log(a) - (Math.log(MU) - 0.5)) / 1); } }
  };

  function pctStr(p) { // p in percent
    if (p === 0) return '0%';
    if (p < 1) return p.toFixed(2) + '%';
    return trim(p.toFixed(1)) + '%';
  }
  function boundStr(p) {
    return (Math.abs(p - Math.round(p)) < 1e-9 ? String(Math.round(p)) : p.toFixed(1)) + '%';
  }

  function widgetC(root) {
    root.setAttribute('role', 'group');
    root.setAttribute('aria-label', 'Interactive chart: actual tail probability versus the Markov bound for three income distributions with mean $50,000');

    var row1 = h('div', { 'class': 'markov-controls' });
    var selLab = h('label', { 'for': 'markov-tail-model' }, 'Income distribution: ');
    var sel = h('select', { id: 'markov-tail-model' });
    [['aon', MODELS.aon.label], ['exp', MODELS.exp.label], ['logn', MODELS.logn.label]].forEach(function (o) {
      var op = h('option', { value: o[0] }, o[1]);
      sel.appendChild(op);
    });
    sel.value = 'exp';
    selLab.appendChild(sel);
    row1.appendChild(selLab);
    root.appendChild(row1);

    var row2 = h('div', { 'class': 'markov-controls' });
    var lab = h('label', { 'for': 'markov-tail-a' }, 'Cutoff a: ');
    var out = h('span', { 'class': 'markov-value' });
    lab.appendChild(out);
    var inp = h('input', { type: 'range', id: 'markov-tail-a', min: '25000', max: '500000', step: '5000', value: '250000' });
    row2.appendChild(lab); row2.appendChild(inp);
    root.appendChild(row2);

    var W = 440, H = 290, L = 46, R = 420, T = 26, B = 236;
    var A0 = 25000, A1 = 500000;
    function px(a) { return L + (a - A0) / (A1 - A0) * (R - L); }
    function py(p) { return B - p * (B - T); }
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'font-size': '12' });
    root.appendChild(svg);

    [0, 0.25, 0.5, 0.75, 1].forEach(function (v) {
      svg.appendChild(s('line', { x1: L, x2: R, y1: py(v), y2: py(v), stroke: DIV, 'stroke-width': 1 }));
      svg.appendChild(s('text', { x: L - 6, y: py(v) + 4, 'text-anchor': 'end', fill: MUTED, 'font-size': '12' }, Math.round(v * 100) + '%'));
    });
    [100000, 200000, 300000, 400000, 500000].forEach(function (a) {
      svg.appendChild(s('line', { x1: px(a), x2: px(a), y1: B, y2: B + 4, stroke: MUTED, 'stroke-width': 1 }));
      svg.appendChild(s('text', { x: px(a), y: B + 18, 'text-anchor': 'middle', fill: MUTED, 'font-size': '12' }, '$' + (a / 1000) + 'k'));
    });
    svg.appendChild(s('line', { x1: L, x2: R, y1: B, y2: B, stroke: TXT, 'stroke-width': 1, opacity: '0.6' }));
    svg.appendChild(s('text', { x: L, y: 14, fill: MUTED, 'font-size': '12' }, 'chance X is at least a'));
    svg.appendChild(s('text', { x: (L + R) / 2, y: B + 38, 'text-anchor': 'middle', fill: MUTED, 'font-size': '12' }, 'cutoff a'));

    // curves
    var boundPath = s('path', { fill: 'none', stroke: MUTED, 'stroke-width': 2, 'stroke-dasharray': '6 4' });
    var tailPath = s('path', { fill: 'none', stroke: THEME, 'stroke-width': 2.5, 'stroke-linejoin': 'round' });
    svg.appendChild(boundPath); svg.appendChild(tailPath);
    var marker = s('line', { y1: T, y2: B, stroke: TXT, 'stroke-width': 1, opacity: '0.4', 'stroke-dasharray': '2 3' });
    svg.appendChild(marker);
    var dotB = s('circle', { r: 4.5, fill: 'var(--global-bg-color)', stroke: MUTED, 'stroke-width': 2 });
    var dotT = s('circle', { r: 4.5, fill: THEME, stroke: 'var(--global-bg-color)', 'stroke-width': 1.5 });
    svg.appendChild(dotB); svg.appendChild(dotT);

    // legend (top right, empty region)
    var lx = R - 118, ly = T + 14;
    svg.appendChild(s('line', { x1: lx, x2: lx + 24, y1: ly, y2: ly, stroke: MUTED, 'stroke-width': 2, 'stroke-dasharray': '6 4' }));
    svg.appendChild(s('text', { x: lx + 30, y: ly + 4, fill: TXT, 'font-size': '12' }, 'Markov bound'));
    svg.appendChild(s('line', { x1: lx, x2: lx + 24, y1: ly + 20, y2: ly + 20, stroke: THEME, 'stroke-width': 2.5 }));
    svg.appendChild(s('text', { x: lx + 30, y: ly + 24, fill: TXT, 'font-size': '12' }, 'Actual'));

    var read = h('p', { 'class': 'markov-readout', role: 'status', 'aria-live': 'polite' });
    root.appendChild(read);

    function bound(a) { return Math.min(1, MU / a); }

    function curves() {
      var m = MODELS[sel.value];
      var d = '', dt = '';
      var step = 2500, a;
      for (a = A0; a <= A1; a += step) {
        d += (a === A0 ? 'M' : 'L') + px(a).toFixed(1) + ' ' + py(bound(a)).toFixed(1) + ' ';
      }
      var first = true;
      for (a = A0; a <= A1; a += step) {
        if (sel.value === 'aon' && a === 250000) {
          dt += (first ? 'M' : 'L') + px(a).toFixed(1) + ' ' + py(0.2).toFixed(1) + ' L' + px(a).toFixed(1) + ' ' + py(0).toFixed(1) + ' ';
          first = false; continue;
        }
        dt += (first ? 'M' : 'L') + px(a).toFixed(1) + ' ' + py(m.tail(a)).toFixed(1) + ' ';
        first = false;
      }
      boundPath.setAttribute('d', d);
      tailPath.setAttribute('d', dt);
    }

    function update() {
      var a = +inp.value;
      var m = MODELS[sel.value];
      var t = m.tail(a), b = bound(a);
      out.textContent = money(a);
      marker.setAttribute('x1', px(a)); marker.setAttribute('x2', px(a));
      dotB.setAttribute('cx', px(a)); dotB.setAttribute('cy', py(b));
      dotT.setAttribute('cx', px(a)); dotT.setAttribute('cy', py(t));
      var txt = 'Cutoff ' + money(a) + ': actual ' + pctStr(t * 100) + ', Markov bound ' + boundStr(b * 100);
      read.textContent = txt;
      svg.setAttribute('aria-label', 'Line chart for the ' + m.label + ' case. ' + txt + '.');
    }
    sel.addEventListener('change', function () { curves(); update(); });
    inp.addEventListener('input', update);
    curves();
    update();
  }

  function init() {
    var a = document.getElementById('markov-share');
    var b = document.getElementById('markov-proof');
    var c = document.getElementById('markov-tail');
    if (a) widgetA(a);
    if (b) widgetB(b);
    if (c) widgetC(c);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
