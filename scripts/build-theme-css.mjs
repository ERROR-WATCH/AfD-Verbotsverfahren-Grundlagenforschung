#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputRelative = 'assets/css/theme.css';
const sourceRelatives = ['index.html', 'dashboard/statistik.html', 'dokumente/index.html'];
const check = process.argv.includes('--check');

const preserve = new Set([
  'bg-black', 'bg-black/20', 'bg-white/20', 'bg-brand-dark', 'bg-brand-blue', 'bg-brand-blue/20',
  'bg-brand-red', 'bg-brand-red/20', 'bg-brand-gold', 'bg-blue-500', 'bg-blue-600', 'bg-blue-800',
  'bg-red-500', 'bg-red-700', 'bg-amber-600', 'bg-emerald-600', 'bg-orange-600', 'bg-sky-600',
  'text-white', 'text-slate-300', 'text-brand-gold', 'border-white/10', 'border-transparent',
  'border-brand-gold', 'border-brand-gold/30', 'border-slate-700', 'border-slate-800',
]);

const values = {
  bg: {
    white: '#0f172a', 'white/20': 'rgba(255,255,255,0.20)',
    'slate-50': '#111c2f', 'slate-100': '#1e293b', 'slate-200': '#334155', 'slate-500': '#475569', 'slate-700': '#334155', 'slate-800': '#1e293b',
    'blue-50': '#172554', 'blue-50/30': 'rgba(30,64,175,0.24)', 'blue-50/40': 'rgba(30,64,175,0.30)', 'blue-50/50': 'rgba(30,64,175,0.36)', 'blue-50/60': 'rgba(30,64,175,0.42)', 'blue-100': '#1e3a8a',
    'red-50': '#450f1a', 'red-50/35': 'rgba(127,29,29,0.28)', 'red-50/40': 'rgba(127,29,29,0.32)', 'red-50/50': 'rgba(127,29,29,0.38)', 'red-50/60': 'rgba(127,29,29,0.44)', 'red-100': '#7f1d1d',
    'amber-50': '#451a03', 'amber-50/30': 'rgba(120,53,15,0.28)', 'amber-50/50': 'rgba(120,53,15,0.40)', 'amber-100': '#78350f',
    'emerald-50': '#022c22', 'emerald-50/35': 'rgba(6,78,59,0.32)', 'emerald-100': '#065f46',
    'green-50': '#022c22', 'green-100': '#065f46', 'purple-50': '#2e1065', 'purple-50/35': 'rgba(76,29,149,0.32)', 'purple-100': '#4c1d95',
  },
  text: {
    'slate-400': '#cbd5e1', 'slate-500': '#94a3b8', 'slate-600': '#cbd5e1', 'slate-700': '#e2e8f0', 'slate-800': '#f1f5f9',
    'brand-dark': '#f8fafc', 'brand-blue': '#93c5fd', 'brand-red': '#fca5a5',
    'blue-500': '#60a5fa', 'blue-700': '#bfdbfe', 'blue-800': '#bfdbfe', 'blue-900': '#93c5fd', 'blue-950': '#93c5fd',
    'red-500': '#f87171', 'red-600': '#fca5a5', 'red-700': '#fca5a5', 'red-800': '#fecaca', 'red-900': '#fecaca', 'red-950': '#fecaca',
    'amber-700': '#fcd34d', 'amber-800': '#fbbf24', 'amber-900': '#fde68a', 'amber-950': '#fde68a',
    'emerald-700': '#6ee7b7', 'emerald-800': '#34d399', 'green-600': '#86efac', 'green-700': '#86efac', 'green-800': '#bbf7d0', 'purple-700': '#d8b4fe',
  },
  border: {
    white: '#475569', 'slate-100': '#334155', 'slate-200': '#475569', 'slate-300': '#475569',
    'blue-100': '#1e3a8a', 'blue-200': '#1e40af', 'brand-blue': '#60a5fa', 'brand-blue/40': 'rgba(96,165,250,0.55)', 'brand-red': '#f87171', 'brand-red/30': 'rgba(248,113,113,0.45)',
    'red-100': '#7f1d1d', 'red-200': '#991b1b', 'amber-100': '#78350f', 'amber-200': '#92400e', 'amber-500': '#d97706',
    'emerald-100': '#065f46', 'emerald-200': '#047857', 'emerald-600': '#10b981', 'green-200': '#047857', 'purple-100': '#4c1d95',
  },
};

