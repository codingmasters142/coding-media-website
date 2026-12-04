// Printed mockups of real client designs, supplied by the owner on 4 Dec 2026
// (public/portfolio/mockups/, 800x533 webp). Used on the service page
// portfolios (src/data/services/extras.js) and the homepage portfolio
// (src/data/portfolio.js).
const m = (file, alt) => ({ src: `/portfolio/mockups/${file}.webp`, alt, width: 800, height: 533 })

export const MOCKUPS = {
  agLight: m('ag-light-catalogue', "AG Light LED lighting catalogue design: printed AG's Customz Catalogue covers"),
  heliumFoils: m('helium-foils', 'Helium Foils pharma packaging brochure design: printed brochure covers'),
  adarshUdyog: m('adarsh-udyog', 'Adarsh Udyog facade panel catalogue design: printed The Art of Facades covers'),
  breathable: m('breathable', 'Maral Overseas Breathable moisture management fabric catalogue design: printed covers'),
  tri6: m('tri6', 'Tri6 bath rug catalogue design: printed landscape covers with folded towels'),
  nakhtalLiving: m('nakhtal-living', 'Nakhtal Furniture The Living Collection catalogue design: printed covers with a sofa set'),
  nakhtalHomeOffice: m('nakhtal-home-office', 'Nakhtal Furniture Home and Office Collection catalogue design: printed covers'),
  microtek: m('microtek-transformers', 'Microtek Transformers brochure design: printed covers with a power transformer photo'),
  roadrock: m('roadrock', 'Roadrock heavy equipment rental brochure design: printed covers'),
  robotek: m('robotek-science', 'Robotek Science brochure design for STEM, robotics and coding programs: printed covers'),
  intellibyte: m('intellibyte', 'Intellibyte Digital Systems company profile design for an AI public safety platform: printed covers'),
}
