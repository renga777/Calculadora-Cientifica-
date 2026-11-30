/* ═══════════════════════════════════════
   MATRIZES
═══════════════════════════════════════ */

let mxOp = 'add';

const MX_OPS = {
  add:       { label: 'A + B',       twoMat: true,  squareOnly: false },
  sub:       { label: 'A − B',       twoMat: true,  squareOnly: false },
  scalar:    { label: 'k · A',       twoMat: false, squareOnly: false },
  mul:       { label: 'A × B',       twoMat: true,  squareOnly: false },
  transpose: { label: 'Aᵀ',         twoMat: false, squareOnly: false },
  det:       { label: 'det(A)',      twoMat: false, squareOnly: true  },
  inv:       { label: 'A⁻¹',        twoMat: false, squareOnly: true  },
};

/* ── Leitura da grade ── */
function mxRead(id, rows, cols) {
  const M = [];
  for (let r = 0; r < rows; r++) {
    M.push([]);
    for (let c = 0; c < cols; c++) {
      const v = parseFloat(document.getElementById(`${id}_${r}_${c}`).value);
      M[r].push(isNaN(v) ? 0 : v);
    }
  }
  return M;
}

/* ── Formatação de número ── */
function mxFmt(v) {
  if (!isFinite(v)) return '∞';
  const r = parseFloat(v.toPrecision(10));
  return r.toLocaleString('pt-BR', { maximumFractionDigits: 6 });
}

/* ── Renderiza uma matriz como tabela HTML ── */
function mxTable(M, label) {
  const rows = M.map(row =>
    '<tr>' + row.map(v => `<td>${mxFmt(v)}</td>`).join('') + '</tr>'
  ).join('');
  return `
    <div class="mx-res-label">${label}</div>
    <div class="mx-res-wrap"><table class="mx-table">${rows}</table></div>`;
}

/* ── Renderiza uma grade de inputs ── */
function mxGrid(id, rows, cols) {
  let html = `<table class="mx-input-table">`;
  for (let r = 0; r < rows; r++) {
    html += '<tr>';
    for (let c = 0; c < cols; c++) {
      html += `<td><input class="mx-cell" id="${id}_${r}_${c}" type="number" value="0" step="any"/></td>`;
    }
    html += '</tr>';
  }
  return html + '</table>';
}

/* ── Operações ── */
function mxAdd(A, B, sub) {
  return A.map((row, r) => row.map((v, c) => sub ? v - B[r][c] : v + B[r][c]));
}

function mxMul(A, B) {
  const rA = A.length, cA = A[0].length, cB = B[0].length;
  return Array.from({length: rA}, (_, r) =>
    Array.from({length: cB}, (_, c) =>
      A[r].reduce((s, _, k) => s + A[r][k] * B[k][c], 0)
    )
  );
}

function mxTranspose(A) {
  return A[0].map((_, c) => A.map(row => row[c]));
}

function mxDet(M) {
  const n = M.length;
  if (n === 1) return M[0][0];
  if (n === 2) return M[0][0]*M[1][1] - M[0][1]*M[1][0];
  let d = 0;
  for (let c = 0; c < n; c++) {
    d += (c % 2 === 0 ? 1 : -1) * M[0][c] * mxDet(mxMinor(M, 0, c));
  }
  return d;
}

function mxMinor(M, row, col) {
  return M.filter((_, r) => r !== row).map(r => r.filter((_, c) => c !== col));
}

function mxInverse(M) {
  const n = M.length;
  const det = mxDet(M);
  if (Math.abs(det) < 1e-12) return null;
  // Adjunta / det
  const adj = Array.from({length: n}, (_, r) =>
    Array.from({length: n}, (_, c) =>
      ((r + c) % 2 === 0 ? 1 : -1) * mxDet(mxMinor(M, c, r))
    )
  );
  return adj.map(row => row.map(v => v / det));
}