const prefixes = [
  ['placeholder-', 'text'], ['decoration-', 'decoration'], ['divide-', 'border'], ['border-', 'border'],
  ['bg-', 'bg'], ['text-', 'text'], ['ring-', 'ring'], ['outline-', 'outline'], ['accent-', 'accent'],
  ['caret-', 'caret'], ['fill-', 'fill'], ['stroke-', 'stroke'], ['from-', 'gradient'], ['via-', 'gradient'], ['to-', 'gradient'],
];
const layoutTokens = new Set([
  'border-b', 'border-b-2', 'border-l-2', 'border-l-4', 'border-r', 'border-t', 'border-t-4', 'border-y', 'border-color', 'border-radius',
  'text-xs', 'text-sm', 'text-base', 'text-lg', 'text-xl', 'text-2xl', 'text-3xl', 'text-4xl', 'text-5xl',
  'text-center', 'text-left', 'text-right', 'text-ellipsis', 'text-decoration', 'text-decoration-thickness', 'text-underline-offset', 'text-align',
  'outline-none', 'ring-2', 'decoration-2',
]);

function kind(token) {
  if (layoutTokens.has(token) || token.includes('[') || token.startsWith('shadow-') || token.startsWith('bg-gradient-') || /^divide-(?:[xy]|$)/.test(token)) return null;
  for (const [prefix, family] of prefixes) {
    if (!token.startsWith(prefix)) continue;
    const remainder = token.slice(prefix.length);
    if (!remainder || /^(?:\d|xs$|sm$|base$|lg$|xl$)/.test(remainder)) return null;
    return { family, remainder, prefix };
  }
  return null;
}

function property(family, prefix) {
  if (family === 'bg') return 'background-color';
  if (family === 'text') return 'color';
  if (family === 'border') return prefix === 'divide-' ? 'border-color' : prefix === 'ring-' ? '--tw-ring-color' : prefix === 'outline-' ? 'outline-color' : 'border-color';
  if (family === 'decoration') return 'text-decoration-color';
  if (family === 'accent') return 'accent-color';
  if (family === 'caret') return 'caret-color';
  if (family === 'fill') return 'fill';
  if (family === 'stroke') return 'stroke';
  return null;
}

function darkValue(token, info) {
  if (preserve.has(token) || info.family === 'gradient') return { preserved: true };
  if (info.family === 'ring') {
    if (token === 'ring-blue-100') return { property: '--tw-ring-color', value: '#1e3a8a' };
    if (token === 'ring-brand-blue') return { property: '--tw-ring-color', value: '#60a5fa' };
  }
  const table = values[info.family];
  const value = table?.[info.remainder];
  if (!value) return { uncovered: true };
  return { property: property(info.family, info.prefix), value };
}

