/* ═══════════════════════════════════════
   ANÁLISE COMBINATÓRIA
═══════════════════════════════════════ */

function combFact(n) {
  n = Math.round(n);
  if (n < 0 || n > 170) return NaN;
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

function combFmt(v) {
  if (!isFinite(v) || isNaN(v)) return '—';
  if (Number.isInteger(v)) return v.toLocaleString('pt-BR');
  return parseFloat(v.toPrecision(10)).toLocaleString('pt-BR');
}

function combCalc(type) {
  const nEl = document.getElementById('comb-n');
  const kEl = document.getElementById('comb-k');
  const rEl = document.getElementById('comb-result');
  const stEl = document.getElementById('comb-steps');

  const n = parseInt(nEl.value);
  const k = kEl ? parseInt(kEl.value) : null;

  // Validação
  if (isNaN(n) || n < 0) { showCombError('n deve ser um inteiro ≥ 0.'); return; }
  if (['perm','arr','comb'].includes(type)) {
    if (isNaN(k) || k < 0) { showCombError('k deve ser um inteiro ≥ 0.'); return; }
    if (k > n) { showCombError('k não pode ser maior que n.'); return; }
  }
  if (n > 170) { showCombError('n muito grande (máx 170).'); return; }

  let result, steps, label;

  switch (type) {
    case 'fat': {
      result = combFact(n);
      label = `${n}!`;
      steps = buildFatSteps(n, result);
      break;
    }
    case 'perm': {
      result = combFact(n) / combFact(n - k);
      label = `P(${n}, ${k})`;
      steps = buildPermSteps(n, k, result);
      break;
    }
    case 'comb': {
      result = combFact(n) / (combFact(k) * combFact(n - k));
      label = `C(${n}, ${k})`;
      steps = buildCombSteps(n, k, result);
      break;
    }
    case 'arr': {
      result = combFact(n) / combFact(n - k);
      label = `A(${n}, ${k})`;
      steps = buildArrSteps(n, k, result);
      break;
    }
  }

  rEl.innerHTML = `<span class="comb-label">${label} =</span> <span class="comb-value">${combFmt(result)}</span>`;
  stEl.innerHTML = steps;
  document.getElementById('comb-steps-box').style.display = 'block';
}

function showCombError(msg) {
  document.getElementById('comb-result').innerHTML = `<span class="comb-error">${msg}</span>`;
  document.getElementById('comb-steps-box').style.display = 'none';
}

function buildFatSteps(n, result) {
  const seq = n <= 12 ? Array.from({length: n}, (_, i) => i + 1).join(' × ') : `1 × 2 × … × ${n}`;
  return `
    <div class="comb-step"><span class="comb-step-num">1</span> Fórmula: <code>n!</code></div>
    <div class="comb-step"><span class="comb-step-num">2</span> Substituição: <code>${n}! = ${seq}</code></div>
    <div class="comb-step"><span class="comb-step-num">3</span> Resultado: <code>${combFmt(result)}</code></div>`;
}

function buildPermSteps(n, k, result) {
  return `
    <div class="comb-step"><span class="comb-step-num">1</span> Fórmula: <code>P(n,k) = n! / (n−k)!</code></div>
    <div class="comb-step"><span class="comb-step-num">2</span> Substituição: <code>P(${n},${k}) = ${n}! / (${n}−${k})! = ${n}! / ${n-k}!</code></div>
    <div class="comb-step"><span class="comb-step-num">3</span> Cálculo: <code>${combFmt(combFact(n))} / ${combFmt(combFact(n-k))}</code></div>
    <div class="comb-step"><span class="comb-step-num">4</span> Resultado: <code>${combFmt(result)}</code></div>`;
}

function buildCombSteps(n, k, result) {
  return `
    <div class="comb-step"><span class="comb-step-num">1</span> Fórmula: <code>C(n,k) = n! / (k! × (n−k)!)</code></div>
    <div class="comb-step"><span class="comb-step-num">2</span> Substituição: <code>C(${n},${k}) = ${n}! / (${k}! × ${n-k}!)</code></div>
    <div class="comb-step"><span class="comb-step-num">3</span> Cálculo: <code>${combFmt(combFact(n))} / (${combFmt(combFact(k))} × ${combFmt(combFact(n-k))})</code></div>
    <div class="comb-step"><span class="comb-step-num">4</span> Resultado: <code>${combFmt(result)}</code></div>`;
}

function buildArrSteps(n, k, result) {
  return `
    <div class="comb-step"><span class="comb-step-num">1</span> Fórmula: <code>A(n,k) = n! / (n−k)!</code></div>
    <div class="comb-step"><span class="comb-step-num">2</span> Substituição: <code>A(${n},${k}) = ${n}! / (${n}−${k})! = ${n}! / ${n-k}!</code></div>
    <div class="comb-step"><span class="comb-step-num">3</span> Cálculo: <code>${combFmt(combFact(n))} / ${combFmt(combFact(n-k))}</code></div>
    <div class="comb-step"><span class="comb-step-num">4</span> Resultado: <code>${combFmt(result)}</code></div>`;
}

function switchCombTool(type) {
  document.querySelectorAll('.comb-tool-btn').forEach(b => b.classList.remove('active'));
  document.querySelector(`[data-tool="${type}"]`).classList.add('active');

  const kRow = document.getElementById('comb-k-row');
  const titles = {
    fat:  { title: 'Fatorial', desc: 'Produto de todos os inteiros de 1 até n.', kLabel: null },
    perm: { title: 'Permutação Simples', desc: 'Arranjos ordenados de n elementos tomados k a k.', kLabel: 'k (posições)' },
    comb: { title: 'Combinação Simples', desc: 'Subconjuntos de k elementos de n, sem importar a ordem.', kLabel: 'k (escolhidos)' },
    arr:  { title: 'Arranjo Simples', desc: 'Sequências ordenadas de k elementos distintos de n.', kLabel: 'k (posições)' },
  };

  const t = titles[type];
  document.getElementById('comb-tool-title').textContent = t.title;
  document.getElementById('comb-tool-desc').textContent = t.desc;

  if (t.kLabel) {
    kRow.style.display = 'flex';
    document.getElementById('comb-k-label').textContent = t.kLabel;
  } else {
    kRow.style.display = 'none';
  }

  document.getElementById('comb-result').innerHTML = '';
  document.getElementById('comb-steps-box').style.display = 'none';
  document.getElementById('comb-calc-btn').onclick = () => combCalc(type);
}

// Inicializa na primeira ferramenta e calcula exemplo
document.addEventListener('DOMContentLoaded', () => {
  switchCombTool('fat');
  document.getElementById('comb-n').value = 6;
  combCalc('fat');
});
