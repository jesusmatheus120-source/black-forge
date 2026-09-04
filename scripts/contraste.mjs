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
// Só entram aqui fundos que REALMENTE carregam texto. O #2A2A2E do
// levantamento de 2026-08-29 foi excluido: os seus 7 usos sao barras de
// esqueleto vazias em QuizPlanTeaser.tsx, sem texto por cima.
const FUNDOS = [
  { nome: 'pagina #050505', hex: '#050505' },
  { nome: 'cartao #141416', hex: '#141416' },
  { nome: 'mais claro #1A1A1A', hex: '#1A1A1A' },
]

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
  const tokens = {}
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
const SOBRE_DOURADO = new Set(['#050505', '#0E0E10', '#0B0B0B'])

function recolher(tokens) {
  const usos = new Map() // hex -> { usos, origens:Set }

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

    // tokens da marca usados como cor de texto: text-aco, text-brasa, ...
    for (const m of txt.matchAll(/\btext-(branco-cinza|brasa-texto|aco-claro|dourado|brasa|onix|aco)\b/g)) {
      const hex = tokens[m[1]]
      if (hex) registar(hex, `text-${m[1]}`, `${f}:${linhaDe(txt, m.index)}`)
    }
  }

  return usos
}

// ── Relatorio ─────────────────────────────────────────────────────────────
const tokens = lerTokens()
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
const EXCECOES_VERIFICADAS = {
  '#D62828': [
    ['src/features/landing/components/HowItWorksPage.tsx', 'numero do passo, fontSize 1.6rem = 25.6px'],
    ['src/app/[locale]/page.tsx', 'titulo do hero (clamp >= 3rem) e dois icones de cartao'],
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
console.log('\nOK — nenhuma linha em FALHA, e todos os usos abaixo de 4.5:1 estao verificados.\n')
