'use strict';
// Working figures for "Standard Flips of Discrepancy One".
// order:   the powers of z in one summand of the series (1), factor by factor (after Theorem 1.1).
// sectors: the two sectors of Section 4 on the universal cover (after Theorem 1.2).
function createPlateControls($, element) {
  const SVG = 'http://www.w3.org/2000/svg';
  const DIGITS = '₀₁₂₃₄₅₆₇₈₉', POWERS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  let current = null;

  const signed = n => n < 0 ? '−' + -n : String(n);
  const power = n => 'z' + (n < 0 ? '⁻' : '') + [...String(Math.abs(n))].map(c => POWERS[c]).join('');
  function drawn(name, attributes, text) {
    const el = document.createElementNS(SVG, name);
    for (const [key, value] of Object.entries(attributes)) el.setAttribute(key, value);
    if (text !== undefined) el.textContent = text;
    return el;
  }
  // A slider with its value. The element stays in place, so the keyboard focus does too.
  function slider(row, name, label, min, max, get, set) {
    const input = element('input', ''), text = element('label', label), shown = element('span', '');
    Object.assign(input, { type: 'range', min, max, step: 1, id: 'dof-' + name });
    input.dataset.control = name;
    text.htmlFor = input.id;
    input.oninput = () => { set(Number(input.value)); current.draw(); };
    row.append(text, input, shown);
    return () => { input.value = get(); shown.textContent = get(); };
  }
  function choice(row, items, get, set) {
    const buttons = items.map(([value, label]) => {
      const b = element('button', label);
      b.type = 'button';
      b.dataset.value = String(value);
      b.onclick = () => { set(value); current.draw(); };
      return b;
    });
    row.append(...buttons);
    return () => { for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.value === String(get()))); };
  }
  function rows(body, data) {
    body.replaceChildren(...data.map(cells => {
      const row = element('tr', '');
      row.append(...cells.map(cell => element('td', cell)));
      return row;
    }));
  }

  // The degree-d summand has sd numerator factors σ_j − H − mz with 0 ≤ m ≤ d−1
  // and rd denominator factors ρ_i + H + mz with 1 ≤ m ≤ d, after the prefactor z·exp(t̄/z).
  function order(box) {
    box.innerHTML =
      '<div class="figure-controls" data-row="s"></div><div class="figure-controls" data-row="nu"></div>' +
      '<div class="figure-controls" data-row="d"></div>' +
      '<p class="case"></p><svg class="factors" role="img"></svg>' +
      '<table><thead><tr><th>Powers of z</th><th>If every factor had a z</th><th>As written</th></tr></thead><tbody></tbody></table>' +
      '<p class="figure-result" role="status"></p><p class="series"></p>';
    let s = 1, nu = 1, d = 1;
    const q = part => box.querySelector(part);
    const update = [
      slider(q('[data-row=s]'), 's', 'Rank s of V′', 0, 3, () => s, v => { s = v; }),
      slider(q('[data-row=nu]'), 'nu', 'Discrepancy ν = r − s', 1, 3, () => nu, v => { nu = v; }),
      slider(q('[data-row=d]'), 'd', 'Curve degree d', 1, 4, () => d, v => { d = v; }),
    ];
    function draw() {
      update.forEach(f => f());
      const r = s + nu, svg = q('svg');
      const high = 24, wide = 82, left = m => 180 - d * (wide + 4) / 2 + m * (wide + 4) + 2;
      const tile = (m, y, text, free) => svg.append(
        drawn('rect', { x: left(m), y, width: wide, height: high - 4, rx: 3, class: free ? 'free' : 'linear' }),
        drawn('text', { x: left(m) + wide / 2, y: y + (high - 4) / 2 }, text));
      const times = m => m === 1 ? 'z' : m + 'z';
      const top = Math.max(s, 1) * high + 6;
      svg.replaceChildren();
      svg.setAttribute('viewBox', '0 0 360 ' + (top + 8 + r * high));
      for (let j = 0; j < s; j++) for (let m = 0; m < d; m++)
        tile(m, 2 + j * high, 'σ' + DIGITS[j + 1] + ' − H' + (m ? ' − ' + times(m) : ''), m === 0);
      if (!s) svg.append(drawn('text', { x: 180, y: 14 }, '1'));
      svg.append(drawn('line', { x1: left(0) - 4, y1: top, x2: left(d - 1) + wide + 4, y2: top, class: 'bar' }));
      for (let i = 0; i < r; i++) for (let m = 0; m < d; m++)
        tile(m, top + 7 + i * high, 'ρ' + DIGITS[i + 1] + ' + H + ' + times(m + 1), false);
      svg.setAttribute('aria-label', 'Numerator: ' + s * d + ' factors, ' + s + ' of them without z. Denominator: ' + r * d + ' factors, each with z.');
      const naive = 1 + s * d - r * d, bound = 1 + s * (d - 1) - r * d;
      rows(q('tbody'), [
        ['Prefactor', '1', '1'],
        ['Numerator', signed(s * d), signed(s * (d - 1))],
        ['Denominator', signed(-r * d), signed(-r * d)],
        ['Highest possible', signed(naive), signed(bound)],
      ]);
      const out = q('.figure-result'), reaches = bound === 0;
      q('.case').textContent = '(r, s) = (' + r + ', ' + s + ')' + (
        s === 0 && nu === 1 ? ': the fibre is a point and contains no line.' :
        s === 0 ? ': no second bundle, X is the projective bundle P(V).' :
        s === 1 ? ': a blow-up along a centre of codimension ' + r + '.' : ': a flip that is not a blow-up.');
      out.classList.toggle('figure-warm', reaches);
      out.classList.toggle('figure-cool', !reaches);
      out.textContent = reaches
        ? 'The term with d = 1 reaches z⁰. It is exactly q times the unit class.'
        : 'The term with d = ' + d + ' has no power of z above ' + power(bound) + '.';
      q('.series').textContent = s === 0 && nu === 1
        ? 'The series is not J-normalized, because of its term with d = 1. Theorem 1.1 assumes s ≥ 1 and leaves this case out.'
        : 'Over all d ≥ 1 nothing rises above ' + power(1 - s - nu) + ', so the z⁰ coefficient is the parameter alone. ' + (nu === 1
          ? 'This is the count of Theorem 1.1.'
          : 'Here ν > 1, where the argument of Shen and Shoemaker already applies.');
    }
    return { draw, save: () => ({ s, nu, d }), restore: v => { ({ s, nu, d } = v); draw(); } };
  }

  // Angles are kept in units of π/2.
  function angle(n) {
    if (n === 0) return '0';
    const sign = n < 0 ? '−' : '', a = Math.abs(n);
    if (a % 2) return sign + (a === 1 ? '' : a) + 'π/2';
    return sign + (a === 2 ? '' : a / 2) + 'π';
  }
  function sectors(box) {
    // The drawing comes first and stays low, so that it is in view with its controls in the short pane of a phone.
    box.innerHTML =
      '<svg class="line" viewBox="0 0 360 112" role="img"></svg>' +
      '<div class="figure-controls" data-row="k" role="group" aria-label="Index k of the decomposition"></div>' +
      '<div class="figure-controls" data-row="width" role="group" aria-label="Sector about the eigenvalue ray"></div>' +
      '<div class="figure-controls" data-row="s"></div>' +
      '<table><thead><tr><th>Sector about</th><th>Ray</th><th>From</th><th>To</th></tr></thead><tbody></tbody></table>' +
      '<p class="figure-result" role="status"></p><p class="range"></p>';
    let s = 1, k = 0, half = 3;
    const q = part => box.querySelector(part);
    const update = [
      choice(q('[data-row=width]'), [[3, 'Corrected: 3π/2 each side'], [4, 'From (64): 2π each side']], () => half, v => { half = v; }),
      choice(q('[data-row=k]'), [-1, 0, 1, 2].map(n => [n, 'k = ' + signed(n)]), () => k, v => { k = v; }),
      slider(q('[data-row=s]'), 's', 'Rank s of V′', 1, 3, () => s, v => { s = v; }),
    ];
    function draw() {
      update.forEach(f => f());
      const eigen = 2 * (2 * k - s), tame = 2 * (1 - s);
      const from = Math.max(eigen - half, tame - 3), to = Math.min(eigen + half, tame + 3);
      const at = n => 180 + (n + 2) * 13.6;     // the axis runs from −7π to 5π
      const svg = q('svg');
      svg.replaceChildren();
      if (from < to) svg.append(drawn('rect', { x: at(from), y: 26, width: at(to) - at(from), height: 60, class: 'common' }));
      svg.append(drawn('line', { x1: at(-14), y1: 86, x2: at(10), y2: 86, class: 'axis' }));
      for (let n = -14; n <= 10; n += 2) svg.append(drawn('line', { x1: at(n), y1: 83, x2: at(n), y2: 89, class: 'axis' }));
      for (let n = -12; n <= 8; n += 4) svg.append(drawn('text', { x: at(n), y: 102 }, angle(n)));
      for (const [centre, reach, y, cls, name, left] of [[eigen, half, 42, 'eigen', 'eigenvalue ray', 60], [tame, 3, 66, 'tame', 'tame ray', 220]]) {
        svg.append(drawn('line', { x1: left, y1: 10, x2: left + 26, y2: 10, class: cls }), drawn('text', { x: left + 33, y: 10, class: 'name' }, name));
        svg.append(drawn('line', { x1: at(centre - reach), y1: y, x2: at(centre + reach), y2: y, class: cls }));
        for (const end of [centre - reach, centre + reach]) svg.append(drawn('circle', { cx: at(end), cy: y, r: 3.5, class: 'open ' + cls }));
        svg.append(drawn('line', { x1: at(centre), y1: y - 7, x2: at(centre), y2: y + 7, class: 'ray ' + cls }));
      }
      rows(q('tbody'), [
        ['eigenvalue ray', angle(eigen), angle(eigen - half), angle(eigen + half)],
        ['tame ray', angle(tame), angle(tame - 3), angle(tame + 3)],
      ]);
      const meet = from < to, both = meet && [eigen, tame].every(n => from < n && n < to);
      const span = 'from ' + angle(from) + ' to ' + angle(to) + ', of opening ' + angle(to - from);
      const text = !meet ? 'The two sectors do not meet. They abut at ' + angle(from) + ', which belongs to neither.'
        : half === 3 ? 'The two sectors meet ' + span + '. The common part contains both rays.'
        : 'At this width the sectors would meet ' + span + (both ? '.' : ', a part that contains neither ray.');
      svg.setAttribute('aria-label', 'Arguments of z/q on a line. ' + text);
      const out = q('.figure-result');
      out.classList.toggle('figure-warm', !meet || half === 4);
      out.classList.toggle('figure-cool', meet && half === 3);
      out.textContent = text;
      q('.range').textContent = (half === 4
        ? 'At ν = 1 the expansion theorem gives only 3π/2 on each side, so this wider sector is not available. '
        : 'This is the width that the expansion theorem gives at ν = 1. ') +
        (k === 0 || k === 1 ? 'k = ' + k + ' is one of the two values, 0 and 1, that number the decompositions of X.' : 'k = ' + signed(k) + ' numbers no decomposition of X, because 0 ≤ k ≤ r − s = 1.');
    }
    return { draw, save: () => ({ s, k, half }), restore: v => { ({ s, k, half } = v); draw(); } };
  }

  const scenes = { order, sectors };
  const captions = {
    order: 'One summand of the series (1), written out factor by factor. Dashed tiles contain no z. Each solid tile above the line can add one power of z, and each tile below takes one away. The count gives the highest power that can occur. That the series is the J-function also needs its place on Givental’s cone, which Section 3 proves.',
    sectors: 'Arguments of z/q for ν = 1, on the universal cover, so a full turn is not a return. Open circles are excluded ends, and the shaded band is the common part. Only the sector about the eigenvalue ray is corrected. The repair uses each expansion along its own ray, so it needs no common part.',
  };
  return {
    show(scene) {
      current = null;
      if (!scenes[scene]) return;
      const box = element('div', '', 'figure-body dof');
      $('model').replaceChildren(box);
      $('caption').textContent = captions[scene];
      current = scenes[scene](box);
      current.scene = scene;
      current.draw();
    },
    save: () => current ? { scene: current.scene, state: current.save() } : null,
    restore(scene, saved) { if (current && saved?.scene === scene) current.restore(saved.state); },
  };
}
