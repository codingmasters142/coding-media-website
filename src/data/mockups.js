// Printed mockups of real client designs, supplied by the owner on 4 Dec 2026
// (public/portfolio/mockups/, 3:2 webp; AG Light, Helium Foils, Breathable,
// Intellibyte and AS Technology replaced with cover-and-inside-page mockups
// later the same day, 1200x800). Used on the service page
// portfolios (src/data/services/extras.js) and the homepage portfolio
// (src/data/portfolio.js).
const m = (file, alt) => ({ src: `/portfolio/mockups/${file}.webp`, alt, width: 800, height: 533 })
// Mockups with a 1536px source get a sharp 2x file plus an 800px file for 1x
// screens (owner said the cards looked blurry, 4 Dec 2026).
const hi = (file, alt) => ({
  src: `/portfolio/mockups/${file}.webp`,
  srcSet: `/portfolio/mockups/${file}-800.webp 800w, /portfolio/mockups/${file}.webp 1536w`,
  alt,
  width: 1536,
  height: 1024,
})

export const MOCKUPS = {
  agLight: hi('ag-light-catalogue', "AG Light LED lighting catalogue design: printed AG's Customz Catalogue cover next to the Hanging Light Series spread"),
  heliumFoils: hi('helium-foils', 'Helium Foils pharma packaging brochure design: printed covers next to the Alu-Alu foil and PVC film pages'),
  adarshUdyog: m('adarsh-udyog', 'Adarsh Udyog facade panel catalogue design: printed The Art of Facades covers'),
  breathable: hi('breathable', 'Maral Overseas Breathable moisture management fabric catalogue design: printed cover next to the Single Jersey Plaited fabric page'),
  tri6: m('tri6', 'Tri6 bath rug catalogue design: printed landscape covers with folded towels'),
  nakhtalLiving: m('nakhtal-living', 'Nakhtal Furniture The Living Collection catalogue design: printed covers with a sofa set'),
  nakhtalHomeOffice: m('nakhtal-home-office', 'Nakhtal Furniture Home and Office Collection catalogue design: printed covers'),
  microtek: m('microtek-transformers', 'Microtek Transformers brochure design: printed covers with a power transformer photo'),
  roadrock: m('roadrock', 'Roadrock heavy equipment rental brochure design: printed covers'),
  robotek: m('robotek-science', 'Robotek Science brochure design for STEM, robotics and coding programs: printed covers'),
  asTechnology: hi('as-technology', 'AS Technology jewellery machinery catalogue design: printed cover next to the Flashforge WaxJet 530 specification page'),
  seizo: m('seizo', 'Seizo Technology Solutions company profile and capability catalogue design for a precision sheet metal maker: printed cover and contents page'),
  tssVision: m('tss-vision', 'TSS Vision catalogue design for CCTV, networking and LED TVs: printed cover next to the LED TV Series page'),
  intellibyte: hi('intellibyte', 'Intellibyte Digital Systems company profile design for an AI public safety platform: printed covers next to the AI surveillance system page'),
}
