// Generates the four "menu" drink illustrations used next to each project.
// Run: node make-cups.mjs
import { writeFileSync, mkdirSync } from 'node:fs';

const drinks = [
  { file: 'cup-hsk', tea: '#C8D98F', top: '#EEF3D6', label: 'jasmine green tea with a hanzi on top',
    deco: `<text x="70" y="100" text-anchor="middle" font-family="'Noto Serif SC','Songti SC','SimSun',serif" font-size="30" fill="#5E7350">汉</text>` },
  { file: 'cup-flash', tea: '#F4B6B0', top: '#FCE4E0', label: 'strawberry milk with a flashcard straw tag',
    deco: `<rect x="96" y="20" width="34" height="24" rx="4" fill="#FFFDF8" stroke="#E7D3B8" stroke-width="2" transform="rotate(14 113 32)"/><text x="113" y="37" text-anchor="middle" font-family="Georgia,serif" font-size="13" fill="#9A5A48" transform="rotate(14 113 32)">字</text>` },
  { file: 'cup-carbon', tea: '#9DB38A', top: '#DDE8CF', label: 'iced matcha with a little leaf',
    deco: `<path d="M56 96 q14 -28 34 -14 q-12 26 -34 14 Z" fill="#5E7350"/><path d="M58 94 q12 -10 26 -10" stroke="#DDE8CF" stroke-width="2" fill="none"/>` },
  { file: 'cup-web', tea: '#EFA65A', top: '#FBE2B4', label: 'Thai tea with a little star',
    deco: `<path d="M70 78 l6 13 14 2 -10 10 3 14 -13 -7 -13 7 3 -14 -10 -10 14 -2 Z" fill="#FFF6E4"/>` },
];

mkdirSync('assets', { recursive: true });
for (const d of drinks) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 170" width="140" height="170" role="img" aria-label="${d.label}">
  <style>.f{animation:f 3.4s ease-in-out infinite}@keyframes f{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}@media (prefers-reduced-motion:reduce){.f{animation:none}}</style>
  <g class="f">
    <rect x="80" y="6" width="9" height="70" rx="4" fill="#C79E77" transform="rotate(12 84 40)"/>
    <ellipse cx="70" cy="44" rx="46" ry="10" fill="#FFFDF8" stroke="#E7D3B8" stroke-width="3"/>
    <path d="M26 46 h88 l-10 108 q-34 10 -68 0 Z" fill="#FFFDF8" stroke="#E7D3B8" stroke-width="3"/>
    <path d="M30 66 h80 l-8 86 q-32 9 -64 0 Z" fill="${d.tea}"/>
    <path d="M30 66 h80 l-1.5 14 h-77 Z" fill="${d.top}"/>
    <g fill="#4A3628"><circle cx="50" cy="144" r="5"/><circle cx="64" cy="148" r="5"/><circle cx="78" cy="148" r="5"/><circle cx="92" cy="144" r="5"/><circle cx="57" cy="137" r="5"/><circle cx="85" cy="137" r="5"/></g>
    ${d.deco}
    <circle cx="56" cy="122" r="2.6" fill="#4A3628"/><circle cx="84" cy="122" r="2.6" fill="#4A3628"/>
    <path d="M65 127 q5 4 10 0" stroke="#4A3628" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <circle cx="48" cy="128" r="3.6" fill="#F2A08C" opacity=".7"/><circle cx="92" cy="128" r="3.6" fill="#F2A08C" opacity=".7"/>
  </g>
</svg>
`;
  writeFileSync(`assets/${d.file}.svg`, svg);
}
console.log('cups written');
