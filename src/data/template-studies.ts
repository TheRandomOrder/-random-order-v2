import { getMedia } from './media';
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
      {
        src: '/media/superbalist-v2/superbalist_2.png',
        alt: 'Construction of the letter S',
        width: 1344,
        height: 412,
      },
      {
        src: '/media/superbalist-v2/superbalist_1.mp4',
        alt: 'Superbalist visual identity exploration',
        width: 1344,
        height: 412,
      },
    ],
    back: { label: 'Back to Work', href: '/work/' },
    related: [
      { title: 'BAGMEE', tags: 'Identity / Packaging', href: '/work/bagme/' },
      { title: 'Field Notes', tags: 'Editorial design' },
      { title: 'Interval', tags: 'Identity / Motion' },
    ],
  }),
  hallys: [
    // 01 Opening / A01
    {
      kind: 'media', label: 'A01',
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
    // 02 Media Pair / A02–A03
    {
      kind: 'mediaGrid',
      slotLabels: ['A02', 'A03'],
      height: 412,
      weights: [1, 1],
      images: [
        { src: '/media/hallys-v2/menu-01.png', alt: 'Hally’s menu photography', width: 653, height: 412 },
        { src: '/media/hallys-v2/menu-02.png', alt: 'Hally’s menu application', width: 653, height: 412 }
      ]
    },
    // 03 Editorial Heading
    {
      kind: 'statement',
      eyebrow: 'The Brand Story',
      text: 'A TANGLE OF MOMENTS.'
    },
    // 04 Approach
    {
      kind: 'splitText',
      label: 'The Approach',
      copy: {
        size: 'large',
        body: ["The idea we landed on was a tangle of moments — every café is a quiet stage where lives briefly cross: friends meet, strangers exchange a glance, a neighbour pauses for a break, then moves on. We built a visual system around that convergence: a single wandering line, drawn loose and looping like light painting, threading through the illustrations, packaging, menus, and site. Lora, a modern serif with roots in calligraphy, gave the looseness of the hand-drawn line something to push against — refinement meeting casualness."]
      }
    },
    // A04–A06 / Visual rationale
    {
      kind: 'mediaGrid',
      slotLabels: ['A04', 'A05', 'A06'],
      height: 412,
      weights: [1, 1, 1],
      images: [
        { src: '/media/hallys-v2/gallery-01.png', alt: 'Hally’s visual exploration', width: 416, height: 412 },
        { src: '/media/hallys-v2/gallery-02.png', alt: 'Hally’s brand composition', width: 416, height: 412 },
        { src: '/media/hallys-v2/gallery-03.png', alt: 'Hally’s identity exploration', width: 416, height: 412 }
      ]
    },
    // 05 Quotation
    {
      kind: 'quote',
      text: "“I have worked with Jason for over 10 years now; the latest project was the recent rebrand of my neighbourhood café, Hally's. The visual narrative that he landed on was perfect, unique, tasteful and bold, making us stand out across all of our channels and collateral, and which completely captured the essence of Hally's. Jason's concept extended perfectly to the website, menu and beyond. He is a brilliant illustrator too.”"
    },
    // 06 Applications / A10–A11
    {
      kind: 'mediaGrid', height: 412, weights: [1, 1],
      slotLabels: ['A10 / Application image 04', 'A11 / Application image 05']
    },
    // 07 Illustrations
    {
      kind: 'splitText',
      label: 'Illustrations',
      copy: {
        size: 'large',
        body: ['A hand-drawn set built alongside the wandering line — cocktails, glassware, and small in-jokes that show up across the menu, packaging, and site.']
      }
    },
    // A12 / Illustration grid
    {
      kind: 'illustrationGrid',
      images: [
        {
                "src": "/assets/legacy/hallys/11-optimized.webp",
                "alt": "Hand-drawn illustration of Hally's caf\u00e9 storefront",
                "width": 2000,
                "height": 1257
        },
        {
                "src": "/assets/legacy/hallys/12-optimized.webp",
                "alt": "Hand-drawn illustration of a single glass",
                "width": 896,
                "height": 2246
        },
        {
                "src": "/assets/legacy/hallys/13-optimized.webp",
                "alt": "Hand-drawn illustration of a diver",
                "width": 892,
                "height": 2378
        },
        {
                "src": "/assets/legacy/hallys/14-optimized.webp",
                "alt": "Hand-drawn illustration of an avocado",
                "width": 1046,
                "height": 1202
        },
        {
                "src": "/assets/legacy/hallys/15-optimized.webp",
                "alt": "Hand-drawn illustration of a birdcage",
                "width": 1151,
                "height": 1202
        },
        {
                "src": "/assets/legacy/hallys/16-optimized.webp",
                "alt": "Hand-drawn illustration of a slice of cake",
                "width": 1738,
                "height": 2044
        },
        {
                "src": "/assets/legacy/hallys/17-optimized.webp",
                "alt": "Hand-drawn illustration of a champagne glass tower",
                "width": 1046,
                "height": 1202
        },
        {
                "src": "/assets/legacy/hallys/18-optimized.webp",
                "alt": "Hand-drawn illustration of a croissant",
                "width": 1390,
                "height": 802
        },
        {
                "src": "/assets/legacy/hallys/19-optimized.webp",
                "alt": "Hand-drawn illustration of a dove in flight",
                "width": 1046,
                "height": 925
        },
        {
                "src": "/assets/legacy/hallys/20-optimized.webp",
                "alt": "Hand-drawn illustration of a pigeon",
                "width": 1046,
                "height": 884
        },
        {
                "src": "/assets/legacy/hallys/21-optimized.webp",
                "alt": "Hand-drawn illustration of a champagne bottle, glass, and lemon",
                "width": 1602,
                "height": 1870
        },
        {
                "src": "/assets/legacy/hallys/22-optimized.webp",
                "alt": "Hand-drawn illustration of a stack of pancakes",
                "width": 1170,
                "height": 925
        },
        {
                "src": "/assets/legacy/hallys/23-optimized.webp",
                "alt": "Hand-drawn illustration of a flat white coffee",
                "width": 1046,
                "height": 1202
        },
        {
                "src": "/assets/legacy/hallys/24-optimized.webp",
                "alt": "Hand-drawn illustration of a radio",
                "width": 1046,
                "height": 1202
        },
        {
                "src": "/assets/legacy/hallys/25-optimized.webp",
                "alt": "Hand-drawn illustration of a kitchen scale with flowers",
                "width": 862,
                "height": 923
        },
        {
                "src": "/assets/legacy/hallys/26-optimized.webp",
                "alt": "Hand-drawn illustration of a record turntable",
                "width": 1643,
                "height": 1408
        },
        {
                "src": "/assets/legacy/hallys/27-optimized.webp",
                "alt": "Hand-drawn illustration of a watermelon slice",
                "width": 1046,
                "height": 1202
        }
]
    },
    // 08 Colours
    {
      kind: 'splitText',
      label: 'Colours',
      copy: {
        size: 'large',
        body: ['A palette built to feel as vibrant and easygoing as the café itself — from the soft warmth of Flat White to the grounding calm of Charcoal.']
      }
    },
    // A13 / Colour animation
    {
      kind: 'colourPalette',
      colours: [
        { hex: '#FFEFE5', name: 'Flat White', pantone: '7506 C' },
        { hex: '#FFCB47', name: 'Sunshine', pantone: '1235 C' },
        { hex: '#87C4A5', name: 'Mint Julep', pantone: '2423 C' },
        { hex: '#383838', name: 'Charcoal', pantone: '447 C' }
      ]
    },
    // 09 Typography / A14
    {
      kind: 'typeSpecimen',
      font: 'Lora',
      sample: 'The quick brown fox jumps over the lazy dog',
      alphabet: 'AaBbCcDdEeFfGgHhIiJjKkLlMmNnOoPpQqRrSsTtUuVvWwXxYyZz 0123456789',
      quote: '"Lora offers a grounded counterbalance — a modern serif with roots in calligraphy, combining classic elegance with a contemporary rhythm."'
    },
    // 10 Outcome
    {
      kind: 'splitText', label: 'The Outcome',
      copy: { size: 'large', body: ['The new identity now carries Hally’s across every touchpoint — website, menus, tote bags, packaging, seasonal posters — all speaking the same wandering-line language. A decade into the relationship, it’s a brand that finally looks and feels like the café people already loved.'] }
    },
    // A15 / Poster
    {
      kind: 'media', label: 'A15',
      height: 1080,
      image: { src: '/media/hallys-v2/poster.png', alt: 'Hally’s illustrated poster', width: 1344, height: 1080 }
    },
    // A16 / Tote
    {
      kind: 'media', label: 'A16',
      height: 668,
      image: { src: '/media/hallys-v2/tote-02.png', alt: 'Hally’s tote bag application', width: 1344, height: 668 }
    },
    // 11 Client
    { kind: 'splitText', label: 'Client', copy: { size: 'large', body: ['Anna Halliday, Founder, Hally’s'] } },
    // A17 / Closing mark
    { kind: 'media', height: 412, label: 'A17', fit: 'contain', image: getMedia('marks-hallys') },
  ],
};
