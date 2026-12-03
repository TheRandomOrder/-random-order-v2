import type { Module } from '../templates/editorial/model';

const assets = '/media/muso/';

export const musoModules: Module[] = [
  { kind: 'media', label: 'M01', height: 668, image: {
    src: assets + 'identity.png', alt: 'White MUSO wordmark over a dark aerial photograph of London', width: 2688, height: 1336,
  } },
  { kind: 'splitText', label: 'The Brief', copy: { size: 'large', body: [
    'MUSO is a London-based data company working across content protection, audience measurement and advertising. The visual language proposal explored how one core pattern could connect its products.',
  ] } },
  { kind: 'media', label: 'M07', height: 668, autoplay: false,
    crop: { x: 121 / 1617, y: 114.394 / 910, width: 1344 / 1617, height: 668 / 910 },
    image: { src: assets + 'muso-flash.mp4', alt: 'MUSO Flash 1, an animated identity film with flashes', width: 3062, height: 1722 },
  },
  { kind: 'mediaStack', heights: [412, 412], slotLabels: ['M04a', 'M04b'], images: [
    { src: assets + 'jolly-roger-upper.png', alt: 'Upper crop of the Jolly Roger pattern', width: 2688, height: 824 },
    { src: assets + 'jolly-roger-lower.png', alt: 'Lower crop of the Jolly Roger pattern and MUSO web address', width: 2688, height: 824 },
  ] },
  { kind: 'media', label: 'M02', height: 668, image: {
    src: assets + 'wordmark.png', alt: 'Oversized white MUSO wordmark cropped against black', width: 2688, height: 1336,
  } },
  { kind: 'splitText', label: 'Order and Disorder', copy: { size: 'large', body: [
    'The circle becomes a data point. Moving from an ordered pattern towards disorder opens up a language of networks, space and information.',
  ] } },
  { kind: 'media', label: 'M03', height: 668, image: {
    src: assets + 'pattern-study.png', alt: 'White data points scattered across a black field', width: 2688, height: 1336,
  } },
  { kind: 'splitText', label: 'Discover. Protect. Connect.', copy: { size: 'large', body: [
    'Three distinct expressions, connected by a single visual premise. The proposal explored an event horizon, a protective bubble and a neural network.',
  ] } },
  { kind: 'quote', text: '“Look at me. I am the captain now.”', attribution: 'Captain Phillips (2013)', align: 'start' },
  { kind: 'splitText', label: 'Who’s the Jolly Roger Now?', copy: { size: 'large', body: [
    'In May 2023, MUSO needed a full-page advertisement for Sounded Magazine, with just 24 hours to get it into print. The challenge was to develop the concept, write the headline and resolve the artwork within a single day. Inspired by a line from Captain Phillips, the campaign asked: Who’s the Jolly Roger now?',
  ] } },
  { kind: 'quote', text: 'Twenty-four hours. One page. Something worth saying.', align: 'start' },
  { kind: 'media', label: 'M05', height: 668, image: {
    src: assets + 'jolly-roger-typography.png', alt: 'Black Jolly Roger campaign typography across three green strips', width: 2688, height: 1336,
  } },
  { kind: 'media', label: 'M06', height: 1080, mobileHeight: 457,
    crop: { x: -292.96 / 758.077, y: 0, width: 1344 / 758.077, height: 1 },
    image: { src: assets + 'london-street.mp4', alt: 'Campaign visualisation of a green Jolly Roger poster on a London street at dusk', width: 528, height: 752 },
  },
  { kind: 'splitText', label: 'Lost for Words', copy: { size: 'large', body: [
    'The advertisement went to print. Working against a fixed deadline made the relationship between copy, concept and design particularly immediate.',
  ] } },
];
