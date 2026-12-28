// Ilustrações próprias por tipo de aparelho, no lugar das fotos de produto (600x600, WebP).
// Motivo: as fotos vinham de lojas, e os programas de afiliados não permitem guardar essas imagens.
// Rode: node scripts/gerar-ilustracoes.mjs
// Foto autorizada pela marca: ponha o slug em AUTORIZADAS (com a origem da autorização) para o script não sobrescrever.
import sharp from 'sharp';
import { readFileSync } from 'node:fs';

const AUTORIZADAS = [];

const C = { corpo: '#e8eff7', corpo2: '#d3dfec', linha: '#23425f', escuro: '#2b4a68', azul: '#0b5cab', claro: '#bfe0ff', vidro: '#9cc8ef', amarelo: '#ffd84d', cafe: '#6b4226' };
const st = `stroke="${C.linha}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"`;
const r = (x, y, w, h, rx, f = C.corpo, s = st) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${s}/>`;
const c = (x, y, raio, f = C.corpo, s = st) => `<circle cx="${x}" cy="${y}" r="${raio}" fill="${f}" ${s}/>`;
const l = (d, w = 7, cor = C.linha, f = 'none') => `<path d="${d}" fill="${f}" stroke="${cor}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const chao = (cx, rx, y) => `<ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="14" fill="#dbe6f1"/>`;
const vento = (x, y, w = 5) => [0, 46, 92].map((dx) => l(`M${x + dx} ${y}q-16 20 0 40t0 40`, w, '#6cb4ff')).join('');
const pas = (cx, cy, raio, n, cor = C.azul) => Array.from({ length: n }, (_, i) => `<path transform="rotate(${(360 / n) * i} ${cx} ${cy})" d="M${cx} ${cy}C${cx + raio * 0.55} ${cy - raio * 0.25} ${cx + raio * 0.5} ${cy - raio * 0.9} ${cx} ${cy - raio * 0.92}C${cx - raio * 0.12} ${cy - raio * 0.6} ${cx - raio * 0.08} ${cy - raio * 0.3} ${cx} ${cy}Z" fill="${cor}"/>`).join('');
const pes = (x1, x2, y) => r(x1, y, 34, 18, 5, C.escuro) + r(x2, y, 34, 18, 5, C.escuro);