function extractTokens() {
  const tokens = new Set();
  const classPattern = /\bclass\s*=\s*(?:"([^"]*)"|'([^']*)'|`([^`]*)`)/g;
  const tokenPattern = /(?<![\w-])((?:bg|text|border|from|via|to|ring|shadow|divide|placeholder|outline|decoration|accent|caret|fill|stroke)-[A-Za-z0-9_./%\[\]#-]+)/g;
  for (const relative of sourceRelatives) {
    const source = fs.readFileSync(path.join(root, relative), 'utf8');
    for (const classMatch of source.matchAll(classPattern)) {
      const classValue = classMatch[1] ?? classMatch[2] ?? classMatch[3] ?? '';
      for (const match of classValue.matchAll(tokenPattern)) tokens.add(match[1]);
    }
  }
  return [...tokens].sort();
}

function build() {
  const rules = [];
  const uncovered = [];
  let preserved = 0;
  for (const token of extractTokens()) {
    const info = kind(token);
    if (!info) continue;
    const result = darkValue(token, info);
    if (result.uncovered) {
      uncovered.push(token);
    } else if (result.preserved) {
      preserved += 1;
    } else {
      rules.push(`html.dark [class~=${JSON.stringify(token)}] { ${result.property}: ${result.value}; }`);
    }
  }
  if (uncovered.length) throw new Error(`Keine Dark-Zuordnung fuer: ${uncovered.join(', ')}`);
  const css = `/* Generiert durch scripts/build-theme-css.mjs; nicht manuell bearbeiten. */
:root { color-scheme: light; }
html.dark { color-scheme: dark; }
html.dark body { background-color: #020617; color: #f1f5f9; }
html.dark input, html.dark select, html.dark textarea { background-color: #0f172a; color: #f1f5f9; border-color: #475569; }
html.dark input::placeholder, html.dark textarea::placeholder { color: #94a3b8; }
html.dark table, html.dark th, html.dark td { border-color: #334155; }
html.dark .stat-bar-track { background: #334155; }
html.dark .tab-btn.active { color: #fbbf24; border-color: #fbbf24; background-color: rgba(251,191,36,0.12); }
html.dark #readmeContent a { color: #93c5fd; }
html.dark #readmeContent a:hover { color: #fca5a5; background: rgba(251,191,36,0.14); }
main.flex-grow { width: 100%; min-width: 0; }
#portal, .tab-content, #casesGrid, .case-card, .case-card > div { min-width: 0; }
.case-card p, .case-card h3, .case-card h4 { overflow-wrap: anywhere; }
html.dark .theme-toggle { background-color: #1e293b; color: #f8fafc; border-color: #475569; }
html.dark .theme-toggle:hover { background-color: #334155; border-color: #fbbf24; }
.theme-toggle { display: inline-flex; align-items: center; justify-content: center; gap: 0.45rem; border: 1px solid #cbd5e1; border-radius: 9999px; background: #fff; color: #0f172a; padding: 0.45rem 0.75rem; font-size: 0.75rem; font-weight: 700; line-height: 1; cursor: pointer; white-space: nowrap; }
.theme-toggle:hover { border-color: #d97706; color: #b45309; }
.theme-toggle:focus-visible { outline: 3px solid #d97706; outline-offset: 3px; }
.theme-document-body { margin: 0; min-height: 100vh; background: #f8fafc; color: #0f172a; font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
html.dark .theme-document-body { background: #020617; color: #f1f5f9; }
.theme-document { max-width: 72rem; margin: 0 auto; padding: 2rem 1rem; }
.theme-document-header { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1.5rem; }
.theme-document h1 { margin: 0; font-size: clamp(1.65rem, 4vw, 2.35rem); line-height: 1.15; }
.theme-document p { line-height: 1.65; }
.theme-document ul { margin: 1.5rem 0 0; padding: 1.25rem 1.25rem 1.25rem 2.5rem; background: #fff; border: 1px solid #e2e8f0; border-radius: 0.75rem; line-height: 2; }
html.dark .theme-document ul { background: #0f172a; border-color: #334155; }
.theme-document a { color: #1e3a8a; text-underline-offset: 0.2em; }
.theme-document a:hover { color: #b91c1c; }
html.dark .theme-document a { color: #93c5fd; }
html.dark .theme-document a:hover { color: #fca5a5; }
${rules.join('\n')}
`;
  return { css, preserved, rules: rules.length };
}

const result = build();
const output = path.join(root, outputRelative);
if (check) {
  const current = fs.existsSync(output) ? fs.readFileSync(output, 'utf8') : '';
  if (current !== result.css) throw new Error(`Theme-CSS driftet. Bitte node scripts/build-theme-css.mjs ausfuehren (${result.rules} Regeln).`);
  console.log(`Theme-CSS aktuell: ${result.rules} Dark-Regeln, ${result.preserved} bewusst unveraenderte Tokens.`);
} else {
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, result.css);
  console.log(`${outputRelative}: ${result.rules} Dark-Regeln, ${result.preserved} bewusst unveraenderte Tokens.`);
}
