export function initHueShiftPalette() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wraps = document.querySelectorAll('.case-hue-wrap');
  if (!wraps.length || reduceMotion) return;

  function hexToRgb(hex) {
    const m = hex.replace('#', '').match(/.{1,2}/g);
    return [parseInt(m[0], 16), parseInt(m[1], 16), parseInt(m[2], 16)];
  }
  function rgbToCmyk(rgb) {
    const [r, g, b] = rgb.map((c) => c / 255);
    const k = 1 - Math.max(r, g, b);
    if (k >= 1) return [0, 0, 0, 100];
    const c = (1 - r - k) / (1 - k);
    const m = (1 - g - k) / (1 - k);
    const y = (1 - b - k) / (1 - k);
    return [c, m, y, k].map((v) => Math.round(v * 100));
  }
  function hexToHsl(hex) {
    const rgb = hexToRgb(hex).map((c) => c / 255);
    const r = rgb[0], g = rgb[1], b = rgb[2];
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h, s;
    const l = (max + min) / 2;
    if (max === min) { h = s = 0; }
    else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h /= 6;
    }
    return [h * 360, s * 100, l * 100];
  }
  // Plain straight-line blend between the two flat hex values — the same
  // maths as a layer dissolve. Never strays off the line drawn between the
  // two brand colours the way rotating round the hue wheel could, so no
  // unrelated hue ever flashes through mid-shift.
  function rgbMix(hexA, hexB, t) {
    const a = hexToRgb(hexA), b = hexToRgb(hexB);
    const rgb = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
    const l = (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255 * 100; // perceptual luminance, same 0-100 scale hexToHsl's l used
    return { css: `rgb(${Math.round(rgb[0])},${Math.round(rgb[1])},${Math.round(rgb[2])})`, l };
  }

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const LIGHT_INK = '#F5F1EA', DARK_INK = '#2A2A2A';
  const renderers = [];

  wraps.forEach((wrap) => {
    const bandEls = wrap.querySelectorAll('.chp-band');
    const n = bandEls.length;
    if (n < 2 || wrap.classList.contains('is-animated')) return;
    wrap.classList.add('is-animated');
    const colors = [...bandEls].map((b) => b.dataset.hex);
    const phases = n - 1;
    const width = 100 / n;
    // 100vh of scroll per phase, regardless of how many colours a given
    // page has — so Sussex's single (2-colour) shift takes exactly as long
    // as each of Hally's three, not the whole 400vh stretched over one.
    wrap.style.height = (100 + phases * 100) + 'vh';

    const labels = [...bandEls].map((band, i) => {
      const hex = band.dataset.hex;
      const rgb = hexToRgb(hex);
      const cmyk = rgbToCmyk(rgb);
      const label = document.createElement('div');
      label.className = 'chp-label';
      label.innerHTML =
        `<p class="chp-name">${band.dataset.name}</p>` +
        '<div class="chp-details">' +
        `<p><span>Hex</span>${hex}</p>` +
        `<p><span>RGB</span>${rgb.join(', ')}</p>` +
        `<p><span>CMYK</span>${cmyk.join(', ')}</p>` +
        `<p><span>Pantone</span>${band.dataset.pantone || '—'}</p>` +
        '</div>';
      band.appendChild(label);
      band.style.left = (i * width) + '%';
      band.style.width = width + '%';
      return label;
    });

    function render() {
      const rect = wrap.getBoundingClientRect();
      const scrollable = wrap.offsetHeight - window.innerHeight;
      const p = clamp01(-rect.top / scrollable);
      const currentPhase = Math.min(phases - 1, Math.floor(p * phases));
      const localT = clamp01(p * phases - currentPhase);

      bandEls.forEach((band, i) => {
        const label = labels[i];
        if (i === 0) {
          band.style.background = colors[0];
          label.style.opacity = '1';
          label.style.color = hexToHsl(colors[0])[2] > 55 ? DARK_INK : LIGHT_INK;
          return;
        }
        const itsPhase = i - 1;
        let mixed, opacity;
        if (itsPhase < currentPhase) {
          mixed = rgbMix(colors[i - 1], colors[i], 1);
          opacity = 1;
        } else if (itsPhase === currentPhase) {
          mixed = rgbMix(colors[currentPhase], colors[currentPhase + 1], localT);
          opacity = clamp01((localT - 0.25) / 0.75); // fades in across the last 75% of the shift
        } else {
          mixed = rgbMix(colors[currentPhase], colors[currentPhase + 1], localT); // swept along with the active region
          opacity = 0;
        }
        band.style.background = mixed.css;
        label.style.opacity = String(opacity);
        label.style.color = mixed.l > 55 ? DARK_INK : LIGHT_INK;
      });
    }

    render();
    renderers.push(render);
  });

  if (!renderers.length) return;
  function onScroll() { renderers.forEach((r) => r()); }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
}