const geladeira = (dentro, x = 190, w = 220) => chao(300, w / 2 + 40, 540) + pes(x + 18, x + w - 52, 518) + r(x, 60, w, 462, 20) + dentro;
const puxador = (x, y, h) => l(`M${x} ${y}v${h}`, 11, C.escuro);
const cafe = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${l('M62 14h14a14 14 0 0 1 0 32h-16', 6)}<path d="M0 0h66v34a24 24 0 0 1-24 24H24A24 24 0 0 1 0 34Z" fill="#fff" ${st}/>${''}</g>`;
const eletrica = (jarra) => chao(300, 170, 530) + r(150, 90, 300, 90, 20) + r(150, 90, 90, 420, 20, C.corpo2) + r(150, 460, 300, 54, 16, C.escuro) + r(268, 178, 130, 44, 10, C.azul) + c(420, 135, 9, C.amarelo, '') + r(170, 215, 30, 150, 12, C.vidro) + jarra;
const maquinaFrontal = (extra) => chao(300, 190, 536) + pes(156, 410, 510) + r(130, 80, 340, 436, 22) + l('M130 165h340') + r(156, 106, 96, 34, 8, C.vidro) + c(410, 122, 20, C.corpo2) + c(300, 340, 122, C.corpo2) + c(300, 340, 86, C.vidro) + l('M228 362q36-30 72 0t72 0', 9, '#fff') + extra;

const D = {
  portatil: chao(300, 150, 540) + r(190, 90, 220, 430, 30) + r(216, 118, 168, 74, 12, C.escuro) + [136, 155, 174].map((y) => l(`M232 ${y}h136`, 5, C.claro)).join('') + r(250, 216, 100, 34, 10, C.vidro) + [350, 380, 410, 440].map((y) => l(`M232 ${y}h136`, 6, '#9fb4c9')).join('') + c(222, 526, 14, C.escuro) + c(378, 526, 14, C.escuro) + l('M410 300c60 0 50 60 50 90s0 60 60 60', 38) + l('M410 300c60 0 50 60 50 90s0 60 60 60', 25, C.corpo2),
  split: r(70, 170, 460, 150, 26) + l('M70 268h460') + r(110, 280, 380, 22, 10, C.escuro) + r(420, 200, 70, 30, 8, C.vidro) + [180, 270, 360].map((x) => l(`M${x} 350q-22 26 0 52t0 52`, 9, '#6cb4ff')).join(''),
  embutir: r(90, 90, 420, 420, 18) + r(90, 90, 420, 84, 18, C.escuro) + r(240, 112, 120, 40, 8, C.vidro) + c(160, 132, 19) + c(440, 132, 19) + l('M140 206h320', 13, C.escuro) + r(134, 238, 332, 232, 14, C.vidro) + l('M150 330h300M150 400h300', 6, '#fff'),
  bancada: chao(300, 240, 478) + pes(96, 470, 446) + r(60, 150, 480, 300, 20) + r(90, 200, 310, 215, 12, C.vidro) + l('M100 178h290', 12, C.escuro) + l('M106 300h278M106 350h278', 6, '#fff') + l('M424 150v300') + [212, 300, 388].map((y) => c(482, y, 26, C.escuro) + l(`M482 ${y}v-16`, 6, '#fff')).join(''),
  teto: l('M300 60v130', 14) + r(250, 44, 100, 34, 10, C.escuro) + `<g fill="${C.azul}"><path d="M250 215C170 170 70 180 44 214c-10 16 4 34 30 36 70 6 130 0 180-14Z"/><path d="M350 215c80-45 180-35 206-1 10 16-4 34-30 36-70 6-130 0-180-14Z"/><path d="M276 246c-20 40-60 80-88 92-14 4-20-8-14-20 18-34 50-66 84-88Z" opacity=".75"/><path d="M324 246c20 40 60 80 88 92 14 4 20-8 14-20-18-34-50-66-84-88Z" opacity=".75"/></g>` + r(236, 184, 128, 72, 24) + `<path d="M232 268h136c0 58-30 86-68 86s-68-28-68-86Z" fill="${C.amarelo}" ${st}/>` + l('M300 392v46M214 372l-26 36M386 372l26 36', 7, C.amarelo),
  coluna: chao(300, 130, 545) + r(200, 512, 200, 28, 14, C.escuro) + l('M300 380v132', 20) + r(276, 372, 48, 60, 12, C.escuro) + c(300, 215, 160, '#f4f8fc') + pas(300, 215, 138, 5) + c(300, 215, 110, 'none', `stroke="${C.linha}" stroke-width="3" opacity=".45"`) + c(300, 215, 66, 'none', `stroke="${C.linha}" stroke-width="3" opacity=".45"`) + c(300, 215, 30, C.escuro),
  climatizador: chao(300, 150, 540) + r(180, 80, 240, 440, 26) + r(208, 108, 184, 40, 10, C.escuro) + r(208, 170, 184, 150, 12, C.vidro) + [200, 230, 260, 290].map((y) => l(`M224 ${y}h152`, 6, '#fff')).join('') + l('M180 350h240') + r(208, 376, 184, 116, 12, '#fff') + `<path d="M214 440q22-16 43 0t43 0 43 0 43 0v40a8 8 0 0 1-8 8H222a8 8 0 0 1-8-8Z" fill="#6cb4ff"/>` + c(214, 526, 14, C.escuro) + c(386, 526, 14, C.escuro),
  duplex: geladeira(l('M190 200h220') + puxador(216, 110, 62) + puxador(216, 232, 110) + r(310, 226, 64, 34, 8, C.vidro)),
  inverse: geladeira(l('M190 370h220') + puxador(216, 220, 116) + puxador(216, 398, 62) + r(310, 96, 64, 34, 8, C.vidro)),
  french: geladeira(l('M300 60v290M165 350h270') + puxador(280, 160, 120) + puxador(320, 160, 120) + l('M250 390h100', 11, C.escuro), 165, 270),
  sbs: geladeira(l('M280 60v462') + puxador(260, 190, 160) + puxador(302, 190, 160) + r(180, 200, 58, 86, 8, C.vidro), 155, 290),
  cesto: chao(300, 150, 520) + `<path d="M170 170q0-90 90-90h80q90 0 90 90v290q0 40-40 40H210q-40 0-40-40Z" fill="${C.corpo}" ${st}/>` + r(230, 116, 140, 56, 14, C.escuro) + c(268, 144, 9, C.claro, '') + c(300, 144, 9, C.amarelo, '') + c(332, 144, 9, C.claro, '') + l('M170 250h260') + r(205, 284, 190, 116, 16, C.corpo2) + r(272, 330, 56, 130, 18, C.escuro),
  afforno: chao(300, 200, 520) + pes(150, 416, 494) + r(120, 90, 360, 410, 28) + r(160, 118, 280, 64, 14, C.escuro) + c(240, 150, 10, C.claro, '') + c(300, 150, 10, C.amarelo, '') + c(360, 150, 10, C.claro, '') + l('M200 214h200', 13, C.escuro) + r(160, 244, 280, 216, 14, C.vidro) + l('M174 316h252M174 388h252', 6, '#fff'),
  topload: chao(300, 180, 540) + pes(156, 410, 516) + r(130, 130, 340, 392, 22) + `<path d="M150 130l22-66h256l22 66Z" fill="${C.escuro}" ${st}/>` + r(250, 84, 100, 28, 8, C.vidro) + c(206, 98, 11, C.claro, '') + c(394, 98, 11, C.amarelo, '') + `<path d="M166 168h268v50q0 18-18 18H184q-18 0-18-18Z" fill="${C.vidro}" ${st}/>` + l('M200 200q25-18 50 0t50 0 50 0 50 0', 7, '#fff'),
  frontal: maquinaFrontal(''),
  lavaseca: maquinaFrontal(c(300, 122, 14, C.amarelo, '') + l('M300 100v-1M300 145v1M278 122h-1M322 122h1', 6, C.amarelo)),
  capsula: chao(300, 160, 528) + `<path d="M180 150q0-70 70-70h110q60 0 60 60v50H290v250h-110Z" fill="${C.corpo}" ${st}/>` + r(170, 440, 270, 70, 18, C.escuro) + r(318, 190, 70, 40, 8, C.azul) + r(206, 210, 46, 170, 14, C.vidro) + `<path d="M322 104h62l-9 40h-44Z" fill="${C.amarelo}" ${st}/>` + l('M353 236v60', 7, C.cafe) + cafe(318, 366),
  eletricaVidro: eletrica(`<path d="M282 262h118l22 60v90q0 34-34 34h-94q-34 0-34-34v-90Z" fill="#eaf4fd" ${st}/><path d="M266 352h150v58q0 30-30 30h-90q-30 0-30-30Z" fill="${C.cafe}"/>` + l('M424 316h30q24 0 24 30v26q0 30-34 30', 11)),
  eletricaTermica: eletrica(`<path d="M286 244h108l24 54v118q0 30-30 30h-96q-30 0-30-30V298Z" fill="${C.corpo2}" ${st}/>` + r(296, 222, 88, 26, 8, C.escuro) + l('M284 312v96', 8, '#fff') + l('M420 312h28q24 0 24 30v30q0 30-32 30', 11)),
  moedor: chao(300, 190, 536) + `<path d="M190 60h180l-20 78H210Z" fill="${C.vidro}" ${st}/>` + [[232, 104], [264, 90], [296, 108], [328, 92]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="10" transform="rotate(-25 ${x} ${y})" fill="${C.cafe}"/>`).join('') + r(120, 138, 360, 150, 22) + r(120, 138, 110, 380, 22, C.corpo2) + r(120, 464, 360, 58, 16, C.escuro) + r(262, 170, 190, 62, 12, C.escuro) + c(300, 201, 10, C.claro, '') + c(336, 201, 10, C.amarelo, '') + r(368, 186, 64, 30, 6, C.vidro) + r(300, 288, 100, 40, 8, C.azul) + l('M334 334v44M366 334v44', 6, C.cafe) + cafe(314, 394, 1),
};

