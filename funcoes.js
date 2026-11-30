/* ═══════════════════════════════════════
   MÓDULO DE FUNÇÕES
═══════════════════════════════════════ */

const FN_PRESETS = [
  { label: 'x²',          expr: 'x^2' },
  { label: 'x³',          expr: 'x^3' },
  { label: '√x',          expr: 'sqrt(x)' },
  { label: '1/x',         expr: '1/x' },
  { label: 'sin(x)',       expr: 'sin(x)' },
  { label: 'cos(x)',       expr: 'cos(x)' },
  { label: 'tan(x)',       expr: 'tan(x)' },
  { label: 'eˣ',          expr: 'exp(x)' },
  { label: 'ln(x)',        expr: 'ln(x)' },
  { label: '|x|',         expr: 'abs(x)' },
];

/* ── Converte expressão amigável para JS ── */
function fnParse(raw) {
  return raw
    .replace(/\^/g,       '**')
    .replace(/\bsqrt\b/g, 'Math.sqrt')
    .replace(/\bcbrt\b/g, 'Math.cbrt')
    .replace(/\babs\b/g,  'Math.abs')
    .replace(/\bsin\b/g,  'Math.sin')
    .replace(/\bcos\b/g,  'Math.cos')
    .replace(/\btan\b/g,  'Math.tan')
    .replace(/\basin\b/g, 'Math.asin')
    .replace(/\bacos\b/g, 'Math.acos')
    .replace(/\batan\b/g, 'Math.atan')
    .replace(/\bexp\b/g,  'Math.exp')
    .replace(/\bln\b/g,   'Math.log')
    .replace(/\blog\b/g,  'Math.log10')
    .replace(/\blog2\b/g, 'Math.log2')
    .replace(/\bpi\b/gi,  'Math.PI')
    .replace(/\be\b/g,    'Math.E')
    .replace(/(\d)(x)/g,  '$1*$2')
    .replace(/(\d)\(/g,   '$1*(');
}

function fnEval(expr, x) {
  const js = fnParse(expr);
  return Function('"use strict"; const x = ' + x + '; return (' + js + ');')();
}

function fnFmt(v) {
  if (v === null || v === undefined) return '—';
  if (!isFinite(v) || isNaN(v)) return '∞';
  return parseFloat(v.toPrecision(10)).toLocaleString('pt-BR', { maximumFractionDigits: 8 });
}

/* ── Avaliação pontual ── */
function fnEvalPoint() {
  const expr = document.getElementById('fn-expr').value.trim();
  const xVal = parseFloat(document.getElementById('fn-x').value);
  const out  = document.getElementById('fn-point-result');

  if (!expr) { out.innerHTML = '<span class="fn-error">Digite uma função.</span>'; return; }
  if (isNaN(xVal)) { out.innerHTML = '<span class="fn-error">Digite um valor de x.</span>'; return; }

  try {
    const y = fnEval(expr, xVal);
    out.innerHTML = `
      <span class="fn-point-label">f(${fnFmt(xVal)}) =</span>
      <span class="fn-point-value">${fnFmt(y)}</span>`;
  } catch {
    out.innerHTML = '<span class="fn-error">Expressão inválida.</span>';
  }
}

/* ── Tabela de valores ── */
function fnBuildTable() {
  const expr  = document.getElementById('fn-expr').value.trim();
  const xMin  = parseFloat(document.getElementById('fn-xmin').value);
  const xMax  = parseFloat(document.getElementById('fn-xmax').value);
  const xStep = parseFloat(document.getElementById('fn-xstep').value);
  const out   = document.getElementById('fn-table-out');

  if (!expr) { out.innerHTML = '<span class="fn-error">Digite uma função.</span>'; return; }
  if (isNaN(xMin) || isNaN(xMax) || isNaN(xStep) || xStep <= 0) {
    out.innerHTML = '<span class="fn-error">Verifique os valores de intervalo e passo.</span>'; return;
  }
  if (xMin >= xMax) {
    out.innerHTML = '<span class="fn-error">x mín deve ser menor que x máx.</span>'; return;
  }

  const MAX_ROWS = 200;
  const rows = [];
  let x = xMin;

  // Arredonda para evitar acúmulo de erro de ponto flutuante
  const decimals = (xStep.toString().split('.')[1] || '').length;
  while (parseFloat(x.toFixed(decimals + 2)) <= xMax + 1e-10) {
    rows.push(parseFloat(x.toFixed(decimals + 2)));
    x += xStep;
    if (rows.length >= MAX_ROWS) break;
  }

  let tableHTML = `
    <div class="fn-table-info">
      ${rows.length} pontos · f(x) = ${expr}
      ${rows.length >= MAX_ROWS ? '<span class="fn-table-warn"> · limitado a 200 linhas</span>' : ''}
    </div>
    <div class="fn-table-wrap">
      <table class="fn-table">
        <thead><tr><th>x</th><th>f(x)</th><th>Sinal</th></tr></thead>
        <tbody>`;

  rows.forEach(xv => {
    let y, sign = '—', cls = '';
    try {
      y = fnEval(expr, xv);
      if (isFinite(y) && !isNaN(y)) {
        if (Math.abs(y) < 1e-10) { sign = '0'; cls = 'fn-zero'; }
        else if (y > 0)           { sign = '+'; cls = 'fn-pos'; }
        else                      { sign = '−'; cls = 'fn-neg'; }
      }
    } catch { y = NaN; }
    tableHTML += `<tr>
      <td class="fn-td-x">${fnFmt(xv)}</td>
      <td class="fn-td-y">${fnFmt(y)}</td>
      <td class="fn-td-sign ${cls}">${sign}</td>
    </tr>`;
  });

  tableHTML += '</tbody></table></div>';
  out.innerHTML = tableHTML;
}

/* ── Análise da função ── */
function fnAnalyze() {
  const expr = document.getElementById('fn-expr').value.trim();
  const out  = document.getElementById('fn-analysis');

  if (!expr) { out.innerHTML = ''; return; }

  const points = [];
  const step = 0.01;
  for (let x = -100; x <= 100; x += step) {
    try {
      const y = fnEval(expr, parseFloat(x.toFixed(4)));
      if (isFinite(y) && !isNaN(y)) points.push({ x: parseFloat(x.toFixed(4)), y });
    } catch {}
  }

  if (points.length === 0) { out.innerHTML = '<span class="fn-error">Não foi possível analisar a função.</span>'; return; }

  const ys = points.map(p => p.y);
  const yMin = Math.min(...ys);
  const yMax = Math.max(...ys);
  const pMin = points.find(p => p.y === yMin);
  const pMax = points.find(p => p.y === yMax);

  // Zeros aproximados (troca de sinal)
  const zeros = [];
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i], b = points[i + 1];
    if (a.y * b.y < 0) {
      const zx = parseFloat((a.x - a.y * (b.x - a.x) / (b.y - a.y)).toFixed(4));
      if (!zeros.some(z => Math.abs(z - zx) < 0.05)) zeros.push(zx);
    } else if (Math.abs(a.y) < 1e-6) {
      if (!zeros.some(z => Math.abs(z - a.x) < 0.05)) zeros.push(a.x);
    }
  }

  out.innerHTML = `
    <div class="fn-analysis-grid">
      <div class="fn-analysis-card">
        <div class="fn-analysis-label">Mínimo (em [−100, 100])</div>
        <div class="fn-analysis-val">f(${fnFmt(pMin.x)}) = ${fnFmt(yMin)}</div>
      </div>
      <div class="fn-analysis-card">
        <div class="fn-analysis-label">Máximo (em [−100, 100])</div>
        <div class="fn-analysis-val">f(${fnFmt(pMax.x)}) = ${fnFmt(yMax)}</div>
      </div>
      <div class="fn-analysis-card fn-analysis-wide">
        <div class="fn-analysis-label">Zeros aproximados (troca de sinal)</div>
        <div class="fn-analysis-val">${zeros.length ? zeros.map(z => 'x ≈ ' + fnFmt(z)).join(' · ') : 'Nenhum encontrado no intervalo'}</div>
      </div>
    </div>`;
}

/* ── Preset ── */
function fnSetPreset(expr) {
  document.getElementById('fn-expr').value = expr;
  fnAnalyze();
}

/* ── Sync input ao digitar ── */
function fnOnInput() {
  document.getElementById('fn-point-result').innerHTML = '';
  document.getElementById('fn-table-out').innerHTML = '';
  fnAnalyze();
}

/* ── Inicializa com preset padrão ── */
(function fnInit() {
  document.getElementById('fn-expr').value = 'x^2 + 2*x - 3';
  fnAnalyze();
})();
