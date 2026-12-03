import { getMedia } from './media';
import type { Module } from '../templates/editorial/model';

export const kypAmsterdamModules: Module[] = [
  {
    kind: 'media', label: 'K01', height: 896, mobileHeight: 233,
    image: getMedia('kyp-amsterdam-k01'),
    crop: { x: 0.300149, y: 0.115402, width: 0.525156, height: 0.674835 },
  },
  { kind: 'splitText', label: "KYP AMSTERDAM", copy: { size: 'large', body: ["KYP helps construction teams make sense of complex schedules. Its geometric language became the starting point for a clearer digital experience."] } },
  { kind: 'statement', eyebrow: "THE STORY", text: "MAKING PROGRESS VISIBLE." },
  { kind: 'splitText', label: "BUILT AROUND MOVEMENT", copy: { size: 'large', body: ["Bespoke geometric icons were redrawn into a modular navigation language, giving the digital experience a distinctive visual identity."] } },
  {
    kind: 'mediaStack', heights: [756, 1042], mobileHeights: [197, 271],
    slotLabels: ['K02', 'K03'],
    images: [getMedia('kyp-amsterdam-k02'), getMedia('kyp-amsterdam-k03')],
  },
  { kind: 'splitText', label: "HANDCRAFTED DESIGN", copy: { size: 'large', body: ["The original illustrations were created by hand in Adobe Illustrator, with attention to geometry, precision and visual rhythm. Designed in collaboration with the KYP Amsterdam team."] } },
  {
    kind: 'media', label: 'K04', height: 412, mobileHeight: 107,
    image: getMedia('kyp-amsterdam-k04'),
    crop: { x: 0.057100, y: 0.486444, width: 0.524053, height: 0.196486 },
  },
  { kind: 'splitText', label: "CLARITY THROUGH STRUCTURE", copy: { size: 'large', body: ["A bold, minimal and responsive visual framework keeps KYP’s tools at the centre. Colour, grid and typography establish a consistent hierarchy, helping construction teams navigate complex schedules without unnecessary visual noise. Rather than adding decoration, each element contributes to a clearer understanding of the information. The visual identity and interface share a common geometric language, bringing consistency to the experience."] } },
  { kind: 'media', label: 'K05', height: 669, mobileHeight: 174, image: getMedia('kyp-amsterdam-k05') },
  { kind: 'splitText', label: "PURPOSEFUL MOVEMENT", copy: { size: 'large', body: ["Motion extends the geometric visual language into the digital experience, expressing progress, connection and completion."] } },
  { kind: 'media', label: 'K06', height: 669, mobileHeight: 174, controls: true, image: getMedia('kyp-amsterdam-k06') },
  { kind: 'splitText', label: "ANALOGUE TO AI", copy: { size: 'large', body: ["Revisiting the work in 2025 revealed how AI could accelerate exploration. The hand-drawn original remains a reminder that tools change, but judgement and craft are essential."] } },
];