const tipoDe = {
  produtos: () => 'portatil', inverter: () => 'split', forno: () => 'embutir', bancada: () => 'bancada', ventilador: () => 'teto', coluna: () => 'coluna', climatizador: () => 'climatizador',
  geladeira: (b) => ({ Duplex: 'duplex', Inverse: 'inverse', 'French Door': 'french', 'Side by Side': 'sbs' })[b.match(/ {4}tipo: '([^']+)'/)[1]],
  airfryer: (b) => (/ {4}formato: 'Cesto'/.test(b) ? 'cesto' : 'afforno'),
  maquina: (b) => ({ 'Abertura superior': 'topload', Frontal: 'frontal', 'Lava e seca': 'lavaseca' })[b.match(/ {4}tipo: '([^']+)'/)[1]],
  cafeteira: () => 'capsula', 'cafeteira-moedor': () => 'moedor',
  'cafeteira-eletrica': (b) => (/ {4}jarra: '[^']*([Ii]nox|[Tt]érmica)/.test(b) ? 'eletricaTermica' : 'eletricaVidro'),
};

const imagem = {};
for (const k of Object.keys(D)) imagem[k] = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600"><rect width="600" height="600" fill="#fff"/>${D[k]}</svg>`)).webp({ quality: 90 }).toBuffer();

let n = 0;
for (const [arq, tipo] of Object.entries(tipoDe)) {
  const blocos = readFileSync(`src/data/${arq}.ts`, 'utf8').split(/(?=^ {4}slug: ')/m).slice(1);
  for (const b of blocos) {
    const slug = b.match(/slug: '([^']+)'/)[1];
    if (AUTORIZADAS.includes(slug)) continue;
    const t = tipo(b);
    if (!imagem[t]) throw new Error(`Sem ilustração para ${slug} (${t})`);
    await sharp(imagem[t]).toFile(`public/images/produtos/${slug}.webp`);
    n++;
  }
}
console.log(`${n} ilustrações gravadas`);
if (process.argv[2]) { // folha de conferência
  const ks = Object.keys(D);
  await sharp({ create: { width: 1500, height: Math.ceil(ks.length / 5) * 300, channels: 3, background: '#fff' } })
    .composite(await Promise.all(ks.map(async (k, i) => ({ input: await sharp(imagem[k]).resize(290, 290).toBuffer(), left: (i % 5) * 300 + 5, top: Math.floor(i / 5) * 300 + 5 })))).png().toFile(process.argv[2]);
}
