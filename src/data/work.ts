import {getProject,projectHref} from './projects';
const originalSections = [
  {heading:'Storytelling', intro:'Stories take shape through hand-illustrated worlds and generative image experiments. Early explorations for Gold’s Gym tested the possibilities of AI and prompting. As the novelty fades and the visual bar rises, the craft lies in giving each image a clear point of view.', cards:[
    {id:'metalab', title:'Metalab', category:'Storytelling · Illustration', description:'An illustrated landscape of sculpted islands, quiet water and warm colour.'},
    {id:'golds-gym', title:'Gold’s Gym', category:'Art Direction · AI Exploration', description:'Early generative image experiments exploring movement, strength and a warm, graphic palette.'}
  ]},
  {heading:'Brands', cards:[
    {id:'bagme', title:'BAGME', category:'Identity · Packaging', description:'A geometric bag symbol and understated wordmark, brought together on circular tags.'},
    {id:'hallys', title:'Hally’s London', category:'Identity · Illustration · Website', description:'A neighbourhood café rebrand built around a tangle of everyday moments.'},
    {id:'earnt', title:'EARNT', category:'Identity · Illustration', description:'A bold tiger illustration and graphic wordmark give Team EARNT a distinctive presence.'},
    {id:'sussex', title:'Sussex', category:'Identity · Typography', description:'A wordmark built from a county flag, for the Gladwin Brothers’ flagship restaurant.'},
    {id:'superbalist', title:'Superbalist', category:'Product Design · Visual Systems', description:'A mobile shopping experience bringing fashion, beauty and a flexible brand language together.'}
  ]},
  {heading:'Art Direction', cards:[
    {id:'hotel-atelier', title:'Hotel Atelier', category:'Art Direction · Image Experiments', description:'Editorial image experiments pairing expressive styling with richly textured interiors.'},
    {id:'adidas', title:'Adidas', category:'Art Direction · Graphic Design', description:'Johannesburg imagery and graphic typography brought together on a wearable canvas.'},
    {id:'publicis-machine', title:'Publicis Machine', category:'Art Direction · Image Making', description:'Sunlit colour, overhead composition and everyday detail shape a playful visual story.'},
    {id:'cozy', title:'Cozy Heaven', category:'Creative Direction · Image Making', description:'An intimate monochrome scene exploring character, comfort and the rituals of home.'},
    {id:'sneaker-lab', title:'Sneaker LAB × BSTN', category:'Art Direction · Packaging', description:'Court-side imagery connects basketball culture, graphic apparel and a collaborative brand world.'}
  ]}
];

export const categories = [
  {id:'brand', label:'Brand', ids:['bagme','cozy']},
  {id:'product', label:'Product', ids:['superbalist','ssuperlative','kyp-amsterdam']},
  {id:'art-direction', label:'Art Direction', ids:['golds-gym','hotel-atelier','adidas','sneaker-lab']},
  {id:'identity', label:'Identity', ids:['hallys','earnt','muso']},
  {id:'marks', label:'Marks', ids:['brandmarks']},
  {id:'typography', label:'Typography', ids:['sussex','publicis-machine']},
  {id:'illustration', label:'Illustration', ids:['metalab','scottusa','gadventures']}
];
const additions = ['ssuperlative','muso','brandmarks','scottusa','gadventures','kyp-amsterdam'].map(id=>{
  const project=getProject(id)!;
  return {id,title:project.title,category:project.disciplines.join(' · '),description:project.intro ?? ''};
});
export const workCards=[...originalSections.flatMap(section=>section.cards),...additions].map(card=>({
  ...card, href:projectHref(getProject(card.id)!)!
}));


// Portfolio industries follow the client or product described in each case study.
// EARNT, Metalab, Publicis Machine and SSUPERLATIVE remain unclassified pending review.
export const workIndustries = [
  { id: 'all', label: 'All' },
  { id: 'hospitality', label: 'Hospitality', projects: ['hallys', 'sussex'] },
  { id: 'fashion-retail', label: 'Fashion & Retail', projects: ['superbalist', 'bagme', 'cozy'] },
  { id: 'sport', label: 'Sport', projects: ['golds-gym', 'adidas', 'sneaker-lab', 'scottusa'] },
  { id: 'technology', label: 'Technology', projects: ['muso', 'kyp-amsterdam'] },
  { id: 'travel', label: 'Travel', projects: ['gadventures'] },
  { id: 'creative-industries', label: 'Creative Industries', projects: ['hotel-atelier', 'brandmarks'] },
];
