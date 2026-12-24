<script setup lang="ts">
import { computed } from 'vue'

/*
 * Illustrations du cours, dessinées avec les mêmes briques : personnages, bulles, post-its.
 * Usage : <Illus kind="cercle" />, ou <Illus kind="posture" bas /> pour l'ancrer en bas de la slide.
 */
const props = defineProps<{ kind: string; bas?: boolean }>()

const C = { j: '#FFE066', r: '#FFA8D5', b: '#74C0FC', v: '#8CE99A', o: '#FFA94D', h: '#D9F24F', w: '#FFFFFF', g: '#D6D6D6' }
type Couleur = keyof typeof C

// Personnage : (x, y) = pieds. Bouche : sourire, plat ou triste. Bras : droit (d) ou gauche (g) levé.
const P = (x: number, y: number, c: Couleur, o: { bras?: 'd' | 'g', bouche?: 'plat' | 'triste' | 'parle', s?: number } = {}) => {
  const m = o.bouche === 'plat' ? 'M-5 -72H5' : o.bouche === 'triste' ? 'M-6 -70Q0 -76 6 -70' : 'M-6 -74Q0 -67 6 -74'
  const bras = o.bras ? `<path d="${o.bras === 'd' ? 'M17 -38 40 -66' : 'M-17 -38 -40 -66'}" stroke-width="5"/>` : ''
  return `<g transform="translate(${x} ${y}) scale(${o.s ?? 1})">${bras}<path d="M-22 0V-30Q-22 -54 0 -54Q22 -54 22 -30V0Z" fill="${C[c]}"/><circle cy="-77" r="19" fill="#fff"/><path d="M-6 -82v1M6 -82v1" stroke-width="4"/>${o.bouche === 'parle' ? '<circle cy="-70" r="4" fill="#0A0A0A"/>' : `<path d="${m}" stroke-width="3"/>`}</g>`
}
// Bulle : (x, y) = coin haut gauche, queue vers le bas à la position q
const B = (x: number, y: number, w: number, t: string, q = 24, c: Couleur = 'w') =>
  `<path d="M${x} ${y}h${w}v38h-${w - q - 16}l-12 14-2-14H${x}Z" fill="${C[c]}"/><text x="${x + w / 2}" y="${y + 26}">${t}</text>`
const N = (x: number, y: number, c: Couleur, r = 0, w = 40, h = 32) =>
  `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0h${w}v${h}H0Z" fill="${C[c]}" stroke-width="3"/><path d="M7 ${h * 0.36}h${w - 14}M7 ${h * 0.66}h${w - 22}" stroke-width="2"/></g>`
const R = (x: number, y: number, w: number, h: number, c: Couleur = 'w') => `<path d="M${x} ${y}h${w}v${h}H${x}Z" fill="${C[c]}"/>`
const sol = (a: number, b: number, y: number) => `<path d="M${a} ${y}H${b}" stroke-width="3"/>`
const T = (x: number, y: number, t: string) => `<text x="${x}" y="${y}">${t}</text>`

