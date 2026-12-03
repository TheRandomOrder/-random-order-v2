import { getMedia } from './media';
import { getProject } from './projects';

export interface ProjectCover {
  image?: string;
  alt: string;
  width?: number;
  height?: number;
  position?: string;
  fit?: 'cover' | 'contain';
  viewBox?: string;
  filter?: string;
  grayscale?: boolean;
  motion?: { src: string; treatment?: 'construction' };
  hoverImage?: string;
  overlay?: string;
}

// Content Lab masters. Artwork without a usable master retains its existing assignment.
const covers: Partial<Record<string, ProjectCover>> = {
  hallys: {
    image: '/assets/hallys-poster.webp', alt: 'Hally’s café frontage', width: 656, height: 394,
    grayscale: true, motion: { src: '/assets/hallys.mp4' }, overlay: '/media/covers/hallys-mark.png',
  },
  superbalist: {
    image: '/media/covers/superbalist.png', alt: 'Two phones showing the Superbalist storefront and a beauty product on a warm orange backdrop', width: 1024, height: 574,
  },
  'publicis-machine': {
    image: '/assets/projects/publicis-machine/construction-poster.jpg', alt: 'Machine Gin typographic bottle study',
    motion: { src: '/assets/projects/publicis-machine/construction-film.mp4', treatment: 'construction' },
  },
  sussex: {
    image: '/assets/work-v2/sussex.jpg', alt: 'Sussex restaurant frontage', width: 1800, height: 993,
  },
  'kyp-amsterdam': {
    image: '/media/kyp-amsterdam/kyp-amsterdam-k01-hero.png', alt: 'Blue KYP Amsterdam geometric illustration', width: 2500, height: 1297,
    viewBox: 'inset(0% 20.87% 0% 24.58%)', position: 'center 28%',
  },
  adidas: {
    image: '/media/adidas/apparel.png', alt: 'I Art Joburg graphic T-shirt', width: 1024, height: 1536, position: 'center 48%',
  },
  earnt: {
    image: '/assets/parity/1088-1758-40c41.png', alt: 'This Is EARNT group portrait', width: 1800, height: 976,
  },
  bagme: {
    image: '/media/covers/bagmee.png', alt: 'BAGMEE wordmark', width: 2688, height: 1498,
    // Master crop stays centred as narrower cards trim more of the original.
    viewBox: 'inset(0 8.203125%)', filter: 'brightness(.945)',
  },
  'hotel-atelier': {
    image: '/assets/parity/1351-2159-9ca59.png', alt: 'Black-and-white lenticular portrait', width: 1396, height: 2135,
  },
  'golds-gym': {
    image: '/assets/work-v2/golds-gym.png', alt: 'Gold’s Gym fitness campaign', width: 656, height: 394,
  },
  cozy: {
    image: '/assets/work-v2/hotel-atelier.png', alt: 'Cozy Heaven campaign portrait in red', width: 1024, height: 574,
  },
  'sneaker-lab': {
    image: '/assets/parity/1262-12026-891b0.png', alt: 'Sneaker LAB × BSTN basketball court campaign', width: 1344, height: 896,
  },
  ssuperlative: {
    image: '/assets/projects/ssuperlative/rope.png', alt: 'Runner against a bank of clouds', width: 1344, height: 896,
  },
  muso: {
    image: '/media/covers/muso.png', alt: 'MUSO London black-and-white typographic pattern', width: 2078, height: 3032,
  },
  scottusa: { alt: 'Scott USA illustration', motion: { src: '/assets/covers/cover_scott.mp4' } },
  tfb: { image: '/media/covers/v1/tfb.jpg', alt: 'The Fat Badger identity', width: 1800, height: 1199 },
  wright: { image: '/media/covers/v1/wright.png', alt: 'Wright Architects signage', width: 1376, height: 768 },
  ham: { image: '/media/covers/v1/ham.jpg', alt: 'Hām restaurant identity', width: 1800, height: 1200 },
  gadventures: { image: '/media/covers/v1/gadventures.jpg', alt: 'G Adventures illustration system', width: 1197, height: 672 },
  brandmarks: { image: '/media/covers/v1/brandmarks.jpg', alt: 'Brandmarks collection', width: 1800, height: 1019 },
  'random-projects': { image: '/media/covers/v1/random-projects.jpg', alt: 'Random Projects collection', width: 1200, height: 800 },
  metalab: { image: '/assets/work-a/time-illustration.jpg', alt: 'Illustrated islands and water' },
  'hallys-tangle': { image: '/media/template-studies/hallys-card.webp', alt: 'Hally’s Tangle artwork', width: 772, height: 412 },
  radar: {
    image: '/assets/work-v2/radar.png', alt: 'Radar black-and-white letterform', width: 600, height: 840, position: 'center 78%',
  },
  lenticular: {
    image: '/assets/parity/1351-2159-9ca59.png', alt: 'Black-and-white lenticular portrait', width: 1396, height: 2135,
  },
};

export function getCover(id: string): ProjectCover | undefined {
  if (covers[id]) return covers[id];
  const project = getProject(id);
  const mediaId = project?.heroMediaId ?? project?.blocks.find(block => block.type === 'media')?.mediaId;
  if (!mediaId) return undefined;
  const media = getMedia(mediaId);
  return {
    image: media.type === 'video' ? media.poster : media.src,
    alt: media.alt, width: media.width, height: media.height,
  };
}
