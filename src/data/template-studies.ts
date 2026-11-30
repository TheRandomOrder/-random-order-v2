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
  bagme: [
    {kind:'media',height:668,image:{src:'/media/bagmee-v2/figma/opening-01.png',alt:'BAGMEE opening 01',width:3838,height:2160}},

    {kind:'media',height:668,image:{src:'/media/bagmee-v2/figma/opening-02.png',alt:'BAGMEE opening 02',width:1024,height:571}},
    {kind:'splitText',label:'More than a brand',copy:{size:'large',body:[
      'BAGmee began with a simple ambition: to build a distinctive handbag business with its own identity, product offering and online retail experience. What followed was a project that extended far beyond the traditional boundaries of graphic design. From the earliest conversations about the brand to the practical realities of bringing products to market, the work moved between strategy, identity, product research, photography, digital design and technology.',
      'It was an opportunity to approach a business as a connected creative system, where every decision, from the logo to the way a handbag appeared on screen, contributed to the overall experience.'
    ]}},

    {kind:'statement',eyebrow:'The Brand Story',text:'FROM SOURCING TO SHOPPING.'},


    {kind:'text',eyebrow:'The Challenge',body:[
      'The challenge was to develop a fashion business while its identity, product offering and shopping experience were all taking shape. Having always been drawn to fashion, I was interested in the relationship between the products people choose and the way those products are presented. Travelling to China with the client became an unexpected part of the creative process. What began as a design assignment extended into sourcing handbags, exploring trends and understanding the products themselves.'
    ]},

    {kind:'mediaGrid',height:412,weights:[1,1,1],images:[{src:'/media/bagmee-v2/bagmee_12.png',alt:'BAGMEE sourcing photography 12',width:832,height:824},{src:'/media/bagmee-v2/bagmee_13.png',alt:'BAGMEE sourcing photography 13',width:832,height:824},{src:'/media/bagmee-v2/bagmee_14.png',alt:'BAGMEE sourcing photography 14',width:832,height:824}]},

    {kind:'heading',heading:'A BRAND IS MORE THAN ITS COLOURS',role:'editorial'},

    {kind:'mediaGrid',height:412,weights:[1,1,1],images:[{src:'/media/bagmee-v2/figma/identity-01.png',alt:'BAGMEE identity 01',width:1120,height:1088},{src:'/media/bagmee-v2/figma/identity-02.png',alt:'BAGMEE identity 02',width:1120,height:1088},{src:'/media/bagmee-v2/figma/identity-03.png',alt:'BAGMEE identity 03',width:1500,height:1500}]},

    {kind:'text',body:[
      'The identity began with two simple elements: the shape of a handbag and the typographic character of the name itself. Drawing on Art Deco influences, the wordmark combined uppercase and lowercase letterforms to create a distinctive personality. The small bag icon became the foundation for a broader visual language that could extend beyond the logo.'
    ]},

    {kind:'mediaGrid',height:412,weights:[1,1],images:[{src:'/media/bagmee-v2/figma/pattern-01.png',alt:'BAGMEE pattern 01',width:1654,height:1088},{src:'/media/bagmee-v2/figma/pattern-02.png',alt:'BAGMEE pattern 02',width:1654,height:1088}]},

    {kind:'textGrid',eyebrow:'The Identity System',columns:3,items:[
      {body:['A single bag icon became the starting point for a family of graphic expressions. Its simplicity allowed it to become a recognisable element in its own right.']},
      {body:['The relationship between the symbol and typography established a visual foundation for advertising, marketing and the digital storefront.']},
      {body:['Rather than treating each application as an isolated design exercise, the identity provided a common language through which the business could express itself as it developed.']}
    ]},

    {kind:'heading',heading:'EXTENDING THE IDENTITY INTO PHOTOGRAPHY AND ART DIRECTION.',role:'editorial'},

    {kind:'textGrid',eyebrow:'From Product to Image',columns:2,items:[
      {body:['The sourcing trip to China brought a new dimension to the creative work. Having participated in selecting handbags, I wanted to explore how those products could be presented through photography. I began building my own photographic sets, working with composition and the relationship between the handbags and their surroundings.']},
      {body:['Photography became an extension of the identity, connecting the physical product with the visual world of the brand. The resulting creative work extended into advertising, marketing and social collateral, supporting the business as it began to grow.']}
    ]},

    {kind:'mediaGrid',height:412,weights:[886,410],images:[{src:'/media/bagmee-v2/figma/photography-01.png',alt:'BAGMEE photography 01',width:1024,height:479},{src:'/media/bagmee-v2/figma/photography-02.png',alt:'BAGMEE photography 02',width:1084,height:1088}]},

    {kind:'textGrid',eyebrow:'Digital Commerce',columns:2,items:[
      {body:['Fashion commerce presents a particular design challenge. A handbag is not simply a functional purchase; it is an expression of personal taste and individuality. The interface needed to support that emotional dimension while making discovering and purchasing products straightforward.']},
      {body:['The work extended into the design of the mobile web experience, bringing together product photography, typography and interface design. It was an early opportunity to explore how brand identity could operate within a digital product rather than simply sit on top of it.']}
    ]},

    {kind:'heading',heading:'DESIGNING THE SHOPPING EXPERIENCE.',role:'editorial'},

    {kind:'mediaGrid',height:668,weights:[1,1],images:[{src:'/media/bagmee-v2/figma/commerce-01.png',alt:'BAGMEE commerce 01',width:1120,height:1088},{src:'/media/bagmee-v2/figma/commerce-02.png',alt:'BAGMEE commerce 02',width:2172,height:1088}]},

    {kind:'textGrid',eyebrow:'Brand and Product Working Together',columns:3,items:[
      {body:['The identity gave the storefront its character, creating continuity between the brand’s marketing and the shopping experience.']},
      {body:['Product imagery became an important part of the interface, communicating qualities that customers could not experience physically.']},
      {body:['The digital experience brought these elements together, balancing the expressive nature of fashion with the functional demands of e-commerce.']}
    ]},

    {kind:'quote',text:'An all inclusive pattern emerges. This is a system that works for all, its maintains the same two elements always making its mark, but it has the ability to change and fit every possible'},

    {kind:'splitText',label:'Beyond the Brand',copy:{body:[
      'BAGMEE became an important chapter in my development as a designer. The experience of working across identity, sourcing, photography, marketing and digital product design preceded my time at Superbalist, where many of these questions would become considerably more complex. It was the beginning of a much longer exploration into the relationship between identity, individuality and the digital experience of fashion.'
    ]}},

    {kind:'mediaGrid',height:412,weights:[1,1,1]},
  ],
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
