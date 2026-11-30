# Calculadora-Cientifica
Projeto A3 - Calculadora Cientifica 


# ⚡ Zero 1 — Calculadora Científica Web

Uma calculadora científica completa, com múltiplas ferramentas matemáticas, tema dark e interface moderna. Funciona 100% offline, sem dependências externas.

---

## 🚀 Como executar

Não precisa instalar nada.

1. Clone ou baixe o repositório
2. Abra o arquivo `index.html` diretamente no navegador

```bash
git clone https://github.com/seu-usuario/zero1-calculadora.git
cd zero1-calculadora
# Abra o index.html no navegador
```

> Compatível com Chrome, Firefox, Edge e Safari. Funciona offline após o primeiro carregamento.

---

## ✨ Funcionalidades

### 🧮 Calculadora Científica
- Operações básicas e avançadas
- Funções trigonométricas: `sin`, `cos`, `tan` e inversas
- Logaritmos: `log`, `ln`, `log₂`
- Potências, raízes quadrada e cúbica
- Constantes `π` e `e`
- Alternância entre graus (DEG) e radianos (RAD)
- Memória: MS, MR, MC
- Histórico automático de cálculos

### 📊 Estatística
- Média, mediana e moda
- Variância populacional e amostral
- Desvio padrão populacional e amostral
- Amplitude total e intervalo interquartil (IQR)
- Quartis Q1, Q2 e Q3
- Entrada livre de dados separados por vírgula, espaço ou ponto e vírgula

### 📐 Fórmulas
- 10 fórmulas estatísticas com explicação completa
- Modal interativo com: quando usar, como calcular, exemplo numérico e propriedades
- Navegação entre fórmulas com setas ou teclado

### 🔢 Combinatória
- Fatorial `n!`
- Permutação `P(n,k)`
- Combinação `C(n,k)`
- Arranjo `A(n,k)`
- Passo a passo detalhado de cada cálculo

### 🔳 Matrizes
- Adição e subtração de matrizes (A + B, A − B)
- Multiplicação de matrizes (A × B)
- Multiplicação por escalar (k · A)
- Transposta (Aᵀ)
- Determinante det(A) — até 4×4, expansão de Laplace
- Matriz inversa A⁻¹ via adjunta
- Grids de input de 1×1 até 4×4

### 📈 Funções
- Avaliação pontual f(x)
- Tabela de valores com coluna de sinal (+/−/0)
- Análise automática: mínimo, máximo e zeros aproximados no intervalo [−100, 100]
- 10 presets prontos: x², x³, √x, sin(x), cos(x), tan(x), eˣ, ln(x), 1/x, |x|
- Função pré-carregada ao abrir: `x² + 2x − 3`

### 🕓 Histórico
- Registro automático de todos os cálculos da calculadora
- Clique em um item para reutilizar o resultado
- Opção de limpar o histórico

---

## 🎨 Temas

| Tema | Descrição |
|------|-----------|
| 🌌 Nebula | Dark padrão com tons roxo/azul |
| ☀️ Light | Claro com alto contraste |
| 🧛 Dracula | Dark com roxo e rosa |
| 🌊 Solarized | Dark com verde-água e azul |

---

## 🛠 Tecnologias

| Tecnologia | Uso |
|------------|-----|
| HTML5 | Estrutura e marcação semântica |
| CSS3 | Layout, temas, animações, responsividade |
| JavaScript (ES6+) | Toda a lógica de cálculo |
| Google Fonts | Inter + JetBrains Mono |
| CSS Custom Properties | Sistema de temas dinâmicos |
| CSS Grid & Flexbox | Layout responsivo |

> Sem frameworks, sem bibliotecas, sem build tools. HTML/CSS/JS puro.

---

## 📁 Estrutura do projeto

```
zero1-calculadora/
├── index.html        # Estrutura principal e todas as abas
├── style.css         # Estilos, temas e responsividade
├── calc.js           # Calculadora científica e histórico
├── stats.js          # Módulo de estatística
├── combinatoria.js   # Módulo de combinatória
├── matriz.js         # Módulo de matrizes
└── funcoes.js        # Módulo de funções matemáticas
```

---

## 📄 Licença

MIT — fique à vontade para usar, modificar e distribuir.

