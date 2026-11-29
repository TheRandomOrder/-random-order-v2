export interface EditorialImage { src: string; alt: string; width: number; height: number }
export type MediaHeight = 160 | 254 | 412 | 514 | 668 | 688 | 1080 | 1204;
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
  | ({ kind: 'heading' } & Heading)
  | ({ kind: 'text' } & Copy)
  | { kind: 'textGrid'; eyebrow?: string; columns: 1 | 2 | 3 | 4; items: Copy[] }
  | { kind: 'splitText'; label: string; copy: Copy }
  | { kind: 'media'; height: MediaHeight; bleed?: boolean; image?: EditorialImage }
  | { kind: 'mediaGrid'; height: MediaHeight; weights: number[]; inset?: boolean; images?: EditorialImage[] }
  | { kind: 'mediaStack'; heights: MediaHeight[]; compact?: boolean; images?: EditorialImage[] }
  | { kind: 'statement'; eyebrow?: string; text: string }
  | { kind: 'quote'; text: string; attribution?: string }
  | { kind: 'navigation'; heading: string; cards: RelatedCard[]; back: Link };
