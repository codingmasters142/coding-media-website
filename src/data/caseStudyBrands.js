// Brand colours and typefaces for each case study, keyed by project slug.
// Every value was read from the client's final print PDF (6 Dec 2026): colours are
// the main fill and text colours by area, fonts are the embedded font names,
// with the role taken from the size they are set at. Do not add a colour or font
// that is not in the client's file. AG Light's PDF embeds its fonts without names
// (exported from Figma), so it lists colours only.
export const CASE_STUDY_BRANDS = {
  'pharma-packaging-brochure-design': {
    colors: [
      ['#12284A', 'Deep navy'],
      ['#0D519D', 'Brand blue'],
      ['#2E3A4E', 'Text slate'],
      ['#E8ECF0', 'Light grey'],
      ['#FAFAF6', 'Paper white'],
    ],
    fonts: [
      ['Poppins', 'Headings', 'SemiBold, Medium, Bold'],
      ['Manrope', 'Body text and tables', 'Regular, SemiBold, Bold'],
    ],
  },
  'steel-fabrication-catalogue-design': {
    colors: [
      ['#231F20', 'Near black'],
      ['#5086C4', 'Steel blue'],
      ['#7CA3D4', 'Light blue'],
      ['#5E5E5F', 'Mid grey'],
      ['#FFFFFF', 'White'],
    ],
    fonts: [
      ['Source Sans 3', 'Headings', 'Medium, Regular'],
      ['Poppins', 'Body text', 'Regular, Bold'],
      ['Montserrat', 'Labels and tables', 'Regular, SemiBold, Bold'],
      ['Roboto', 'Specifications', 'Regular'],
    ],
  },
  'led-lighting-catalogue-design': {
    colors: [
      ['#B68C49', 'Gold'],
      ['#080A08', 'Black'],
      ['#524F46', 'Warm grey'],
      ['#CFBF9E', 'Sand'],
      ['#FFEFD8', 'Warm white'],
    ],
    fonts: [],
  },
  'jewellery-machinery-catalogue-design': {
    colors: [
      ['#B42632', 'Brand red'],
      ['#000000', 'Black'],
      ['#4E4E4E', 'Charcoal'],
      ['#FFFFFF', 'White'],
    ],
    fonts: [
      ['Poppins', 'Headings and body text', 'Bold, Medium, Regular'],
    ],
  },
  'facade-panel-catalogue-design': {
    colors: [
      ['#D05241', 'Brick red'],
      ['#000000', 'Black'],
      ['#333333', 'Charcoal'],
      ['#8B8B8B', 'Grey'],
      ['#F9F9F9', 'Off white'],
    ],
    fonts: [
      ['IBM Plex Sans Condensed', 'Large headings', 'Bold'],
      ['Poppins', 'Body text', 'Regular, Bold'],
    ],
  },
  'textile-fabric-catalogue-design': {
    colors: [
      ['#082E37', 'Deep teal'],
      ['#0F2A4C', 'Navy'],
      ['#775A44', 'Brown'],
      ['#B59F7C', 'Tan'],
      ['#F3F1E4', 'Cream'],
    ],
    fonts: [
      ['Playfair Display', 'Headings', 'Bold, Regular'],
      ['Roboto', 'Body text', 'Regular, Medium, Bold, Black'],
      ['Aclonica', 'Display titles', 'Regular'],
    ],
  },
  'bath-rug-catalogue-design': {
    colors: [
      ['#2D53A4', 'Brand blue'],
      ['#82C7E0', 'Sky blue'],
      ['#513A96', 'Violet'],
      ['#E0E7E8', 'Mist'],
      ['#000000', 'Black'],
    ],
    fonts: [
      ['Kugile', 'Display headings', 'Regular'],
      ['Poppins', 'Body text', 'Regular, Medium, SemiBold, Bold'],
    ],
  },
}
