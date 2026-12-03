export interface EditorialImage { src: string; alt: string; width: number; height: number; poster?: string }
export type MediaHeight = 160 | 254 | 412 | 514 | 668 | 688 | 600 | 1080 | 1073 | 1204 | 669 | 756 | 896 | 1042 | 396 | 1389 | 994 | 280 | 1440;
export interface MediaCrop { x: number; y: number; width: number; height: number }
export type Link = { label: string; href: string };
export interface Copy {
  eyebrow?: string;
  heading?: string;
  body?: string[];
  cta?: Link;
  size?: 'standard' | 'editorial' | 'large';
}

export interface Heading {
  heading: string;
  eyebrow?: string;
  divider?: boolean;
  role?: 'display' | 'editorial' | 'card';
  narrow?: boolean;
}
export interface RelatedCard { title: string; tags: string; href?: string }

export type Module =
  | { kind: 'publicisMachineArtwork'; slot: 'M01' | 'M04' | 'M07' }
  | { kind: 'illustrationGrid'; images: EditorialImage[] }
  | { kind: 'typeSpecimen'; font: string; sample: string; alphabet: string; quote: string }
  | { kind: 'colourPalette'; colours: { hex: string; name: string; pantone: string }[] }
  | ({ kind: 'heading' } & Heading)
  | ({ kind: 'text' } & Copy)
  | { kind: 'textGrid'; eyebrow?: string; columns: 1 | 2 | 3 | 4; items: Copy[] }
  | { kind: 'splitText'; label: string; copy: Copy }
  | { kind: 'media'; height: MediaHeight; bleed?: boolean; label?: string; mobileHeight?: number; fit?: 'cover' | 'contain'; crop?: MediaCrop; controls?: boolean; autoplay?: boolean; image?: EditorialImage }
  | { kind: 'mediaGrid'; height: MediaHeight; weights: number[]; inset?: boolean; slotLabels?: string[]; mobileHeight?: number; images?: EditorialImage[] }
  | { kind: 'mediaStack'; heights: MediaHeight[]; mobileHeights?: number[]; slotLabels?: string[]; compact?: boolean; images?: EditorialImage[] }
  | { kind: 'statement'; eyebrow?: string; text: string }
  | { kind: 'quote'; text: string; attribution?: string; width?: number; position?: 'start' | 'center' | 'end'; align?: 'start' | 'center' | 'end' }
  | { kind: 'navigation'; heading: string; cards: RelatedCard[]; back: Link };