const dessins: Record<string, { box: string; alt: string; d: string }> = {
  programme: {
    box: '0 0 1152 170', alt: 'Le matin, le groupe échange. L\'après-midi, une personne facilite devant un mur de post-its.',
    d: sol(60, 500, 166) + P(120, 166, 'b', { bouche: 'parle' }) + B(150, 14, 74, '…', 10) + P(230, 166, 'j') + P(330, 166, 'r') + P(440, 166, 'v', { bouche: 'parle' }) + B(340, 14, 70, '!', 44, 'j')
      + '<path d="M540 90h60M584 74l18 16-18 16"/>' + sol(640, 1100, 166)
      + R(660, 12, 180, 112) + N(676, 26, 'j', -3) + N(730, 24, 'r', 3) + N(784, 28, 'b', -2) + N(684, 76, 'v', 2) + N(742, 74, 'o', -4)
      + P(880, 166, 'h', { bras: 'g' }) + P(960, 166, 'b') + P(1020, 166, 'j') + P(1080, 166, 'r'),
  },
  binomes: {
    box: '0 0 1152 170', alt: 'Trois binômes discutent debout, la personne qui facilite se tient à côté avec un minuteur.',
    d: sol(40, 1110, 166) + P(110, 166, 'b', { bouche: 'parle' }) + P(190, 166, 'r') + B(126, 6, 70, '…', 6)
      + P(390, 166, 'j') + P(470, 166, 'v', { bouche: 'parle' }) + B(388, 6, 70, '?', 44) + P(670, 166, 'o', { bouche: 'parle' }) + P(750, 166, 'b') + B(686, 6, 70, '!', 6)
      + P(990, 166, 'h', { bras: 'd' }) + '<circle cx="1052" cy="76" r="27" fill="#fff"/><path d="M1052 60v16l11 7M1046 44h12"/>' + T(890, 110, 'le cadre'),
  },
  posture: {
    box: '0 0 1152 176', alt: 'À gauche, une personne sur une estrade donne la solution à un groupe muet. À droite, elle pose une question et le groupe a des idées.',
    d: sol(40, 530, 172) + R(70, 128, 90, 44, 'g') + P(115, 128, 'h', { bras: 'd', bouche: 'parle' }) + B(170, 40, 190, 'La solution, c\'est…', 6)
      + P(390, 172, 'b', { bouche: 'plat' }) + P(450, 172, 'j', { bouche: 'plat' }) + P(510, 172, 'r', { bouche: 'triste' })
      + sol(622, 1112, 172) + P(680, 172, 'h') + B(700, 26, 60, '?', 4, 'h')
      + P(830, 172, 'b', { bras: 'd' }) + P(940, 172, 'j', { bouche: 'parle' }) + P(1050, 172, 'r', { bras: 'g' })
      + N(870, 62, 'v', 6) + B(960, 14, 60, '!', 6, 'j') + N(1066, 26, 'o', -5),
  },
  ecoute: {
    box: '0 0 700 180', alt: 'Une personne raconte, l\'autre écoute en silence puis pose une question ouverte.',
    d: sol(30, 670, 176) + P(120, 176, 'b', { bouche: 'parle', s: 1.15 }) + B(150, 22, 250, 'Et là, le projet a dérapé…', 8)
      + P(500, 176, 'h', { s: 1.15 }) + '<path d="M530 84q12 -10 12 6t-10 14M548 68q20 14 4 50" stroke-width="3"/>' + B(570, 22, 100, 'Et toi ?', 10, 'h'),
  },
  cercle: {
    box: '0 0 420 230', alt: 'Six personnes en cercle, l\'une tient l\'objet de parole.',
    d: '<ellipse cx="210" cy="150" rx="185" ry="66" fill="none" stroke-width="3" stroke-dasharray="8 8"/>'
      + P(140, 118, 'b', { s: .9 }) + P(280, 118, 'r', { s: .9 }) + P(36, 178, 'v', { s: .9 }) + P(384, 178, 'j', { s: .9 })
      + P(130, 226, 'o', { s: .9 }) + P(270, 226, 'h', { s: .9, bouche: 'parle', bras: 'd' }) + '<path d="M304 142v34" stroke-width="11" stroke-linecap="round"/><path d="M304 142v34" stroke="#FFA94D" stroke-width="5"/>',
  },
  decision: {
    box: '0 0 420 160', alt: 'Une proposition couverte de gommettes, puis trois personnes qui donnent leur accord.',
    d: R(6, 24, 130, 100, 'j') + '<path d="M22 46h96M22 64h70" stroke-width="3"/>' + [30, 56, 82, 108].map((x, i) => `<circle cx="${x}" cy="98" r="9" fill="${[C.r, C.b, C.r, C.v][i]}" stroke-width="3"/>`).join('')
      + '<path d="M152 78h34M174 66l14 12-14 12"/>' + sol(200, 416, 156) + P(236, 156, 'b', { bras: 'd' }) + P(312, 156, 'r', { bras: 'd' }) + P(384, 156, 'v'),
  },
  groupe: {
    box: '0 0 560 200', alt: 'Un binôme en vert facilite devant un mur, quatre personnes participent.',
    d: sol(10, 550, 170) + R(20, 14, 130, 100) + N(34, 26, 'j', -3) + N(90, 30, 'r', 4) + N(60, 70, 'b', -2)
      + P(186, 170, 'h', { bras: 'g' }) + P(246, 170, 'h') + P(346, 170, 'b') + P(406, 170, 'j') + P(466, 170, 'r') + P(526, 170, 'v')
      + T(216, 194, 'facilitent') + T(436, 194, 'participent'),
  },
  preparer: {
    box: '0 0 420 170', alt: 'Un binôme prépare sa facilitation devant un canevas.',
    d: sol(6, 414, 166) + P(50, 166, 'b', { bras: 'd' }) + R(102, 10, 216, 122) + '<path d="M174 10v122M246 10v122M102 71h144M246 71h72" stroke-width="3"/>' + R(174, 10, 72, 61, 'h') + T(210, 48, 'But')
      + N(112, 24, 'b', -3) + N(260, 26, 'v', 3) + N(114, 86, 'o', 2) + N(190, 86, 'r', -3) + P(370, 166, 'r', { bras: 'g' }),
  },
  feedback: {
    box: '0 0 440 180', alt: 'Une personne offre un feedback comme un cadeau à une autre, qui dit merci.',
    d: sol(10, 430, 176) + P(90, 176, 'b', { bras: 'd' }) + R(134, 74, 60, 44, 'r') + '<path d="M164 74v44M134 94h60M164 74q-22 -24 -26 -8 0 8 26 8 26 0 26 -8 -4 -16 -26 8" stroke-width="3" fill="none"/>'
      + P(320, 176, 'h') + B(342, 24, 90, 'Merci !', 6, 'h'),
  },
  daily: {
    box: '0 0 1152 150', alt: 'L\'équipe debout devant son tableau, avec un minuteur de quinze minutes.',
    d: sol(120, 1030, 146) + R(150, 6, 330, 104) + '<path d="M260 6v104M370 6v104" stroke-width="3" stroke-dasharray="6 6"/>' + N(170, 18, 'j', -2) + N(200, 62, 'b', 2) + N(284, 20, 'r', 3) + N(302, 64, 'j', -3) + N(396, 22, 'v', -2) + N(414, 64, 'v', 3)
      + P(530, 146, 'b', { bras: 'g', bouche: 'parle' }) + P(620, 146, 'j') + P(700, 146, 'r') + P(780, 146, 'v') + P(860, 146, 'o')
      + '<circle cx="970" cy="78" r="42" fill="#D9F24F"/><path d="M960 30h20"/>' + T(970, 86, '15 min'),
  },
  voilier: {
    box: '0 0 440 230', alt: 'La rétrospective du voilier : le vent pousse, l\'ancre freine, les récifs menacent, l\'île est le but.',
    d: '<path d="M4 158q18 -14 36 0t36 0 36 0 36 0 36 0 36 0 36 0 36 0 36 0 36 0 36 0 36 0V228H4Z" fill="#74C0FC" stroke-width="3"/>'
      + '<path d="M100 134h120l-22 38h-76Z" fill="#FFA94D"/><path d="M158 134V24"/><path d="M166 32q56 42 52 92h-52Z" fill="#fff"/><path d="M150 46q-34 34 -40 78h40Z" fill="#FFE066"/>'
      + '<path d="M112 160 82 206M70 198q4 18 22 14M76 186l18 10" /><path d="M268 200l16 -28 14 18 12 -22 20 32Z" fill="#D6D6D6"/><path d="M340 158q42 -56 92 0Z" fill="#8CE99A"/><path d="M386 130V82M386 84l28 10 -28 12" fill="#FFA8D5"/><path d="M14 60h54M24 78h40M14 96h54" stroke-width="3"/>'
      + T(42, 48, 'vent') + T(42, 218, 'ancre') + T(300, 219, 'récifs') + T(386, 68, 'île'),
  },
  frise: {
    box: '0 0 400 96', alt: 'Une frise d\'événements orange, avec un point chaud rose.',
    d: '<path d="M4 84h384M376 74l14 10-14 10"/>' + [8, 76, 144, 236, 304].map((x, i) => N(x, 28, 'o', i % 2 ? 2 : -2, 56, 40)).join('') + '<path d="M216 2l20 20-20 20-20-20Z" fill="#FFA8D5" stroke-width="3"/>' + T(216, 28, '!'),
  },
  carte: {
    box: '0 0 400 110', alt: 'Une story map : le parcours en haut, les besoins dessous, une ligne pour la première version.',
    d: [8, 88, 168, 248, 328].map(x => N(x, 4, 'b', 0, 60, 28)).join('') + [8, 88, 168, 248, 328].map(x => N(x, 40, 'j', 0, 60, 24)).join('') + '<path d="M2 73h396" stroke-dasharray="10 7"/>' + [8, 168, 248].map(x => N(x, 82, 'w', 0, 60, 24)).join(''),
  },
  temps: {
    box: '0 0 470 150', alt: 'Une machine à remonter le temps clignote entre une pyramide et un dinosaure.',
    d: '<path d="M4 142H466"/><path d="M8 142l52 -76 52 76ZM60 66l14 76" fill="#FFE066"/>'
      + '<path d="M150 142V40q0 -22 36 -22t36 22v102Z" fill="#74C0FC"/><path d="M164 142V62h44v80" fill="#fff"/><circle cx="186" cy="84" r="14" fill="#D9F24F" stroke-width="3"/><path d="M186 76v8h6" stroke-width="3"/><path d="M186 18V6"/><circle cx="186" cy="5" r="4" fill="#FFA8D5" stroke-width="3"/>'
      + '<path d="M132 36l-10 12h10l-10 14M240 36l10 12h-10l10 14" stroke-width="3"/>'
      + '<path d="M272 122q22 -4 34 -28 12 -24 48 -24 30 0 36 -20V30q0 -20 22 -20h18q12 0 12 12t-12 12h-14v44q0 28 -22 40v24h-18v-18h-30v18h-18v-22q-28 0 -56 -8Z" fill="#8CE99A"/><circle cx="420" cy="20" r="2" fill="#0A0A0A"/><path d="M320 88l8 -8M342 84l8 -8M364 86l8 -8" stroke-width="3"/>',
  },
  carrefour: {
    box: '0 0 470 150', alt: 'Deux personnes hésitent devant un poteau à trois directions, un téléphone sonne en 1789.',
    d: '<path d="M4 142H466"/><path d="M230 142V8"/><path d="M230 16h84l14 13-14 13h-84Z" fill="#74C0FC"/><path d="M230 50h-84l-14 13 14 13h84Z" fill="#FFA8D5"/><path d="M230 84h84l14 13-14 13h-84Z" fill="#FFE066"/>'
      + T(272, 35, 'y aller') + T(186, 69, 'attendre') + T(272, 103, 'avouer')
      + P(40, 142, 'b', { bras: 'd', bouche: 'parle' }) + P(100, 142, 'v', { bouche: 'plat' })
      + '<path d="M382 48h58v94h-58Z" fill="#0A0A0A"/><path d="M389 58h44v66h-44Z" fill="#D9F24F" stroke-width="2"/>' + T(411, 97, '1789') + '<path d="M368 40q-10 -14 -2 -28M454 40q10 -14 2 -28M400 30V16M422 30V16" stroke-width="3"/>',
  },
  // Pictos de cartes
  'p-prepare': { box: '0 0 200 110', alt: '', d: R(56, 6, 88, 98) + '<path d="M70 30l7 7 12 -13M100 32h30M70 56l7 7 12 -13M100 58h30M70 82l7 7 12 -13M100 84h30" stroke-width="4"/>' },
  'p-lance': { box: '0 0 200 110', alt: '', d: P(84, 106, 'h', { bras: 'd', bouche: 'parle' }) + B(112, 4, 76, 'Go !', 6, 'j') },
  'p-contribue': { box: '0 0 200 110', alt: '', d: P(40, 106, 'b', { bras: 'd' }) + P(160, 106, 'r', { bras: 'g' }) + N(80, 14, 'j', -3) + N(82, 58, 'v', 3) },
  'p-recul': { box: '0 0 200 110', alt: '', d: P(60, 106, 'v') + '<path d="M96 60q50 -46 72 6M172 44l-2 24-22 -8" />' + T(130, 96, 'et si…') },
  'p-surprise': { box: '0 0 200 110', alt: '', d: P(100, 106, 'j', { bouche: 'parle', bras: 'd' }) + '<path d="M58 14l10 12M48 40h14M150 14l-6 8" stroke-width="4"/>' + T(160, 60, '?!') },
  'p-tentation': { box: '0 0 200 110', alt: '', d: P(60, 106, 'r', { bouche: 'plat' }) + '<path d="M92 12h96v44H92Z" fill="#fff" stroke-dasharray="7 6"/><circle cx="86" cy="66" r="4" fill="#fff" stroke-width="3"/>' + T(140, 40, 'Moi, je…') },
  'p-garder': { box: '0 0 200 110', alt: '', d: P(50, 106, 'b', { bras: 'd' }) + N(82, 14, 'j', 4, 44, 36) + P(160, 106, 'v', { bras: 'g' }) },
}
const dessin = computed(() => dessins[props.kind])
</script>

<template>
  <svg class="illus" :class="{ 'illus--bas': bas }" :viewBox="dessin.box" :role="dessin.alt ? 'img' : undefined" :aria-label="dessin.alt || undefined" :aria-hidden="dessin.alt ? undefined : true" v-html="dessin.d" />
</template>

<style scoped>
.illus {
  display: block; width: 100%; height: auto; overflow: visible;
  fill: none; stroke: #0A0A0A; stroke-width: 4; stroke-linejoin: round; stroke-linecap: round;
}
.illus :deep(text) { fill: #0A0A0A; stroke: none; font-family: var(--font); font-size: 17px; font-weight: 700; text-anchor: middle; }
.illus--bas { position: absolute; left: 64px; bottom: 66px; width: 1152px; }
</style>
