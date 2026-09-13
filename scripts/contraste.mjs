#!/usr/bin/env node
/**
 * Levantamento de contraste WCAG 2.1 para o Black Forge.
 *
 * Extrai todas as cores usadas COMO TEXTO em src/ (tokens da marca,
 * classes `text-[#hex]` e `color:` inline) e calcula o racio de contraste
 * contra os fundos reais da aplicacao.
 *
 * Uso:  node scripts/contraste.mjs
 * Sai com codigo 1 se alguma cor de texto falhar o minimo WCAG AA.
 */

import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

// ── Fundos ────────────────────────────────────────────────────────────────
// LIDOS DOS TOKENS, nunca escritos a mao. Antes da Fase B do redesenho
// estavam fixos no codigo (#050505 / #141416 / #1A1A1A): mudar a paleta sem
// mexer aqui fazia o gate passar a mentir. Agora e impossivel divergirem.
//
// So interessa o fundo MAIS CLARO — e esse que decide o pior racio. Os
// fundos legados que ainda existem nas paginas fora do ambito da Fase B
// (#050505, #141416, #1A1A1A) sao todos mais escuros do que
// --color-superficie-alta, por isso ficam cobertos por ele.
function lerFundos(tokens) {
  const escada = [
    ['fundo', 'pagina'],
    ['superficie', 'cartao'],
    ['superficie-alta', 'elevado'],
  ]
  const fundos = []
  for (const [token, nome] of escada) {
    const hex = tokens[token]
    if (!hex) {
      console.error(`ERRO: o token --color-${token} nao existe em globals.css.`)
      process.exit(1)
    }
    fundos.push({ nome: `${nome} ${hex}`, hex })
  }
  return fundos
}

// Limiares WCAG 2.1 SC 1.4.3.
// Texto grande = 18pt (24px) normal, ou 14pt (18.66px) a bold.
const AA_NORMAL = 4.5
const AA_GRANDE = 3.0

// ── Cor ───────────────────────────────────────────────────────────────────
function canal(v) {
  const c = v / 255
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
}

function luminancia(hex) {
  const h = hex.replace('#', '')
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
  const r = parseInt(full.slice(0, 2), 16)
  const g = parseInt(full.slice(2, 4), 16)
  const b = parseInt(full.slice(4, 6), 16)
  return 0.2126 * canal(r) + 0.7152 * canal(g) + 0.0722 * canal(b)
}

function racio(a, b) {
  const la = luminancia(a)
  const lb = luminancia(b)
  const claro = Math.max(la, lb)
  const escuro = Math.min(la, lb)
  return (claro + 0.05) / (escuro + 0.05)
}

