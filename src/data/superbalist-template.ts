import type { Module } from '../templates/editorial/model';

function studyImage(name: string, alt: string, width: number, height: number) {
  return { src: `/media/template-studies/superbalist-${name}.webp`, alt, width, height };
}

// Figma Template A controls 3700:379 and 3700:653 share the same slot order.
export const superbalistModules: Module[] = [
  // Opening
  { kind: 'media', height: 688, label: 'S01', mobileHeight: 180, image: studyImage('opening', 'Fashion and beauty screens on an orange field', 1344, 482) },
  {
    kind: 'splitText', label: "THE CHALLENGE",
    copy: { size: 'large', body: ["Superbalist was never a static product. Across six years the business grew, merged and reorganised while the customer experience kept moving across web, iOS and Android. The challenge was to establish principles capable of surviving change."] },
  },
  // Product Evolution
  {
    kind: 'mediaGrid', height: 412, weights: [532, 764], mobileHeight: 223,
    slotLabels: ['S02', 'S03'],
  },
  // Editorial Heading
  { kind: 'statement', eyebrow: "THE STORY", text: "THE STORE KEPT CHANGING. THE SYSTEM HAD TO HOLD." },
  // Approach
  {
    kind: 'splitText', label: "THE APPROACH",
    copy: { size: 'large', body: ["Clarity became the principle underneath the work. Gestalt principles — hierarchy, proximity, similarity, rhythm and spatial relationships — created structure without continually adding interface. The ambition was a deliberately recessed product experience, allowing fashion and photography to take centre stage."] },
  },
  {
    kind: 'mediaGrid', height: 412, weights: [416, 416, 416], mobileHeight: 347,
    slotLabels: ['S04', 'S05', 'S06'],
  },
  { kind: 'media', height: 412, label: 'S07', mobileHeight: 180 },
  // Visual Language
  {
    kind: 'splitText', label: "THE VISUAL LANGUAGE",
    copy: { size: 'large', body: ["Product imagery occupies most of the screen in fashion commerce. The challenge was to build a recognisable identity within the interface space that remains, beginning with the S."] },
  },
  { kind: 'media', height: 1080, label: 'S08', mobileHeight: 219, bleed: true, fit: 'contain' },
  // Identity
  {
    kind: 'splitText', label: "ONE LETTER. MANY PERSONALITIES.",
    copy: { size: 'large', body: ["Rather than redesigning the existing mark, the Superbalist S became a starting point for exploring its expressive possibilities. Different interpretations retained a shared identity while allowing room for individuality."] },
  },
  { kind: 'media', height: 1080, label: 'S09', mobileHeight: 281 },
  // Identity Studies
  {
    kind: 'mediaGrid', height: 412, weights: [648, 648], mobileHeight: 223,
    slotLabels: ['S10', 'S11'],
  },
  // Iconography
  {
    kind: 'splitText', label: "THE IMPORTANCE OF SMALL THINGS",
    copy: { size: 'large', body: ["Navigation icons occupy valuable interface space. Each needs to be immediately understood, yet distinctive enough to belong to Superbalist."] },
  },
  { kind: 'media', height: 668, label: 'S12', mobileHeight: 180, fit: 'contain' },
  // Icon System
  {
    kind: 'splitText', label: "CONSTRUCTING THE ICON SYSTEM",
    copy: { size: 'large', body: ["Taking the S as a visual anchor, a bespoke icon set was constructed manually in Illustrator using shared geometric proportions. Experiments with strokes, curves and proportions connected the icons to typography and the existing S."] },
  },
  {
    kind: 'mediaGrid', height: 412, weights: [416, 416, 416], mobileHeight: 347,
    slotLabels: ['S13', 'S14', 'S15'],
  },
  { kind: 'media', height: 412, label: 'S16', mobileHeight: 180, fit: 'contain' },
  // Typography
  { kind: 'media', height: 600, label: 'S17', mobileHeight: 180 },
  // Stitch
  {
    kind: 'splitText', label: "STITCH DESIGN SYSTEM",
    copy: { size: 'large', body: ["Stitch explored the relationship between foundational principles, interface patterns and the practical requirements of an evolving product. A design system is a shared understanding of how things belong together."] },
  },
  { kind: 'media', height: 1080, label: 'S18', mobileHeight: 281 },
  // Cross-device Studies
  {
    kind: 'mediaGrid', height: 412, weights: [764, 532], mobileHeight: 223,
    slotLabels: ['S19', 'S20'],
  },
  // Across Devices
  {
    kind: 'splitText', label: "ACROSS DEVICES",
    copy: { size: 'large', body: ["The experience needed to remain recognisable across web, iOS and Android while responding to the constraints of each environment. Consistency meant maintaining the same underlying logic."] },
  },
  { kind: 'media', height: 1080, label: 'S21', mobileHeight: 281 },
  // Detail
  {
    kind: 'splitText', label: "THE DETAIL",
    copy: { size: 'large', body: ["From product discovery to order tracking, individual interactions revealed opportunities to simplify information, improve hierarchy and reduce unnecessary complexity."] },
  },
  {
    kind: 'mediaGrid', height: 412, weights: [416, 416, 416], mobileHeight: 347,
    slotLabels: ['S22', 'S23', 'S24'],
  },
  { kind: 'media', height: 412, label: 'S25', mobileHeight: 180, fit: 'contain' },
  // Outcome
  {
    kind: 'splitText', label: "THE OUTCOME",
    copy: { size: 'large', body: ["Six years of continuous design evolution connected visual direction, digital product design and systems thinking within a changing fashion commerce environment. Not a single finished design, but an ongoing practice of bringing order to complexity."] },
  },
  { kind: 'media', height: 1080, label: 'S26', mobileHeight: 281 },
  { kind: 'media', height: 668, label: 'S27', mobileHeight: 180 },
];
