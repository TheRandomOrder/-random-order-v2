import type { ProjectRecord } from './projects';
import { studies } from './template-studies';
import { kypAmsterdamModules } from './kyp-amsterdam-template';
import { musoModules } from './muso-template';
import { publicisMachineModules } from './publicis-machine-template';
import { superbalistModules } from './superbalist-template';
import type { Module } from '../templates/editorial/model';

interface TemplateAContent {
  header: Partial<ProjectRecord>;
  modules: Module[];
  relatedOnly?: boolean;
  referenceGrid?: boolean;
}

// Ordered content controls for the shared case study renderer.
export const templateA: Partial<Record<string, TemplateAContent>> = {
  muso: {
    referenceGrid: true,
    header: { disciplines: ['Brand Design'] },
    modules: musoModules,
    relatedOnly: true,
  },
  'publicis-machine': {
    referenceGrid: true,
    header: {
      intro: 'An exploration of typography, transparency and perception, where glass and lettering become one.',
      disciplines: ['Packaging Design'],
    },
    modules: publicisMachineModules,
    relatedOnly: true,
  },
  'kyp-amsterdam': {
    referenceGrid: true,
    header: {},
    modules: kypAmsterdamModules,
    relatedOnly: true,
  },
  superbalist: {
    referenceGrid: true,
    header: {
      intro: 'Six years inside a store that never stopped changing — shaping the product, systems and principles behind Superbalist across web, iOS and Android.',
      disciplines: ['Digital Product'],
      metadata: [
        { label: 'Client', value: 'Superbalist' },
        { label: 'Scope', value: 'Product Design, UX, Design Systems, iOS, Android, Visual Direction' },
        { label: 'Based', value: 'South Africa' },
        { label: 'Relationship', value: '6 Years' },
      ],
    },
    modules: superbalistModules,
    relatedOnly: true,
  },
  hallys: {
    header: { headerMediaId: 'hallys-film', headerOpacity: 0.1, headerMonochrome: true },
    modules: studies.hallys!,
    relatedOnly: true,
  },
  bagme: {
    referenceGrid: true,
    header: {
      "title": "BAGMEE",
      "intro": "From identity to online shopping, a fashion brand built around the experience of discovering and choosing a product.",
      "disciplines": [
        "BRAND DESIGN"
      ],
      "metadata": [
        {
          "label": "Client",
          "value": "BAGMEE"
        },
        {
          "label": "Scope",
          "value": "Identity, Art Direction, E-commerce"
        },
        {
          "label": "Based",
          "value": "South Africa / China"
        },
        {
          "label": "Relationship",
          "value": "Pending verification"
        }
      ]
    },
    modules: [
      {kind: "media",height: 688,label: "B01",mobileHeight: 180},
      {kind: "splitText",label: "The Challenge",copy: {size: "large",body: ["BAGMEE began with a deceptively simple challenge: create a fashion brand that could exist as both a recognisable identity and an online shopping destination. The experience needed to connect the personality of the brand with the practical decisions involved in choosing a handbag. From the first encounter to the product page, every element had to feel part of the same world."]}},
      {kind: "mediaGrid",height: 412,weights: [532,764],slotLabels: ["B02","B03"],mobileHeight: 223},
      {kind: "statement",eyebrow: "THE BRAND STORY",text: "FASHION MEETS COMMERCE."},
      {kind: "splitText",label: "THE APPROACH",copy: {size: "large",body: ["The starting point was the wordmark. Drawing on Art Deco influences, we explored the relationship between uppercase and lowercase letterforms, balancing character with clarity.","Rather than treating identity and commerce as separate exercises, the working concept connected typography, photography, product presentation and the shopping interface. Each touchpoint offered another opportunity to express the same visual personality, while allowing the products themselves to remain the focus."]}},
      {kind: "mediaGrid",height: 412,weights: [1,1,1],slotLabels: ["B04","B05","B06"],mobileHeight: 347},
      {kind: "media",height: 412,label: "B07",mobileHeight: 180},
      {kind: "quote",text: "“WE WANTED A BRAND THAT FELT DISTINCTIVE, BUT ALSO A SHOPPING EXPERIENCE THAT FELT NATURAL. THE TWO NEEDED TO BELONG TOGETHER.”",attribution: "Fictional test quote",width: 880,position: "start",align: "start"},
      {kind: "mediaGrid",height: 412,weights: [1,1],slotLabels: ["B08","B09"],mobileHeight: 223},
      {kind: "splitText",label: "CREATIVE PRODUCTION",copy: {size: "large",body: ["From sourcing in China to building photographic sets, creative production brought the identity into the physical world."]}},
      {kind: "media",height: 1073,label: "Creative Production / placeholder",mobileHeight: 279},
      {kind: "splitText",label: "COLOURS",copy: {size: "large",body: ["A visual language designed to let the product speak."]}},
      {kind: "media",height: 1080,label: "B10",mobileHeight: 219,bleed: true},
      {kind: "media",height: 600,label: "B11",mobileHeight: 180},
      {kind: "splitText",label: "DIGITAL EXPERIENCE",copy: {size: "large",body: ["The online store translated the identity into a practical browsing and purchasing experience. Desktop and mobile web layouts were developed around product discovery, comparison and selection."]}},
      {kind: "media",height: 1080,label: "B12",mobileHeight: 281},
      {kind: "splitText",label: "THE OUTCOME",copy: {size: "large",body: ["The work brought together a brand identity, an online store and an ongoing marketing programme. The store was built, and the customer base began to grow according to the original project recollection. The work continued on retainer before being handed over."]}},
      {kind: "media",height: 1080,label: "B13",mobileHeight: 281},
      {kind: "media",height: 668,label: "B14",mobileHeight: 180},
      {kind: "mediaGrid",height: 412,weights: [764,532],slotLabels: ["B16","B17"],mobileHeight: 223},
      {kind: "splitText",label: "CLIENT",copy: {size: "large",body: ["Client attribution pending verification."]}},
      {kind: "media",height: 412,label: "B15",mobileHeight: 180},
    ],
    relatedOnly: true,
  },
  adidas: {
    referenceGrid: true,
    header: {
      "title": "Adidas × I Art Joburg",
      "intro": "A press pack transforming an ordinary cardboard box into a piece of Johannesburg street art.",
      "disciplines": [
        "ART DIRECTION"
      ],
      "metadata": [
        {
          "label": "Client",
          "value": "Adidas × I Art Joburg"
        },
        {
          "label": "Scope",
          "value": "Packaging Design"
        },
        {
          "label": "Based",
          "value": "Johannesburg, South Africa"
        },
        {
          "label": "Concept",
          "value": "Press Packs"
        }
      ]
    },
    modules: [
      {
        kind: 'media', height: 1080, label: 'C01', mobileHeight: 281,
        image: { src: '/media/adidas/apparel.png', alt: 'White I Art Joburg graphic T-shirt', width: 1024, height: 1536 },
      },
      { kind: 'splitText', label: 'ABOUT', copy: { size: 'large', body: ['I Art Joburg brought local and international street artists together to transform overlooked buildings in Johannesburg through large-scale murals.'] } },
      {
        kind: 'media', height: 1080, label: 'C02', mobileHeight: 281,
        image: { src: '/media/adidas/press-pack-open.png', alt: 'Open kraft press pack lined with printed tissue', width: 1536, height: 1024 },
      },
      {
        kind: 'media', height: 1080, label: 'C03', bleed: true, mobileHeight: 219,
        image: { src: '/media/adidas/printed-tissue.png', alt: 'Tissue pattern alternating Adidas and I Art Joburg marks', width: 1536, height: 1024 },
      },
      { kind: 'splitText', label: 'THE BACKSTORY', copy: { size: 'large', body: ['Working with /ANDPEOPLE, we used laser engraving to turn an ordinary cardboard box into a canvas for a South African-inspired pattern. The material echoed the buildings being transformed. Kim Terri Smith curated the contents and designed the booklet and broadsheet.'] } },
      {
        kind: 'media', height: 412, label: 'C04', mobileHeight: 107,
        image: { src: '/media/adidas/press-pack-process.png', alt: 'Packaging dieline and assembled kraft press pack', width: 1536, height: 1024 },
        crop: { x: 0, y: 0.1768 / 2.2626, width: 1, height: 1 / 2.2626 },
      },
      { kind: 'splitText', label: 'THE DETAIL', copy: { size: 'large', body: ['The engraved pattern carried the visual language of the city onto the packaging itself.'] } },
      {
        kind: 'media', height: 396, label: 'C05', mobileHeight: 103,
        image: { src: '/media/adidas/press-pack-process.png', alt: 'Press pack production details and engraved patterns', width: 1536, height: 1024 },
        crop: { x: 0, y: 1.2208 / 2.2626, width: 1, height: 1 / 2.2626 },
      },
      { kind: 'splitText', label: 'THE OUTCOME', copy: { size: 'large', body: ['The finished press pack captured the spirit of the event before it was opened.'] } },
      { kind: 'quote', text: 'A simple box became an expression of the city’s changing walls.', position: 'start', align: 'start' },
      {
        kind: 'media', height: 1389, label: 'C06', mobileHeight: 362,
        image: { src: '/media/adidas/press-pack-collage.png', alt: 'Collage of the finished press pack, apparel, booklet and printed details', width: 1536, height: 1024 },
      },
    ],
    relatedOnly: true,
  },
};