// ── Tokens da marca, lidos de globals.css ─────────────────────────────────
function lerTokens() {
  const css = readFileSync('src/app/globals.css', 'utf8')
  // `white` nao e um token da marca, mas e a cor de texto do botao primario
  // (o #F4F2EC reprovava sobre brasa). Entra aqui para ser medido tambem.
  const tokens = { white: '#FFFFFF' }
  for (const m of css.matchAll(/--color-([a-z-]+):\s*(#[0-9A-Fa-f]{3,8})/g)) {
    tokens[m[1]] = m[2].toUpperCase()
  }
  return tokens
}

// ── Varrer src/ ───────────────────────────────────────────────────────────
function ficheiros(dir, acc = []) {
  for (const nome of readdirSync(dir)) {
    const p = join(dir, nome)
    if (statSync(p).isDirectory()) ficheiros(p, acc)
    else if (/\.(tsx?|css)$/.test(nome)) acc.push(p)
  }
  return acc
}

// Cores de texto escuro sobre botao dourado — uso correto, medido a parte.
const SOBRE_DOURADO = new Set(['#050505', '#0E0E10', '#0B0B0B', '#0A0A0C'])

function recolher(tokens) {
  const usos = new Map() // hex -> { usos, origens:Set }

  // Nomes mais longos primeiro, para `aco-claro` ganhar a `aco`.
  const nomes = Object.keys(tokens)
    .filter((n) => n !== 'white')
    .sort((a, b) => b.length - a.length)
    .join('|')
  const reTokensDeTexto = new RegExp(`\\btext-(${nomes})\\b`, 'g')

  const registar = (hex, origem, sitio) => {
    const h = hex.toUpperCase()
    if (!usos.has(h)) usos.set(h, { usos: 0, origens: new Set(), sitios: [] })
    const e = usos.get(h)
    e.usos += 1
    e.origens.add(origem)
    e.sitios.push(sitio)
  }

  const linhaDe = (txt, idx) => txt.slice(0, idx).split('\n').length

  for (const f of ficheiros('src')) {
    const txt = readFileSync(f, 'utf8')

    // classes utilitarias arbitrarias: text-[#hex]
    for (const m of txt.matchAll(/text-\[(#[0-9A-Fa-f]{3,8})\]/g)) {
      registar(m[1], 'text-[]', `${f}:${linhaDe(txt, m.index)}`)
    }

    // color: '#hex' inline (exclui backgroundColor, borderColor, etc.)
    for (const m of txt.matchAll(/(?:^|[^a-zA-Z])color:\s*['"](#[0-9A-Fa-f]{3,8})['"]/g)) {
      registar(m[1], 'inline', `${f}:${linhaDe(txt, m.index)}`)
    }

    // color:#hex sem aspas — a forma do CSS inline dentro dos templates de
    // email (`style="...;color:#8A8A8F;"`). Estava fora do alcance do gate,
    // e era por isso que os emails ficaram com o cinzento antigo a 2.18:1
    // quando `src/` foi corrigido a 2026-09-04.
    for (const m of txt.matchAll(/(?:^|[^a-zA-Z-])color:\s*(#[0-9A-Fa-f]{3,8})\b/g)) {
      registar(m[1], 'css-inline', `${f}:${linhaDe(txt, m.index)}`)
    }

    // tokens da marca usados como cor de texto: text-aco, text-brasa, ...
    //
    // A lista sai dos tokens LIDOS do globals.css, nunca escrita a mao. Ate
    // 2026-09-12 estava fixa aqui, e quando `--color-verde` entrou na paleta
    // os seus usos deixaram de ser medidos sem ninguem dar por isso.
    for (const m of txt.matchAll(reTokensDeTexto)) {
      const hex = tokens[m[1]]
      if (hex) registar(hex, `text-${m[1]}`, `${f}:${linhaDe(txt, m.index)}`)
    }
  }

  return usos
}

// ── Relatorio ─────────────────────────────────────────────────────────────
const tokens = lerTokens()
const FUNDOS = lerFundos(tokens)
const usos = recolher(tokens)

const linhas = []
for (const [hex, dados] of usos) {
  if (SOBRE_DOURADO.has(hex)) continue // medido contra o botao dourado, nao contra o fundo
  const rr = FUNDOS.map((f) => racio(hex, f.hex))
  const pior = Math.min(...rr)
  let veredito
  if (pior >= AA_NORMAL) veredito = 'AA'
  else if (pior >= AA_GRANDE) veredito = 'SO TEXTO GRANDE'
  else veredito = 'FALHA'
  linhas.push({ hex, ...dados, rr, pior, veredito })
}

linhas.sort((a, b) => a.pior - b.pior)

const larguraOrigem = Math.max(12, ...linhas.map((l) => [...l.origens].join(', ').length))
const cab = ['Cor', 'Usos', 'Declarada em'.padEnd(larguraOrigem), ...FUNDOS.map((f) => f.nome), 'Veredito']
const sep = ['-------', '----', '-'.repeat(larguraOrigem), ...FUNDOS.map((f) => '-'.repeat(f.nome.length)), '--------------']

console.log('\nContraste WCAG 2.1 — cores usadas como texto em src/\n')
console.log(`| ${cab.join(' | ')} |`)
console.log(`|${sep.map((s) => `-${s}-`).join('|')}|`)

for (const l of linhas) {
  const cols = [
    l.hex,
    String(l.usos).padStart(4),
    [...l.origens].join(', ').padEnd(larguraOrigem),
    ...l.rr.map((r, i) => r.toFixed(2).padStart(FUNDOS[i].nome.length)),
    l.veredito,
  ]
  console.log(`| ${cols.join(' | ')} |`)
}

// ── Verificacao dos usos abaixo de 4.5:1 ────────────────────────────────
// Uma cor entre 3.0 e 4.5 so e aceitavel se TODOS os seus usos forem texto
// grande (>=24px normal, ou >=18.66px a bold) ou graficos (SC 1.4.11, 3:1).
// Cada sitio aqui foi verificado a mao a 2026-09-04. Se aparecer um uso
// novo que nao esteja nesta lista, o script falha.
//
// ATENCAO: isto e um ALLOWLIST. Falha quando aparece um uso novo, NAO quando
// um uso listado desaparece. Quem remover o ultimo uso de uma cor num
// ficheiro tem de tirar a linha daqui, senao fica uma excecao aberta para um
// uso futuro que ninguem verificou. A linha do HowItWorksPage saiu na Fase
// F2: o ordinal do passo era brasa e passou a aco (brasa e cor de acao).
const EXCECOES_VERIFICADAS = {
  '#D62828': [
    ['src/features/auth/components/ErrorBanner.tsx', 'svg aria-hidden, decorativo'],
    ['src/features/admin/components/sections/SettingsSection.tsx', 'svg aria-hidden, decorativo'],
    ['src/features/admin/components/sections/PermissionsSection.tsx', 'icone funcional, SC 1.4.11 pede 3:1'],
  ],
}

let excecoesInvalidas = 0
for (const l of linhas) {
  if (l.pior >= AA_NORMAL) continue
  const permitidos = EXCECOES_VERIFICADAS[l.hex] ?? []
  const naoListados = l.sitios.filter(
    (s) => !permitidos.some(([ficheiro]) => s.startsWith(ficheiro + ':')),
  )
  if (naoListados.length > 0) {
    excecoesInvalidas += naoListados.length
    console.error(`\n${l.hex} (${l.pior.toFixed(2)}:1) usado fora da lista verificada:`)
    for (const s of naoListados) console.error(`   ${s}`)
  }
}

// ══════════════════════════════════════════════════════════════════════════
// TEXTO SOBRE SUPERFICIE COLORIDA
// ══════════════════════════════════════════════════════════════════════════
// O buraco que este gate tinha ate 2026-09-11: media texto contra os fundos
// da PAGINA, nunca contra botoes. O CTA primario da landing era
// `bg-brasa` + `text-branco-cinza` a 14px bold — 4.47:1, reprova AA — e o
// script dizia PASS. Corrigido para #FFFFFF (5.01:1), e agora e medido.

// 1. Os pares que o sistema visual declara em globals.css (classes .btn-*).
//    Nao aparecem como classes utilitarias em src/, por isso tem de estar
//    escritos aqui a mao. Se um .btn-* mudar de cor, atualizar esta tabela.
const PARES_DECLARADOS = [
  { fundo: tokens['brasa'],          texto: '#FFFFFF',                   onde: '.btn-primario' },
  { fundo: tokens['brasa-hover'],    texto: '#FFFFFF',                   onde: '.btn-primario:hover' },
  { fundo: tokens['dourado'],        texto: tokens['fundo'],             onde: '.btn-dourado' },
  { fundo: tokens['dourado-hover'],  texto: tokens['fundo'],             onde: '.btn-dourado:hover' },
  { fundo: tokens['dourado-ativo'],  texto: tokens['fundo'],             onde: '.btn-dourado:active' },
  { fundo: tokens['superficie-alta'], texto: tokens['aco'],              onde: '.btn:disabled' },
  { fundo: tokens['superficie-alta'], texto: tokens['branco-cinza'],     onde: '.btn-secundario:hover' },
]

// 2. Pares encontrados automaticamente em src/: `bg-X` e `text-Y` na mesma
//    linha, ambos tokens da paleta, sem modificador de opacidade (um fundo
//    a 10% nao e uma superficie solida e nao se mede assim).
const NOMES_TOKEN = Object.keys(tokens).sort((a, b) => b.length - a.length).join('|')
const RE_BG = new RegExp(`\\bbg-(${NOMES_TOKEN})(?![\\w/-])`, 'g')
const RE_TEXTO = new RegExp(`\\btext-(${NOMES_TOKEN})(?![\\w/-])`, 'g')

// Pares verificados a mao que NAO sao texto sobre esse fundo — tipicamente um
// contentor cujo `bg` e o `text` de um filho aparecem na mesma linha.
const PARES_IGNORADOS = new Set([
  'fundo|branco-cinza', 'fundo|aco', 'fundo|aco-claro', 'fundo|dourado', 'fundo|brasa-texto',
  'superficie|branco-cinza', 'superficie|aco', 'superficie|aco-claro', 'superficie|dourado', 'superficie|brasa-texto',
  'superficie-alta|branco-cinza', 'superficie-alta|aco', 'superficie-alta|aco-claro', 'superficie-alta|dourado',
  'onix|branco-cinza', 'onix|aco', 'onix|aco-claro', 'onix|dourado', 'onix|brasa-texto',
])

const paresEncontrados = new Map()
for (const f of ficheiros('src').filter((f) => /\.tsx?$/.test(f))) {
  const linhasF = readFileSync(f, 'utf8').split('\n')
  linhasF.forEach((linha, i) => {
    const fundos = [...linha.matchAll(RE_BG)].map((m) => m[1])
    const textos = [...linha.matchAll(RE_TEXTO)].map((m) => m[1])
    for (const bg of fundos) {
      for (const tx of textos) {
        const chave = `${bg}|${tx}`
        if (PARES_IGNORADOS.has(chave)) continue
        if (!paresEncontrados.has(chave)) paresEncontrados.set(chave, [])
        paresEncontrados.get(chave).push(`${f}:${i + 1}`)
      }
    }
  })
}

console.log('\nTexto sobre superficie colorida\n')
console.log('| Fundo             | Texto             | Racio | Veredito | Onde |')
console.log('|-------------------|-------------------|-------|----------|------|')

let paresFalhados = 0

function avaliarPar(fundoHex, textoHex, onde) {
  if (!fundoHex || !textoHex) return
  const r = racio(textoHex, fundoHex)
  const ok = r >= AA_NORMAL
  if (!ok) paresFalhados += 1
  console.log(
    `| ${fundoHex.padEnd(17)} | ${textoHex.padEnd(17)} | ${r.toFixed(2).padStart(5)} | ${(ok ? 'AA' : 'FALHA').padEnd(8)} | ${onde} |`,
  )
}

for (const par of PARES_DECLARADOS) avaliarPar(par.fundo, par.texto, par.onde)

for (const [chave, sitios] of [...paresEncontrados].sort()) {
  const [bg, tx] = chave.split('|')
  avaliarPar(tokens[bg], tokens[tx], `bg-${bg} + text-${tx} (${sitios.length}x, ex: ${sitios[0]})`)
}

const falhas = linhas.filter((l) => l.veredito === 'FALHA')
const grandes = linhas.filter((l) => l.veredito === 'SO TEXTO GRANDE')
const totalUsos = linhas.reduce((s, l) => s + l.usos, 0)

console.log(`\nCores distintas: ${linhas.length}   Usos: ${totalUsos}`)
console.log(`AA em todo o lado: ${linhas.length - falhas.length - grandes.length}`)
console.log(`So texto grande:   ${grandes.length}${grandes.length ? '  -> ' + grandes.map((l) => l.hex).join(', ') : ''}`)
console.log(`FALHA:             ${falhas.length}${falhas.length ? '  -> ' + falhas.map((l) => l.hex).join(', ') : ''}`)

for (const l of grandes) {
  const notas = EXCECOES_VERIFICADAS[l.hex] ?? []
  console.log(`\n${l.hex} — ${l.pior.toFixed(2)}:1. Usos verificados um a um:`)
  for (const [ficheiro, porque] of notas) console.log(`   ${ficheiro} — ${porque}`)
}

if (falhas.length > 0) {
  console.error('\nERRO: existem cores de texto abaixo de 4.5:1 no pior fundo real.')
  process.exit(1)
}
if (excecoesInvalidas > 0) {
  console.error(`\nERRO: ${excecoesInvalidas} uso(s) de cor abaixo de 4.5:1 fora da lista verificada.`)
  process.exit(1)
}
if (paresFalhados > 0) {
  console.error(`\nERRO: ${paresFalhados} par(es) de texto sobre superficie colorida abaixo de 4.5:1.`)
  process.exit(1)
}
console.log('\nOK — nenhuma linha em FALHA, nenhum par texto/fundo abaixo de 4.5:1,')
console.log('e todos os usos abaixo de 4.5:1 estao verificados.\n')
