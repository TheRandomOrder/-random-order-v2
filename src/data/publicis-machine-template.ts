import type { Module } from '../templates/editorial/model';

const machine = '/assets/projects/publicis-machine/';
const originals = '/media/publicis-machine/';
const concept = {
  src: machine + 'concept-film.mp4', poster: machine + 'concept-poster.jpg',
  alt: 'Black gin bottle concept with colourful botanical lettering', width: 800, height: 592,
};

export const publicisMachineModules: Module[] = [
  {
    kind: 'splitText', label: 'The Brief',
    copy: { size: 'large', body: ['A gin label for Publicis Machine, exploring how typography, liquid and glass could become one visual idea.'] },
  },
  { kind: 'publicisMachineArtwork', slot: 'M01' },
  {
    kind: 'media', label: 'M02', height: 994, mobileHeight: 258.854,
    image: concept, crop: { x: 0.017035, y: 0.035127, width: 0.982856, height: 0.949813 },
  },
  {
    kind: 'media', label: 'M03', height: 280, mobileHeight: 72.917,
    image: { ...concept, alt: 'Detail of the lettering on the black gin bottle' },
    crop: { x: 0.017035, y: 0.508122, width: 0.982856, height: 0.267553 },
  },
  {
    kind: 'splitText', label: 'The Black Gin',
    copy: { size: 'large', body: ['What if gin could be black? Colourful lettering would express the botanical notes within the liquid. Inspired by the Magic 8 Ball, this unproduced concept explored opacity, movement and perception.'] },
  },
  {
    kind: 'splitText', label: 'Designed Backwards. Read Forwards.',
    copy: { size: 'large', body: ['Printing, cutting and wrapping labels around a bottle revealed a different way to read the name. Reversed black lettering became readable through the transparent glass. This direction was produced.'] },
  },
  { kind: 'publicisMachineArtwork', slot: 'M04' },
  {
    kind: 'media', label: 'M05', height: 1080, mobileHeight: 281,
    image: {
      src: machine + 'construction-film.mp4', poster: machine + 'construction-poster.jpg',
      alt: 'Clear gin bottle rotating to reveal the reversed black lettering', width: 800, height: 643,
    },
    crop: { x: 0.016129, y: 0.000237, width: 0.983871, height: 0.999526 },
  },
  {
    kind: 'quote', text: 'The bottle became part of the design, not simply its container.', position: 'start', align: 'start',
  },
  {
    kind: 'splitText', label: 'Beyond the Bottle',
    copy: { size: 'large', body: ['Pink tennis courts, blurred movement and cocktails introduce a lifestyle language for advertising and a proposed presentation box.'] },
  },
  {
    kind: 'media', label: 'M06', height: 1440, mobileHeight: 375,
    image: { src: originals + 'tennis-lifestyle.png', alt: 'Cocktails and tennis racquets on a pink court', width: 1904, height: 2544 },
    crop: { x: 0.000066, y: 0.191495, width: 0.999869, height: 0.808463 },
  },
  { kind: 'publicisMachineArtwork', slot: 'M07' },
  {
    kind: 'media', label: 'M08', height: 896, mobileHeight: 233,
    image: { src: originals + 'clear-gin-context.png', alt: 'Clear Machine Gin bottle on a pink tennis court', width: 1328, height: 912 },
  },
  {
    kind: 'media', label: 'M09', height: 1080, mobileHeight: 281,
    image: { src: originals + 'tennis-motion.png', alt: 'Tennis player photographed in motion', width: 2944, height: 1648 },
  },
  {
    kind: 'splitText', label: 'The Next Expression',
    copy: { size: 'large', body: ['The original bottle was produced. The imagery reconstructs the design and explores its wider visual world. The photographic presentation box remains a proposed extension.'] },
  },
];
