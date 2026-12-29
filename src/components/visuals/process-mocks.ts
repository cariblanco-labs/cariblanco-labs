/**
 * What each step of "How we work" leaves on the screen, on a 320 x 220
 * canvas: notes, a proposal, a page being built and a month looked after.
 * Illustrations, not client work: bars stand in for text.
 *
 * The drawings are one static file, `/decor/process-mocks.svg`, to keep them
 * out of the home page's HTML. The page shows each with `<use>`, so they take
 * its colour tokens, and writes the words on top in its own fonts.
 */
const ink = (color: string) => `var(--color-${color})`;
/** Rounded strokes: text bars at the default width, fine lines at 2. */
const bars = (color: string, d: string, width = 6) => `<path d="${d}" stroke="${ink(color)}" stroke-width="${width}"/>`;
const box = (color: string, x: number, y: number, w: number, h: number, r = 4) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${ink(color)}"/>`;
const disc = (color: string, x: number, y: number, r: number) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${ink(color)}"/>`;
/** A tick, centred on (x, y). */
const tick = (x: number, y: number) => `M${x - 3.5} ${y}l2.5 2.8 4.5-5.6`;

const drawings = [
  // Notes: a list, two points settled and one underlined to ask about.
  box('hood', 0, 0, 88, 220, 0) + box('lichen-200', 12, 44, 64, 24) + bars('fern-400', 'M22 56h36') + bars('mist-100', 'M22 84h42M22 108h30M22 132h38') +
    disc('lichen-300', 119, 92, 8) + disc('lichen-300', 119, 124, 8) + bars('moss-800', tick(119, 92) + tick(119, 124), 2) +
    `<circle cx="119" cy="156" r="7" stroke="${ink('fern-400')}" stroke-width="2"/>` +
    bars('mist-100', 'M140 92h132M140 124h96M140 156h112') + bars('poro-400', 'M140 170c18-5 32 4 50 0s34-3 60-1', 2.5),

  // The proposal: a page with its scope, line by line, and a signature.
  box('mist-50', 0, 0, 320, 220, 0) + '<rect x="64" y="22" width="192" height="210" rx="5" fill="#fff"/>' +
    bars('mist-100', 'M88 80h96') +
    box('lichen-200', 86, 98, 16, 16) + box('blush-200', 86, 124, 16, 16) + box('lichen-300', 86, 150, 16, 16) +
    bars('mist-100', 'M116 106h76M116 132h96M116 158h64') +
    bars('fern-400', 'M150 202h82', 1.5) + bars('moss-800', 'M158 196c6-20 14-20 11-4s10-14 14-10 0 12 8 6 10-8 14-4 10 2 16-2', 2.5),

  // A page being built: the picture is still selected, the last card is yet to come.
  box('hood', 0, 0, 320, 28, 0) + bars('fern-400', 'M14 14h0M26 14h0M38 14h0', 7) +
    `<rect x="98" y="6" width="124" height="16" rx="8" fill="#fff"/>` +
    bars('moss-800', 'M23 66h92M23 82h66', 9) + bars('mist-100', 'M22 101h84') + box('moss-800', 19, 116, 54, 18) +
    box('lichen-200', 158, 48, 140, 88) + disc('poro-400', 264, 74, 11) +
    `<path d="M158 118c30-40 52-34 74-10 18-20 40-18 66 6v18a4 4 0 0 1-4 4H162a4 4 0 0 1-4-4Z" fill="${ink('moss-600')}"/>` +
    `<path d="M154 44H302V140H154Z" stroke="${ink('poro-600')}" stroke-width="1.5"/><path d="M151 41h6v6h-6zM299 41h6v6h-6zM151 137h6v6h-6zM299 137h6v6h-6z" fill="#fff" stroke="${ink('poro-600')}" stroke-width="1.5"/>` +
    box('mist-50', 19, 158, 86, 44) + box('mist-50', 117, 158, 86, 44) +
    `<rect x="216" y="159" width="84" height="42" rx="4" stroke="${ink('fern-400')}" stroke-width="1.5" stroke-dasharray="4 5"/>` + bars('fern-400', 'M258 174v12M252 180h12', 2),

  // The month: the days gone by, today, and what has been looked after.
  `<path d="M27 78h138M27 104h138M27 130h138M27 156h138M27 182h92" stroke="${ink('mist-100')}" stroke-width="10" stroke-dasharray="0 23"/>` +
    disc('lichen-300', 119, 130, 11) + bars('moss-800', tick(119, 130), 2) +
    box('mist-50', 194, 0, 126, 220, 0) + [52, 104, 156].map((y) => `<rect x="206" y="${y - 20}" width="102" height="40" rx="5" fill="#fff"/>` + disc('lichen-300', 224, y, 8)).join('') +
    bars('moss-800', [52, 104, 156].map((y) => tick(224, y)).join(''), 2) + bars('mist-100', 'M243 52h48M243 104h34M243 156h42'),
];

const processMocksUrl = '/decor/process-mocks.svg';

export const processMocksDocument =
  `<svg xmlns="http://www.w3.org/2000/svg">${drawings.map((drawing, index) => `<g id="m${index}">${drawing}</g>`).join('')}</svg>`;

/** Where the words go on each drawing. */
const titles = [
  `x="112" y="62" font-size="26" fill="${ink('ink')}"`,
  `x="86" y="62" font-size="25" fill="${ink('ink')}"`,
  `x="160" y="18.4" font-size="12.5" text-anchor="middle" class="how-ui" fill="${ink('muted-500')}"`,
  `x="22" y="48" font-size="25" fill="${ink('ink')}"`,
];

/** The inside of the window for one step: its drawing, and its words. */
export const processMock = (index: number, text: string) =>
  `<use href="${processMocksUrl}#m${index}"/><text ${titles[index]}>${text}</text>`;