/* ── Passo a passo ── */
function mxSteps(op, A, B, k, result) {
  const steps = [];
  switch (op) {
    case 'add':
      steps.push('Fórmula: C[i][j] = A[i][j] + B[i][j]');
      steps.push('Some elemento a elemento nas mesmas posições.');
      break;
    case 'sub':
      steps.push('Fórmula: C[i][j] = A[i][j] − B[i][j]');
      steps.push('Subtraia elemento a elemento nas mesmas posições.');
      break;
    case 'scalar':
      steps.push(`Fórmula: C[i][j] = k × A[i][j]  (k = ${k})`);
      steps.push('Multiplique cada elemento pelo escalar k.');
      break;
    case 'mul':
      steps.push('Fórmula: C[i][j] = Σ A[i][k] × B[k][j]');
      steps.push('Cada célula é o produto escalar da linha i de A pela coluna j de B.');
      steps.push(`Dimensões: A(${A.length}×${A[0].length}) × B(${B.length}×${B[0].length}) → C(${A.length}×${B[0].length})`);
      break;
    case 'transpose':
      steps.push('Fórmula: Aᵀ[i][j] = A[j][i]');
      steps.push('Troque linhas por colunas.');
      break;
    case 'det':
      steps.push('Expansão de Laplace pela primeira linha.');
      steps.push(`det(A) = ${mxFmt(mxDet(A))}`);
      if (A.length === 2)
        steps.push(`det = a·d − b·c = ${mxFmt(A[0][0])}·${mxFmt(A[1][1])} − ${mxFmt(A[0][1])}·${mxFmt(A[1][0])} = ${mxFmt(result)}`);
      break;
    case 'inv':
      steps.push('Fórmula: A⁻¹ = adj(A) / det(A)');
      steps.push(`det(A) = ${mxFmt(mxDet(A))}`);
      steps.push('Calcule a matriz adjunta (transposta da cofatora).');
      steps.push('Divida cada elemento pelo determinante.');
      break;
  }
  return steps.map((s, i) => `
    <div class="mx-step">
      <span class="mx-step-num">${i + 1}</span>
      <span>${s}</span>
    </div>`).join('');
}

/* ── Calcular ── */
function mxCalc() {
  const op   = mxOp;
  const rows = parseInt(document.getElementById('mx-rows').value);
  const cols = parseInt(document.getElementById('mx-cols').value);
  const out  = document.getElementById('mx-result');
  const stBox = document.getElementById('mx-steps-box');
  const stEl  = document.getElementById('mx-steps');

  const A = mxRead('mxA', rows, cols);
  let result, html;

  try {
    if (op === 'scalar') {
      const k = parseFloat(document.getElementById('mx-scalar').value) || 0;
      result = A.map(row => row.map(v => v * k));
      html = mxTable(result, `k·A  (k = ${k})`);
      stEl.innerHTML = mxSteps(op, A, null, k, result);

    } else if (op === 'transpose') {
      result = mxTranspose(A);
      html = mxTable(result, 'Aᵀ');
      stEl.innerHTML = mxSteps(op, A, null, null, result);

    } else if (op === 'det') {
      if (rows !== cols) { mxError('det exige matriz quadrada.'); return; }
      result = mxDet(A);
      html = `<div class="mx-res-label">det(A)</div><div class="mx-scalar-result">${mxFmt(result)}</div>`;
      stEl.innerHTML = mxSteps(op, A, null, null, result);

    } else if (op === 'inv') {
      if (rows !== cols) { mxError('Inversa exige matriz quadrada.'); return; }
      result = mxInverse(A);
      if (!result) { mxError('Matriz singular — determinante = 0, não tem inversa.'); return; }
      html = mxTable(result, 'A⁻¹');
      stEl.innerHTML = mxSteps(op, A, null, null, result);

    } else {
      // add / sub / mul
      const rowsB = parseInt(document.getElementById('mx-rows-b').value);
      const colsB = parseInt(document.getElementById('mx-cols-b').value);
      const B = mxRead('mxB', rowsB, colsB);

      if (op === 'add' || op === 'sub') {
        if (rows !== rowsB || cols !== colsB) { mxError('Adição/subtração exige matrizes de mesmas dimensões.'); return; }
        result = mxAdd(A, B, op === 'sub');
        html = mxTable(A, 'A') + mxTable(B, 'B') + mxTable(result, op === 'sub' ? 'A − B' : 'A + B');
      } else {
        if (cols !== rowsB) { mxError(`Multiplicação inválida: colunas de A (${cols}) ≠ linhas de B (${rowsB}).`); return; }
        result = mxMul(A, B);
        html = mxTable(A, 'A') + mxTable(B, 'B') + mxTable(result, 'A × B');
      }
      stEl.innerHTML = mxSteps(op, A, B, null, result);
    }

    out.innerHTML = html;
    stBox.style.display = 'block';
  } catch(e) {
    mxError('Erro no cálculo: ' + e.message);
  }
}

