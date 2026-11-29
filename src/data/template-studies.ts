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
    {
      kind: 'media',
      height: 688,
      image: { src: '/assets/covers/cover_hallys.jpg', alt: 'Hally’s Tangle artwork', width: 1344, height: 688 }
    },
    {
      kind: 'splitText',
      label: 'The Challenge',
      copy: {
        size: 'large',
        body: ["Hally's has been serving its Parsons Green neighbourhood for over a decade — a cosy, welcoming café that had never quite had branding to match. Anna, the owner, wanted a fresh, elegant identity that still felt like the place regulars already loved: engaging, energetic, unmistakably itself."]
      }
    },
    {
      kind: 'mediaGrid',
      height: 412,
      weights: [1, 1],
      images: [
        { src: '/media/hallys-v2/menu-01.png', alt: 'Hally’s menu photography', width: 653, height: 412 },
        { src: '/media/hallys-v2/menu-02.png', alt: 'Hally’s menu application', width: 653, height: 412 }
      ]
    },
    {
      kind: 'statement',
      eyebrow: 'The Brand Story',
      text: 'A TANGLE OF MOMENTS.'
    },
    {
      kind: 'splitText',
      label: 'The Approach',
      copy: {
        size: 'large',
        body: ["The idea we landed on was a tangle of moments — every café is a quiet stage where lives briefly cross: friends meet, strangers exchange a glance, a neighbour pauses for a break, then moves on. We built a visual system around that convergence: a single wandering line, drawn loose and looping like light painting, threading through the illustrations, packaging, menus, and site. Lora, a modern serif with roots in calligraphy, gave the looseness of the hand-drawn line something to push against — refinement meeting casualness."]
      }
    },
    {
      kind: 'mediaGrid',
      height: 412,
      weights: [1, 1, 1],
      images: [
        { src: '/media/hallys-v2/gallery-01.png', alt: 'Hally’s visual exploration', width: 416, height: 412 },
        { src: '/media/hallys-v2/gallery-02.png', alt: 'Hally’s brand composition', width: 416, height: 412 },
        { src: '/media/hallys-v2/gallery-03.png', alt: 'Hally’s identity exploration', width: 416, height: 412 }
      ]
    },
    {
      kind: 'quote',
      text: "“I have worked with Jason for over 10 years now; the latest project was the recent rebrand of my neighbourhood café, Hally's. The visual narrative that he landed on was perfect, unique, tasteful and bold, making us stand out across all of our channels and collateral, and which completely captured the essence of Hally's. Jason's concept extended perfectly to the website, menu and beyond. He is a brilliant illustrator too.”"
    },
    {
      kind: 'media',
      height: 1204,
      image: { src: '/media/hallys-v2/tote-01.png', alt: 'Hally’s illustrated tote bag', width: 1344, height: 1204 }
    },
    {
      kind: 'text',
      eyebrow: 'The Identity in Use'
    },
    {
      kind: 'splitText',
      label: 'Across the Everyday',
      copy: {
        size: 'large',
        body: ["From menus and posters to tote bags and the website, the illustrations carry the café’s personality into everyday use. The work gives Hally’s a recognisable language that can change with the occasion."]
      }
    },
    {
      kind: 'media',
      height: 1080,
      image: { src: '/media/hallys-v2/poster.png', alt: 'Hally’s illustrated poster', width: 1344, height: 1080 }
    },
    {
      kind: 'media',
      height: 668,
      image: { src: '/media/hallys-v2/tote-02.png', alt: 'Hally’s tote bag application', width: 1344, height: 668 }
    },
  ],
};
