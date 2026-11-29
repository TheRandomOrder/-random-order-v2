import { superbalistComposition } from '../templates/editorial/superbalist';
// Artwork rendered from the V2.2 Figma Templates frames. No legacy media fallback.
import type { EditorialImage, Module } from '../templates/editorial/model';

function image(name: string, alt: string, width: number, height: number): EditorialImage {
  return { src: '/media/template-studies/' + name + '.webp', alt, width, height };
}

const covers: Partial<Record<string, EditorialImage>> = {
  superbalist: image('superbalist-card', 'Two Superbalist shopping screens on an orange background', 772, 412),
  hallys: image('hallys-card', 'The Hally’s café frontage in monochrome with illustrated linework', 772, 412),
  bagme: image('bagmee-card', 'Two circular BAGMEE packaging tags', 772, 412),
};
export const studyCover = (id: string) => covers[id];

export const studies: Partial<Record<string, Module[]>> = {
  superbalist: superbalistComposition({
    opening: image('superbalist-opening', 'Fashion and beauty screens on an orange field', 1344, 482),
    openingPanels: [
      image('superbalist-panel-1', 'Purple shopping interface on a pink field', 416, 413),
      image('superbalist-panel-2', 'White interface symbols on black', 416, 413),
      image('superbalist-panel-3', 'Fashion and beauty interfaces side by side', 416, 413),
    ],
    pairedFields: [
      image('superbalist-interface', 'Four reference sheets exploring the construction of the letter S', 1344, 483),
      image('superbalist-system', 'Grid comparing variations of the Superbalist S mark', 1344, 567),
    ],
    back: { label: 'Back to Work', href: '/work/' },
    related: [
      { title: 'BAGMEE', tags: 'Identity / Packaging', href: '/work/bagme/' },
      { title: 'Field Notes', tags: 'Editorial design' },
      { title: 'Interval', tags: 'Identity / Motion' },
    ],
  }),
  hallys: [
    { kind: 'media', height: 688, image: image('hallys-opening', 'Illustrated linework across the café frontage', 1344, 684) },
    { kind: 'heading', eyebrow: 'Identity', heading: 'Hally’s London', role: 'display' },
    { kind: 'mediaGrid', height: 412, weights: [1, 1], images: [
      image('hallys-table', 'A dish on the café’s printed stationery', 653, 412),
      image('hallys-menu', 'Illustrated Hally’s menus', 653, 412),
    ] },
    { kind: 'heading', eyebrow: 'Illustration', heading: 'Applications', divider: true },
    { kind: 'media', height: 1080, image: image('hallys-poster', 'Hally’s illustrated poster in a street display', 1344, 1080) },
    { kind: 'media', height: 688, image: image('hallys-tote', 'Illustrated Hally’s canvas tote bag', 1344, 668) },
  ],
};