function mxError(msg) {
  document.getElementById('mx-result').innerHTML = `<span class="mx-error">${msg}</span>`;
  document.getElementById('mx-steps-box').style.display = 'none';
}

/* ── Troca de operação ── */
function switchMxOp(op) {
  mxOp = op;
  document.querySelectorAll('.mx-op-btn').forEach(b => b.classList.remove('active'));
  document.querySelector(`[data-mxop="${op}"]`).classList.add('active');

  const cfg = MX_OPS[op];
  const panelB    = document.getElementById('mx-panel-b');
  const scalarRow = document.getElementById('mx-scalar-row');
  const labelA    = document.getElementById('mx-label-a');

  panelB.style.display    = cfg.twoMat  ? 'block' : 'none';
  scalarRow.style.display = op === 'scalar' ? 'flex' : 'none';
  labelA.textContent      = cfg.twoMat ? 'Matriz A' : 'Matriz A';

  // Forçar quadrada
  const rowsSel = document.getElementById('mx-rows');
  const colsSel = document.getElementById('mx-cols');
  if (cfg.squareOnly) {
    colsSel.value = rowsSel.value;
    colsSel.disabled = true;
  } else {
    colsSel.disabled = false;
  }

  document.getElementById('mx-result').innerHTML = '';
  document.getElementById('mx-steps-box').style.display = 'none';
  mxRebuild();
}

/* ── Reconstrói as grades de input ── */
function mxRebuild() {
  const rows  = parseInt(document.getElementById('mx-rows').value);
  const cols  = parseInt(document.getElementById('mx-cols').value);
  const rowsB = parseInt(document.getElementById('mx-rows-b').value);
  const colsB = parseInt(document.getElementById('mx-cols-b').value);

  document.getElementById('mx-grid-a').innerHTML = mxGrid('mxA', rows, cols);
  document.getElementById('mx-grid-b').innerHTML = mxGrid('mxB', rowsB, colsB);

  document.getElementById('mx-dim-a').textContent = `${rows} × ${cols}`;
  document.getElementById('mx-dim-b').textContent = `${rowsB} × ${colsB}`;

  document.getElementById('mx-result').innerHTML = '';
  document.getElementById('mx-steps-box').style.display = 'none';
}

function mxSyncSquare() {
  if (MX_OPS[mxOp].squareOnly) {
    document.getElementById('mx-cols').value = document.getElementById('mx-rows').value;
  }
  mxRebuild();
}

/* ── Preenche com exemplo ── */
function mxExample() {
  const rows = parseInt(document.getElementById('mx-rows').value);
  const cols = parseInt(document.getElementById('mx-cols').value);
  const rowsB = parseInt(document.getElementById('mx-rows-b').value);
  const colsB = parseInt(document.getElementById('mx-cols-b').value);
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const el = document.getElementById(`mxA_${r}_${c}`);
      if (el) el.value = Math.floor(Math.random() * 9) + 1;
    }
  for (let r = 0; r < rowsB; r++)
    for (let c = 0; c < colsB; c++) {
      const el = document.getElementById(`mxB_${r}_${c}`);
      if (el) el.value = Math.floor(Math.random() * 9) + 1;
    }
}

/* ── Limpa ── */
function mxClear() {
  document.querySelectorAll('.mx-cell').forEach(el => el.value = 0);
  document.getElementById('mx-result').innerHTML = '';
  document.getElementById('mx-steps-box').style.display = 'none';
}

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
  mxRebuild();
  // Preenche exemplo padrão: A = [[2,3],[1,4]], B = [[1,2],[3,1]]
  const preset = { mxA: [[2,3],[1,4]], mxB: [[1,2],[3,1]] };
  [[0,0],[0,1],[1,0],[1,1]].forEach(([r,c]) => {
    const a = document.getElementById(`mxA_${r}_${c}`);
    const b = document.getElementById(`mxB_${r}_${c}`);
    if (a) a.value = preset.mxA[r][c];
    if (b) b.value = preset.mxB[r][c];
  });
  mxCalc();
});
