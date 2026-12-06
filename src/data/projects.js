// Real client projects only, from work the business has supplied. Facts come from
// the delivered work itself; no invented results, quotes or timelines.
//
// Each project powers a homepage card, a card on /case-studies/ and its own page at
// /case-studies/<slug>/ (src/pages/CaseStudyPage.jsx). The page follows the short
// case study brief of 27 Nov 2026: about 250 words, one full cover image, no gallery.
// Shape: slug, title, category, industry, servicePath, summary, seo {title, description},
// cover (card image), page { h1, intro[2], facts[], image {src, alt, caption, width, height},
// brief { title [before, accent, after], challenge, decisions[{icon, title, text}] }, delivered, outcome?, quote?,
// ctaIndustry, kind? ('Brochure' default or 'Catalog'), glance?[], pagesTitle?, pagesSub?, pages?[], products?[], faq?[], related?[] }. Leave outcome and quote
// out unless the client approved them.
export const PROJECTS = [
  {
    slug: 'pharma-packaging-brochure-design',
    title: 'Pharma Packaging Brochure Design for Helium Foils',
    client: 'Helium Foils',
    category: 'Brochure Design',
    // Folder in public/ that holds the page images.
    assets: '/projects/helium-foils',
    industry: 'Pharma packaging',
    servicePath: '/brochure-design-service/',
    summary:
      'An A4 product brochure for Helium Foils, a Jaipur packaging supplier. It presents 15 product lines with photos and spec tables for pharma, food and FMCG buyers.',
    seo: {
      title: 'Helium Foils Case Study: Pharma Packaging Brochure Design',
      description:
        'Our Jaipur studio designed an A4 product brochure for Helium Foils that presents 15 pharma, food and FMCG packaging lines with clear spec tables.',
    },
    // Card image for the home slider and the case studies list.
    cover: { src: '/projects/helium-foils/cover.webp', alt: 'Helium Foils product brochure design: printed covers next to the Alu-Alu foil and PVC film pages', width: 1600, height: 1000 },
    // Case study page: one full cover, about 250 words, no gallery.
    page: {
      kind: 'Brochure',
      h1: ['', 'Pharma Packaging Brochure Design', 'for Helium Foils'],
      intro: [
        'Coding Media, a brochure design studio in Jaipur, designed the 2026 product brochure for Helium Foils, the packaging division of Jaipur-based Helium Export Private Limited.',
        'The brochure is written for purchasing teams at pharmaceutical, food and FMCG companies, and had to present the full packaging range in one document they can read and share.',
      ],
      facts: ['Jaipur, India', 'A4 product brochure', '15 product lines'],
      image: {
        src: '/projects/helium-foils/page-01-cover.webp',
        width: 900,
        height: 1162,
        alt: 'Helium Foils product brochure cover with aluminium foil rolls, blister packs, tubes and vials above the title Complete Packaging Solutions, Engineered for Excellence',
        caption: 'Cover of the Helium Foils Product Portfolio 2026, designed by Coding Media.',
      },
      brief: {
        title: ['Pharma Packaging', 'Brochure Brief', ''],
        challenge:
          'Helium Foils needed 15 product lines, from blister foil to glass vials and cartons, with full specs, in one brochure that buyers can scan without getting lost in numbers.',
        decisions: [
          {
            icon: 'ListChecks',
            title: 'A numbered section for every product',
            text: 'Each product has a number, a category label, one photo, a short description and its own specification table. A buyer can find strip foil or vial seals in the product index on page 2 and turn straight to the right page.',
          },
          {
            icon: 'SquaresFour',
            title: 'Spec tables with the same columns',
            text: 'The foil tables share the same columns: alloy, temper, thickness, width, end use and printing options. A purchasing team can compare blister, strip and lidding foils side by side and check the specification before sending an enquiry.',
          },
        ],
      },
      // Shown in the case studies list and schema; the page shows it as the Delivered fact.
      delivered:
        'An A4 product brochure in PDF, with a company profile, 15 product sections, certification logos, an export market map and full contact details on the back cover.',
      ctaIndustry: 'pharma packaging',
      // Optional SEO sections below the brief. Every fact comes from the brochure PDF.
      glance: [
        { icon: 'Buildings', label: 'Client', value: 'Helium Foils (Helium Export Pvt. Ltd.)' },
        { icon: 'Package', label: 'Industry', value: 'Pharma, food and FMCG packaging' },
        { icon: 'FileText', label: 'Format', value: 'A4 product brochure, PDF' },
        { icon: 'ListChecks', label: 'Content', value: '15 product lines with spec tables' },
        { icon: 'MapPin', label: 'Designed by', value: 'Coding Media, Jaipur' },
        { icon: 'CheckCircle', label: 'Delivered', value: 'Company profile, product sections, certifications and export map' },
      ],
      pagesSub: 'What each page of the brochure shows, from the cover to the export map, in reading order.',
      pages: [
        { file: 'page-01-cover', title: 'Cover', text: 'Product photos, the title and a contact strip with phone, email and website.' },
        { file: 'page-02-about', title: 'About and product index', text: 'Company profile, certifications, four key figures and an index of all 15 products with page numbers.' },
        { file: 'page-03-pharma-blister-foil', title: 'Blister and strip foil', text: 'Aluminium blister lid foil and strip foil, each with its own spec table.' },
        { file: 'page-04-alu-alu-pvc-films', title: 'Alu-Alu foil and forming films', text: 'Cold-formed Alu-Alu foil, plus PVC, PVdC and Triplex films compared by barrier level.' },
        { file: 'page-05-safety-foil-vial-seals', title: 'Safety foil and vial seals', text: 'Child-resistant and senior-friendly foil, and flip-off and tear-off seals for injectables.' },
        { file: 'page-06-pharma-glass', title: 'Pharmaceutical glass', text: 'Ampoules, vials and cartridges in USP Type-I borosilicate glass, by capacity and colour.' },
        { file: 'page-07-collapsible-tubes', title: 'Collapsible tubes', text: 'Aluminium collapsible tubes with their diameter and length ranges.' },
        { file: 'page-08-laminated-tubes', title: 'Laminated tubes', text: 'ABL and PBL tubes side by side, with printing options.' },
        { file: 'page-09-closures-liners', title: 'Closures and liners', text: 'Aluminium ROPP closures, heat seal liners and induction seal wads.' },
        { file: 'page-10-flexible-lidding', title: 'Flexible packaging and lidding', text: 'Printed rolls and pouches, and aluminium lidding foil for dairy and food.' },
        { file: 'page-11-labels-cartons', title: 'Labels and cartons', text: 'Printed label types and mono carton types.' },
        { file: 'page-12-export-markets', title: 'Export markets', text: 'A map of 18 export markets with the Jaipur head office, export packing notes and certifications.' },
      ],
      faqTitle: ['Pharma Packaging', 'Brochure Design', 'FAQs'],
      faq: [
        {
          q: 'What should a pharma packaging brochure include?',
          a: 'A product index, one section per product with a photo and a spec table, the certifications buyers check, and clear contact details. The Helium Foils brochure lists alloy, temper, thickness, width and end use for each foil, so a purchasing team can check the fit before they enquire.',
        },
        {
          q: 'How many pages does a packaging product brochure need?',
          a: 'Enough for a company profile, one section per product group and a contact page. The Helium Foils brochure keeps 15 product lines short by placing two related products on most pages.',
        },
        {
          q: 'Who designed the Helium Foils product brochure?',
          a: 'Coding Media, a graphic design studio in Jaipur, India, designed the 2026 Helium Foils product brochure, including the layout, product sections, spec tables and export market map.',
        },
        {
          q: 'Can Coding Media design a brochure for a company outside Jaipur?',
          a: 'Yes. We work fully online with businesses in India and abroad. You share your product details on WhatsApp or email, review the drafts online and receive the final files the same way.',
        },
      ],
      related: ['pharma-brochure-design', 'brochure-design', 'catalog-design'],
    },
  },
  {
    slug: 'steel-fabrication-catalogue-design',
    title: 'Steel Fabrication Catalog Design for Aditya Enterprises',
    client: 'Aditya Enterprises',
    category: 'Catalog Design',
    assets: '/projects/aditya-enterprises',
    industry: 'Industrial steel fabrication',
    servicePath: '/online-catalog-designing-service/',
    summary:
      'A product catalog for Aditya Enterprises (AEM), a steel fabricator in Mandideep, Madhya Pradesh. It shows storage, material handling, racking and office furniture ranges as labelled photo grids.',
    seo: {
      title: 'Aditya Enterprises Case Study: Steel Fabrication Catalog',
      description:
        'Our Jaipur studio designed a product catalog for Aditya Enterprises (AEM) that sorts steel storage, material handling and racking products into clear photo grids.',
    },
    cover: { src: '/projects/aditya-enterprises/cover.webp', alt: 'Aditya Enterprises product catalog design: cover page shown between the industrial storage and material handling pages', width: 1600, height: 1000 },
    page: {
      kind: 'Catalog',
      h1: ['', 'Steel Fabrication Catalog Design', 'for Aditya Enterprises'],
      intro: [
        'Coding Media, a catalog design studio in Jaipur, designed the product catalog for Aditya Enterprises (AEM), a steel fabrication company in Mandideep, Madhya Pradesh.',
        'AEM makes and supplies stainless steel lockers and work tables, pallet trucks, storage racks, trolleys and pre-engineered buildings. The catalog had to show buyers in factories, labs and canteens what the company can make, in one PDF.',
      ],
      facts: ['Mandideep, Madhya Pradesh', 'Product catalog', 'Steel fabrication and supply'],
      image: {
        src: '/projects/aditya-enterprises/page-01-cover.webp',
        width: 900,
        height: 1273,
        alt: 'Aditya Enterprises catalog cover with the AEM logo, a grid of steel product photos and an engineer at a plant, above the line Manufacturer and Fabricator',
        caption: 'Cover of the Aditya Enterprises product catalog, designed by Coding Media.',
      },
      brief: {
        title: ['Steel Fabrication', 'Catalog Brief', ''],
        challenge:
          'AEM’s range runs from SS lab cupboards to floor cranes and mezzanine floors. Most items have a name and a photo but no spec sheet, and buyers needed to find the right product type quickly.',
        decisions: [
          {
            icon: 'SquaresFour',
            title: 'One photo grid per product segment',
            text: 'Industrial storage, steel storage, material handling, storage racks, pallets and bins, and office furniture each get a page with a three-column grid of product photos on a plain grey background. Every photo carries its product name, so a buyer can name the item when they call.',
          },
          {
            icon: 'Buildings',
            title: 'Company pages before the products',
            text: 'The first pages cover who AEM is: an About Us page, why buyers choose AEM, the mission and vision, and a page of client logos. A purchase manager who has not dealt with AEM before can check the company first.',
          },
        ],
      },
      delivered:
        'A product catalog in PDF with company pages, a client logo page, product segments from industrial storage to PEB structures, a tool cabinet page and contact details on the back cover.',
      ctaIndustry: 'steel fabrication',
      glance: [
        { icon: 'Buildings', label: 'Client', value: 'Aditya Enterprises (AEM)' },
        { icon: 'Factory', label: 'Industry', value: 'Industrial steel fabrication and supply' },
        { icon: 'FileText', label: 'Format', value: 'Product catalog, PDF' },
        { icon: 'ListChecks', label: 'Content', value: 'Storage, material handling, racking, furniture and machining products' },
        { icon: 'MapPin', label: 'Designed by', value: 'Coding Media, Jaipur' },
        { icon: 'CheckCircle', label: 'Delivered', value: 'Company pages, client logos, product segment grids and contact page' },
      ],
      pages: [
        { file: 'page-01-cover', title: 'Cover', text: 'The AEM logo, a photo grid of steel products, and the email and phone number in a strip at the foot.' },
        { file: 'page-02-about', title: 'About us', text: 'What AEM does, the industries it serves and its core work in heavy steel fabrication.' },
        { file: 'page-03-why-choose-us', title: 'Why choose us, mission and vision', text: 'The team and how it runs projects, then the vision and mission.' },
        { file: 'page-05-clients', title: 'Client logos', text: 'A grid of logos from companies AEM supplies.' },
        { file: 'page-06-services', title: 'Services', text: 'Two pages of services, from office furniture and pneumatics to argon welding and repair work.' },
        { file: 'page-08-industrial-storage', title: 'Industrial and steel storage', text: 'SS lockers, lab cupboards, shoe racks, work tables and containers.' },
        { file: 'page-10-material-handling', title: 'Material handling and racks', text: 'Pallet trucks, stackers, floor cranes, goods lifts, drum handlers and storage racks.' },
        { file: 'page-12-pallets-bins-trolleys', title: 'Pallets, bins and office furniture', text: 'Pallets, wire mesh bins, platform trolleys, compactors, map cabinets and almirahs.' },
        { file: 'page-14-shredding-machine', title: 'Shredding machine and PEB', text: 'Photo pages for a shredding machine for beverage plants and for pre-engineered building projects.' },
        { file: 'page-16-machining-work', title: 'Machining and tool cabinets', text: 'Machined parts, then a tool cabinet page with drawer sizes, benefits and uses.' },
        { file: 'page-18-polycarbonate-acrylic', title: 'Polycarbonate and pneumatic parts', text: 'Custom polycarbonate and acrylic items, food-grade and pneumatic components, and lathe work.' },
        { file: 'page-20-contact', title: 'Back cover', text: 'The Mandideep factory address, email and phone number.' },
      ],
      faqTitle: ['Industrial Product', 'Catalog Design', 'FAQs'],
      faq: [
        {
          q: 'What should an industrial product catalog include?',
          a: 'A short company profile, products grouped the way buyers look for them, a clear photo and name for every item, and contact details. The AEM catalog groups its range into segments such as storage, material handling, racks and office furniture.',
        },
        {
          q: 'How do you show products that have no spec sheet?',
          a: 'Use one clean photo per item on a plain background with the exact product name under it, so buyers can call or WhatsApp with that name. The AEM segment pages work this way, and the tool cabinet page adds drawer sizes and uses where the client had them.',
        },
        {
          q: 'Who designed the Aditya Enterprises catalog?',
          a: 'Coding Media, a graphic design studio in Jaipur, India, designed the Aditya Enterprises (AEM) product catalog, including the cover, company pages, product grids and back cover.',
        },
        {
          q: 'Can Coding Media design a catalog for a manufacturer outside Rajasthan?',
          a: 'Yes. AEM is in Madhya Pradesh. We work online with businesses across India and abroad: you send product photos and names on WhatsApp or email, review drafts online and receive the final PDF the same way.',
        },
      ],
      related: ['industrial-catalogue-design', 'catalog-design', 'brochure-design'],
    },
  },
  {
    slug: 'led-lighting-catalogue-design',
    title: 'LED Lighting Catalog Design for AG Light',
    client: 'AG Light',
    category: 'Catalog Design',
    assets: '/projects/ag-light',
    industry: 'Commercial and custom LED lighting',
    servicePath: '/online-catalog-designing-service/',
    summary:
      'The Customz catalog for AG Light, an LED lighting maker in Vasai near Mumbai. It presents seven light series with size and wattage tables on dark, photo-led pages.',
    seo: {
      title: 'LED Lighting Catalog Design: AG Light Case Study | Coding Media',
      description:
        'Our Jaipur studio designed the AG Light Customz catalog: seven LED light series with room photos, size and wattage tables and general specifications.',
    },
    cover: { src: '/projects/ag-light/cover.webp', alt: 'AG Light LED lighting catalog design: cover page shown between the hanging light series pages', width: 1600, height: 1000 },
    page: {
      kind: 'Catalog',
      h1: ['', 'LED Lighting Catalog Design', 'for AG Light: 7 Series, Every Size in One Catalog'],
      // Case study story layout (owner, 6 Dec 2026): Snapshot in the hero, then
      // Background, Problem, Solution and Results. Replaces At a Glance and the
      // Brief on this page. Results are counts from the finished catalog; AG
      // Light has not approved any sales figures, so none are shown.
      story: {
        snapshot:
          'AG Light makes commercial and custom LED lights in Vasai, near Mumbai. Coding Media designed its Customz catalog: seven light series, each with room photos and a size and wattage table for every fixture, in one PDF for architects, interior designers and contractors.',
        snapshotFacts: [
          { label: 'Client', value: 'AG Light, Vasai, Maharashtra' },
          { label: 'Service', value: 'Product catalog design' },
          { label: 'Result', value: '7 LED series with full size and wattage tables in one PDF' },
        ],
        background: {
          title: ['About', 'AG Light', 'and Its Buyers'],
          sub: 'Who the client is and who reads the catalog.',
          paras: [
            'AG Light makes commercial and custom LED lighting in Vasai, Maharashtra. Its range covers hanging, linear, concealed, non-magnetic, curvature, prizmatic and acoustic lights for offices, shops, hotels and homes.',
            'Architects, interior designers and lighting contractors read the catalog. They pick fixtures for a project, so they want to see how a light looks in a room, then check its size, wattage and finish before they ask for a quote.',
          ],
        },
        problem: {
          title: ['What Made the', 'Lighting Catalog', 'Hard to Plan'],
          sub: 'Many sizes, made-to-order items and two kinds of reader.',
          paras: [
            'AG Light makes most fixtures in several sizes, and many to order. One light can come in seven size and wattage options, and some items are made in custom sizes.',
          ],
          why: [
            { icon: 'Ruler', text: 'A contractor cannot quote a project from a photo. They need the exact size, section and wattage of each fixture.' },
            { icon: 'Eye', text: 'An architect chooses on looks first. Pages of tables alone do not show how a hanging or curved light changes a room.' },
            { icon: 'Tag', text: 'Made-to-order items had to be easy to spot, so buyers knew when to ask for a price.' },
          ],
        },
        solution: {
          title: ['How We Designed', 'the LED Catalog', ''],
          sub: 'Five design choices, each tied to one part of the problem.',
          steps: [
            {
              icon: 'Lightbulb',
              title: 'A photo opener for each series',
              text: 'Every series starts with a full-page photo of the lights in a room and one short line, such as Where Light Floats for the hanging series. Readers see the effect before the numbers.',
            },
            {
              icon: 'ListChecks',
              title: 'One table layout for every product',
              text: 'Each fixture sits beside a table of size, section and wattage in the same order, so a contractor can compare a round donut light with a hexa linear light row by row.',
            },
            {
              icon: 'FileText',
              title: 'A specification block for each series',
              text: 'Each series ends with general specifications: materials, finish, LED make, CCT, dimming and rated life. Details shared by the whole series appear once, at the end of it.',
            },
            {
              icon: 'PencilRuler',
              title: 'Section drawings for profile lights',
              text: 'The aluminium profile lights come with section drawings, and the concealed series lists each cutout size, so the ceiling can be planned from the catalog.',
            },
            {
              icon: 'Tag',
              title: 'Clear labels for custom sizes',
              text: 'Made-to-order items read Customized and Custom Sizes Available in the size column, so a buyer knows to ask for a quote.',
            },
          ],
        },
        results: {
          title: ['What the', 'LED Catalog', 'Delivered'],
          sub: 'Counts taken from the finished catalog.',
          stats: [
            { value: '7', label: 'LED light series, from hanging to acoustic' },
            { value: '7', label: 'series opener pages with room photos' },
            { value: '6', label: 'specification fields per series' },
            { value: '1', label: 'PDF catalog, ready to print or share' },
          ],
          note: 'Figures are counts from the finished catalog. We share a client’s sales numbers only with their approval.',
        },
      },
      intro: [
        'Coding Media, a catalog design studio in Jaipur, designed AG’s Customz Catalogue for AG Light, a maker of commercial and custom LED lighting based in Vasai, Maharashtra.',
        'The catalog is for architects, interior designers and lighting contractors who choose fixtures for offices, shops, hotels and homes. They want to see how a light looks in a room and then check its sizes and wattage.',
      ],
      facts: ['Vasai, Maharashtra', 'Product catalog', '7 light series'],
      image: {
        src: '/projects/ag-light/page-01-cover.webp',
        width: 900,
        height: 1272,
        alt: 'AG Light Customz catalog cover with glowing square and linear ceiling lights in a dark hall, under the title AG’S Customz Catalogue, Bespoke Lighting, Limitless Possibilities',
        caption: 'Cover of AG’s Customz Catalogue for AG Light, designed by Coding Media.',
      },
      brief: {
        title: ['LED Lighting', 'Catalog Brief', ''],
        challenge:
          'AG Light makes most fixtures in several sizes and to order, so one light can have seven size and wattage options. The catalog had to show how the lights look in a space and still give contractors exact numbers.',
        decisions: [
          {
            icon: 'Lightbulb',
            title: 'An opener page for every series',
            text: 'Each series starts with a full-page photo of the lights in a room and a short line, such as Where Light Floats for the hanging series. The pages after it hold the product tables, so the reader sees the effect first and the details second.',
          },
          {
            icon: 'ListChecks',
            title: 'The same table for every product',
            text: 'Every fixture has a product photo beside a table of size, section and wattage, and each series ends with a general specifications block covering materials, finish, LED make, CCT, dimming and rated life. A contractor can compare a round donut light with a hexa linear light row by row.',
          },
        ],
      },
      delivered:
        'A product catalog in PDF with a company page, seven light series, profile section drawings, general specification tables and a contact page with the address, email and website.',
      ctaIndustry: 'LED lighting',
      glance: [
        { icon: 'Buildings', label: 'Client', value: 'AG Light' },
        { icon: 'Lightbulb', label: 'Industry', value: 'Commercial and custom LED lighting' },
        { icon: 'FileText', label: 'Format', value: 'Product catalog, PDF' },
        { icon: 'ListChecks', label: 'Content', value: 'Seven light series with size, wattage and spec tables' },
        { icon: 'MapPin', label: 'Designed by', value: 'Coding Media, Jaipur' },
        { icon: 'CheckCircle', label: 'Delivered', value: 'Series opener pages, product tables, profile drawings and contact page' },
      ],
      pages: [
        { file: 'page-01-cover', title: 'Cover', text: 'Lit ceiling fixtures in a dark hall, the catalog title and four short promises along the foot.' },
        { file: 'page-02-about', title: 'About AG Light', text: 'Who the company makes lights for and its four strengths, over a night photo of the office building.' },
        { file: 'page-03-hanging-series', title: 'Hanging light series', text: 'An opener page, then donut, triangle, square, rectangle, hexa and drum lights, each with size and wattage tables.' },
        { file: 'page-07-linear-series', title: 'Linear series', text: 'An opener page, then aluminium surface profiles with the driver inside or outside, shown as photos and section drawings.' },
        { file: 'page-10-concealed-series', title: 'Concealed series', text: 'Recessed aluminium profiles listed by cutout, outer size and height.' },
        { file: 'page-12-non-magnetic-series', title: 'Non-magnetic series', text: 'Profile sections, add-ons such as track and laser spots, and ready combinations with their wattage.' },
        { file: 'page-15-curvature-series', title: 'Curvature series', text: 'Capsule, curved linear, concealed drum and donut lights, and the free-form Amoeba light.' },
        { file: 'page-19-prizmatic-series', title: 'Prizmatic series', text: 'Hanging, concealed and surface prizmatic lights, drums and donuts, with notes on the low-glare diffuser.' },
        { file: 'page-22-acoustic-series', title: 'Acoustic series', text: 'PET felt lights that also cut echo, in drum, donut, dome and linear shapes, with the colour options.' },
        { file: 'page-25-contact', title: 'Back cover', text: 'The AG Light logo, email, website and the Vasai address.' },
      ],
      faqTitle: ['Lighting', 'Catalog Design', 'FAQs'],
      faq: [
        {
          q: 'What should a lighting catalog include?',
          a: 'Room photos that show the lights in use, a product photo for each fixture, and a table of sizes, wattage, CCT, finish and dimming options. The AG Light catalog adds section drawings for its aluminium profiles so contractors can plan the ceiling cutout.',
        },
        {
          q: 'How do you show lights that are made to order?',
          a: 'List the standard sizes in the table and mark made-to-order items clearly. In the AG Light catalog, custom items read Customized and Custom Sizes Available in the size column, so a buyer knows to ask for a quote.',
        },
        {
          q: 'Who designed the AG Light catalog?',
          a: 'Coding Media, a graphic design studio in Jaipur, India, designed AG’s Customz Catalogue for AG Light, including the series opener pages, product tables and back cover.',
        },
        {
          q: 'Can Coding Media design a catalog for a company in Mumbai?',
          a: 'Yes. AG Light is in Vasai, near Mumbai. We work online: you share product photos and spec sheets on WhatsApp or email, review drafts online and receive the final files the same way.',
        },
      ],
      related: ['lighting-catalog-design', 'electrical-catalogue-design', 'catalog-design'],
    },
  },
  {
    slug: 'jewellery-machinery-catalogue-design',
    title: 'Jewellery Machinery Catalog Design for AS Technology',
    client: 'AS Technology',
    category: 'Catalog Design',
    assets: '/projects/as-technology',
    industry: 'Jewellery 3D printing and casting machines',
    servicePath: '/online-catalog-designing-service/',
    summary:
      'A product catalog for AS Technology, a Mumbai supplier of 3D printers and jewellery making machines. Each machine gets its own page with photos and a spec table.',
    seo: {
      title: 'AS Technology Case Study: Jewellery Machinery Catalog',
      description:
        'Our Jaipur studio designed a product catalog for AS Technology that gives each 3D printer, casting and polishing machine its own page and spec table.',
    },
    cover: { src: '/projects/as-technology/cover.webp', alt: 'AS Technology machinery catalog design: cover page shown between the WaxJet 510 printer page and the 3-in-1 casting machine page', width: 1600, height: 1000 },
    page: {
      kind: 'Catalog',
      h1: ['', 'Jewellery Machinery Catalog Design', 'for AS Technology'],
      intro: [
        'Coding Media, a catalog design studio in Jaipur, designed the product catalog for AS Technology, a Mumbai company founded in 2021 that supplies 3D printers, software and machines for additive manufacturing.',
        'Most of the range is for jewellery makers: wax 3D printers, casting machines, polishers and gold refining equipment. Workshop owners and factory managers compare these machines by power supply, capacity and size before they call.',
      ],
      facts: ['Mumbai, Maharashtra', 'Product catalog', 'One page per machine'],
      image: {
        src: '/projects/as-technology/page-01-cover.webp',
        width: 900,
        height: 1273,
        alt: 'AS Technology catalog cover with the winged AS Technology logo, the title Your Partner In Smart Solutions and photos of 3D printing work',
        caption: 'Cover of the AS Technology product catalog, designed by Coding Media.',
      },
      brief: {
        title: ['Jewellery Machinery', 'Catalog Brief', ''],
        challenge:
          'AS Technology sells more than 40 machines and consumables, from 3D printers to vacuum casting machines and ultrasonic cleaners. Each comes with its own set of specifications, and some come in three to five models.',
        decisions: [
          {
            icon: 'FileText',
            title: 'One machine, one page',
            text: 'Every product page has the machine name in a red tab at the top, two or three photos, a short feature list and a spec table. When a buyer asks about the burnout furnace, the sales team can send that one page.',
          },
          {
            icon: 'SquaresFour',
            title: 'Models side by side in one table',
            text: 'Where a machine comes in more than one size, the models sit in columns of the same table: KTE6, KTE12 and KTE16 for the burnout furnace, or five ultrasonic cleaners from 6 to 30 litres. A buyer can see which model fits their output.',
          },
        ],
      },
      delivered:
        'A product catalog in PDF with a company profile, vision and mission, a page for each 3D printer, casting, polishing and refining machine, and a contact page with a QR code to the website.',
      ctaIndustry: 'jewellery machinery',
      glance: [
        { icon: 'Buildings', label: 'Client', value: 'AS Technology' },
        { icon: 'Diamond', label: 'Industry', value: 'Jewellery 3D printing, casting and finishing machines' },
        { icon: 'FileText', label: 'Format', value: 'Product catalog, PDF' },
        { icon: 'ListChecks', label: 'Content', value: 'More than 40 machines and consumables with spec tables' },
        { icon: 'MapPin', label: 'Designed by', value: 'Coding Media, Jaipur' },
        { icon: 'CheckCircle', label: 'Delivered', value: 'Company pages, machine pages and contact page with QR code' },
      ],
      pages: [
        { file: 'page-01-cover', title: 'Cover', text: 'The AS Technology logo, the line Your Partner In Smart Solutions and photos of 3D printing at work.' },
        { file: 'page-02-about', title: 'About us and values', text: 'When the company started, what it supplies and the industries it serves, then its vision, mission and value.' },
        { file: 'page-04-waxjet-510', title: '3D printers', text: 'WaxJet, ProJet, Plempire and other wax and resin printers, with build volume, resolution and power details.' },
        { file: 'page-12-vulcanizer', title: 'Mould and resin equipment', text: 'Vulcanizer, IPA recycling machine, magnetic stirrer, LCD and DLP printers, curing box and resins.' },
        { file: 'page-19-jewellery-3d-scanner', title: 'Scanner and wax injector', text: 'A jewellery 3D scanner and an auto clamp wax injector.' },
        { file: 'page-21-burnout-furnace', title: 'Casting', text: 'Burnout furnace, water jet machine, 3-in-1 casting machine and pressure casting machines.' },
        { file: 'page-25-magnetic-polisher-steamer', title: 'Finishing', text: 'Magnetic polisher, steamers, ultrasonic cleaners, jewellery polishing station and investment mixer.' },
        { file: 'page-30-gold-refinery', title: 'Refining and melting', text: 'Gold refinery, induction melter, manual refinery, gold melter and IPA alcohol.' },
        { file: 'page-32-lapping-filing-table', title: 'Workshop machines', text: 'Lapping machine, filing table, settling tank, grinders, dust collector, bottom pouring machine, debubblizer and micro brazer.' },
        { file: 'page-40-electrolytic-polishing', title: 'Electrolytic polishing', text: 'Four electrolytic polishing models over two pages, with batch capacity and electrolyte ratios.' },
        { file: 'page-42-contact', title: 'Back cover', text: 'A thank-you note, phone, email, a QR code to the website and the Goregaon East address.' },
      ],
      faqTitle: ['Machinery', 'Catalog Design', 'FAQs'],
      faq: [
        {
          q: 'What should a machinery catalog include?',
          a: 'One page per machine with clear photos, a short feature list and a spec table that covers power supply, capacity, size and weight. The AS Technology catalog follows this for every 3D printer, casting and polishing machine.',
        },
        {
          q: 'How do you show a machine that comes in several models?',
          a: 'Put the models side by side as columns in one table, so each row compares the same thing. The AS Technology burnout furnace, steamer and ultrasonic cleaner pages are set up this way.',
        },
        {
          q: 'Who designed the AS Technology catalog?',
          a: 'Coding Media, a graphic design studio in Jaipur, India, designed the AS Technology product catalog, including the cover, company pages, machine pages and back cover.',
        },
        {
          q: 'Can one catalog page be sent on its own on WhatsApp?',
          a: 'Yes, when each product sits on its own page. A sales team can export that page as an image or PDF and send only the machine the buyer asked about.',
        },
      ],
      related: ['industrial-catalogue-design', 'catalog-design', 'brochure-design'],
    },
  },
  {
    slug: 'facade-panel-catalogue-design',
    title: 'Facade Panel Catalog Design for Adarsh Udyog',
    client: 'Adarsh Udyog',
    category: 'Catalog Design',
    assets: '/projects/adarsh-udyog',
    industry: 'Architectural facades and laser-cut panels',
    servicePath: '/online-catalog-designing-service/',
    summary:
      'The Art of Facades, a catalog for Adarsh Udyog in New Delhi. It sorts 36 laser-cut facade panel patterns into six design styles and ends with a material specification page.',
    seo: {
      title: 'Adarsh Udyog Case Study: Facade Panel Catalog Design',
      description:
        'Our Jaipur studio designed The Art of Facades catalog for Adarsh Udyog, with laser-cut facade panels sorted into six design styles and a material spec page.',
    },
    cover: { src: '/projects/adarsh-udyog/cover.webp', alt: 'Adarsh Udyog facade catalog design: cover page shown between the Industrial and Futuristic style page and the material specifications page', width: 1600, height: 1000 },
    page: {
      kind: 'Catalog',
      h1: ['', 'Facade Panel Catalog Design', 'for Adarsh Udyog'],
      intro: [
        'Coding Media, a catalog design studio in Jaipur, designed The Art of Facades for Adarsh Udyog. The company began more than thirty years ago as a storage racks workshop and now also makes architectural facades, with its office in New Delhi.',
        'The catalog is for architects, builders and home owners choosing a decorative metal facade. They want to see the panel patterns and how they look on a building before they ask about metal, thickness and finish.',
      ],
      facts: ['New Delhi', 'Facade catalog', '6 design styles'],
      image: {
        src: '/projects/adarsh-udyog/page-01-cover.webp',
        width: 900,
        height: 1273,
        alt: 'Adarsh Udyog catalog cover with the title The Art of Facades, a red colour block, a 30 Years Experience badge and a photo of a laser-cut metal facade',
        caption: 'Cover of The Art of Facades catalog for Adarsh Udyog, designed by Coding Media.',
      },
      brief: {
        title: ['Facade Panel', 'Catalog Brief', ''],
        challenge:
          'The catalog holds 36 laser-cut panel patterns. In one long list they start to look alike, and a flat pattern does not tell a buyer how it will look across a full building front.',
        decisions: [
          {
            icon: 'SquaresFour',
            title: 'Six styles, six patterns each',
            text: 'The patterns are grouped into Nature Inspired, Industrial and Futuristic, Geometric and Abstract, Contemporary Minimalist, Artistic and Decorative, and Architectural Classics. Each style has one page with its name running up the side and six patterns in a grid.',
          },
          {
            icon: 'Buildings',
            title: 'Every style shown on a house',
            text: 'Below each grid, a photo shows the style used on a modern house front, so a buyer sees the patterns at the size of a real facade.',
          },
        ],
      },
      delivered:
        'A facade catalog in PDF with a cover, the company story, six design style pages, a material specification table with feature icons, a trusted brands strip and the office address.',
      ctaIndustry: 'facade panel',
      glance: [
        { icon: 'Buildings', label: 'Client', value: 'Adarsh Udyog' },
        { icon: 'Wall', label: 'Industry', value: 'Architectural facades and laser-cut panels' },
        { icon: 'FileText', label: 'Format', value: 'Facade catalog, PDF' },
        { icon: 'ListChecks', label: 'Content', value: '36 panel patterns in six styles, with material specifications' },
        { icon: 'MapPin', label: 'Designed by', value: 'Coding Media, Jaipur' },
        { icon: 'CheckCircle', label: 'Delivered', value: 'Company story, style pages, specification page and back cover' },
      ],
      pages: [
        { file: 'page-01-cover', title: 'Cover', text: 'The title The Art of Facades, a short line on the range, a 30 Years Experience badge and a facade photo.' },
        { file: 'page-02-our-story', title: 'Our story', text: 'How the company grew from a storage racks workshop into facades, with a photo of a laser cutting machine.' },
        { file: 'page-03-nature-inspired', title: 'Nature Inspired', text: 'Leaf and floral panels, shown on a house front.' },
        { file: 'page-04-industrial-futuristic', title: 'Industrial and Futuristic', text: 'Grid, maze and cube patterns.' },
        { file: 'page-05-geometric-abstract', title: 'Geometric and Abstract', text: 'Lattice and star patterns on a three-storey front.' },
        { file: 'page-06-contemporary-minimalist', title: 'Contemporary Minimalist', text: 'Simple curved and interlocking shapes.' },
        { file: 'page-07-artistic-decorative', title: 'Artistic and Decorative', text: 'Swirl and mandala style patterns.' },
        { file: 'page-08-architectural-classics', title: 'Architectural Classics', text: 'Traditional jali style patterns.' },
        { file: 'page-09-material-specifications', title: 'Material specifications', text: 'Base metals, thickness and finishes in one table, with icons for benefits such as easy installation and all weather resistance.' },
        { file: 'page-10-contact', title: 'Back cover', text: 'A building photo, the trusted brands strip and the New Delhi office address.' },
      ],
      faqTitle: ['Facade', 'Catalog Design', 'FAQs'],
      faq: [
        {
          q: 'How should facade panel designs be shown in a catalog?',
          a: 'Group the patterns by style, show each one as a clear cut-out on a plain background, and add a photo of the style on a real building. The Adarsh Udyog catalog gives each of its six styles one page set up this way.',
        },
        {
          q: 'What specifications do buyers need for metal facade panels?',
          a: 'The base metal, sheet thickness and finish. The Adarsh Udyog catalog lists mild steel, GI, aluminium and stainless steel, a thickness of 1.2 to 3 mm, and finishes from powder coating and anodizing to PVDF coating.',
        },
        {
          q: 'Who designed The Art of Facades catalog?',
          a: 'Coding Media, a graphic design studio in Jaipur, India, designed the Adarsh Udyog facade catalog, including the cover, the style pages and the specification page.',
        },
        {
          q: 'Can Coding Media design a catalog for a company in Delhi?',
          a: 'Yes. Adarsh Udyog has its office in New Delhi. We work online, so you can share photos and product details on WhatsApp or email and review drafts without a meeting.',
        },
      ],
      related: ['industrial-catalogue-design', 'catalog-design', 'brochure-design'],
    },
  },
  {
    slug: 'textile-fabric-catalogue-design',
    title: 'Textile Fabric Catalog Design for Maral Overseas',
    client: 'Maral Overseas Limited',
    category: 'Catalog Design',
    assets: '/projects/maral-overseas',
    industry: 'Knitted fabrics',
    servicePath: '/online-catalog-designing-service/',
    summary:
      'The Breathable Moisture Management catalog for Maral Overseas Limited. Each of its 14 knitted fabrics gets a page with close-up photos, a garment, fabric details and functions.',
    seo: {
      title: 'Maral Overseas Case Study: Textile Fabric Catalog Design',
      description:
        'Our Jaipur studio designed the Breathable Moisture Management catalog for Maral Overseas, with one page per fabric showing content, GSM, finish and functions.',
    },
    cover: { src: '/projects/maral-overseas/cover.webp', alt: 'Maral Overseas fabric catalog design: cover page shown between the single jersey plaited and double face jacquard fabric pages', width: 1600, height: 1000 },
    page: {
      kind: 'Catalog',
      h1: ['', 'Textile Fabric Catalog Design', 'for Maral Overseas'],
      intro: [
        'Coding Media, a catalog design studio in Jaipur, designed Breathable Moisture Management, a fabric catalog for Maral Overseas Limited.',
        'The catalog presents knitted fabrics for activewear and casual wear to garment brands and buyers. They want to see the texture and colour, then check the fibre content, GSM and finish before they ask for samples.',
      ],
      facts: ['Fabric catalog', '14 knitted fabrics', 'Activewear and casual wear'],
      image: {
        src: '/projects/maral-overseas/page-01-cover.webp',
        width: 900,
        height: 1273,
        alt: 'Maral Overseas Breathable Moisture Management catalog cover with sports photos pinned on a dark denim background',
        caption: 'Cover of the Breathable Moisture Management catalog for Maral Overseas, designed by Coding Media.',
      },
      brief: {
        title: ['Textile Fabric', 'Catalog Brief', ''],
        challenge:
          'Fabric buyers judge a knit by its texture, which is hard to see in a small photo, and they compare fabrics by content, GSM and finish. Each fabric also has its own mix of functions, such as wicking, quick dry or stretch.',
        decisions: [
          {
            icon: 'ImageSquare',
            title: 'Close-ups and a finished garment',
            text: 'Each fabric page has a large draped swatch, two close-ups of the knit and a garment made from it, such as a T-shirt, hoodie or trousers. The page colour follows the fabric, so the pages are easy to tell apart.',
          },
          {
            icon: 'ListChecks',
            title: 'The same details on every page',
            text: 'A small table gives content, GSM, finish and reference lot in the same order on every page, and a row of icons below shows the fabric’s functions. A buyer can quote the Ref. Lot number when they ask for a sample.',
          },
        ],
      },
      delivered:
        'A fabric catalog in PDF with a cover, a page explaining quick dry, breathable, moisture management and wicking, 14 fabric pages and a contact page.',
      ctaIndustry: 'textile fabric',
      glance: [
        { icon: 'Buildings', label: 'Client', value: 'Maral Overseas Limited' },
        { icon: 'TShirt', label: 'Industry', value: 'Knitted fabrics for activewear and casual wear' },
        { icon: 'FileText', label: 'Format', value: 'Fabric catalog, PDF' },
        { icon: 'ListChecks', label: 'Content', value: '14 fabrics with content, GSM, finish and functions' },
        { icon: 'MapPin', label: 'Designed by', value: 'Coding Media, Jaipur' },
        { icon: 'CheckCircle', label: 'Delivered', value: 'Cover, fabric technology page, fabric pages and contact page' },
      ],
      pages: [
        { file: 'page-01-cover', title: 'Cover', text: 'The Maral Overseas logo, the catalog title and sports photos on a denim texture.' },
        { file: 'page-02-fabric-technology', title: 'Fabric technology', text: 'A short introduction and plain explanations of quick dry, breathable, moisture management and wicking, with a diagram.' },
        { file: 'page-03-single-jersey-plaited', title: 'Plaited and jacquard knits', text: 'Single jersey plaited, interlock plaited and double face jacquard.' },
        { file: 'page-06-pebbled-rib', title: 'Rib and textured knits', text: 'Pebbled rib, interlock mini checks stripe, popcorn structure and denim texture crepe rib.' },
        { file: 'page-10-twill-spandex', title: 'Twill and herringbone', text: 'Twill spandex structure and herringbone structure.' },
        { file: 'page-12-double-tuck-pique', title: 'Pique and jersey', text: 'Double tuck pique, double jersey, single jersey stripe, double tuck pique structure and single jersey.' },
        { file: 'page-17-contact', title: 'Back cover', text: 'A running photo, the Maral Overseas logo, email and website.' },
      ],
      faqTitle: ['Fabric', 'Catalog Design', 'FAQs'],
      faq: [
        {
          q: 'What should a fabric catalog include?',
          a: 'Large photos that show the texture, the fibre content, GSM, finish and a reference number for sampling. The Maral Overseas catalog also adds a garment photo and function icons on each fabric page.',
        },
        {
          q: 'Why show a garment next to the fabric swatch?',
          a: 'It helps a buyer picture the end product. In the Maral Overseas catalog each fabric appears as a T-shirt, polo, hoodie or trousers next to the swatch, so a brand can see what it suits.',
        },
        {
          q: 'Who designed the Breathable Moisture Management catalog?',
          a: 'Coding Media, a graphic design studio in Jaipur, India, designed the catalog for Maral Overseas Limited, including the cover, the fabric technology page and the 14 fabric pages.',
        },
        {
          q: 'Can Coding Media design a fabric catalog for my textile business?',
          a: 'Yes. We design fabric and product catalogs as print files and PDFs that sales teams can email or send on WhatsApp. Share your fabric list and photos and we will reply with a page plan and a quote.',
        },
      ],
      related: ['textile-catalog-design', 'catalog-design', 'brochure-design'],
    },
  },
  {
    slug: 'bath-rug-catalogue-design',
    title: 'Bath Rug Catalog Design for Tri6',
    client: 'Tri6',
    category: 'Catalog Design',
    assets: '/projects/tri6',
    industry: 'Home textiles for eCommerce sellers',
    servicePath: '/online-catalog-designing-service/',
    summary:
      'A landscape product catalog for Tri6, a sourcing partner for eCommerce sellers. It presents 19 bath rugs in cotton, microfiber and special fibres, with sizes, colours and product codes.',
    seo: {
      title: 'Bath Rug Catalog Design: Tri6 Case Study | Coding Media',
      description:
        'Our Jaipur studio designed a landscape catalog for Tri6 that shows 19 cotton, microfiber and special fibre bath rugs with sizes, colours and product codes.',
    },
    cover: { src: '/projects/tri6/cover.webp', alt: 'Tri6 bath rug catalog design: landscape cover page in front of the cotton bath rugs and microfiber bath rugs pages', width: 1600, height: 1000 },
    page: {
      kind: 'Catalog',
      h1: ['', 'Bath Rug Catalog Design', 'for Tri6'],
      intro: [
        'Coding Media, a catalog design studio in Jaipur, designed the bath rug catalog for Tri6. Tri6 handles sourcing, packaging and supply for eCommerce brands, backed by the manufacturing and sourcing experience of its group companies.',
        'Tri6 uses the catalog to bring online sellers on board. A seller picks rugs by fibre, size and colour, and needs the product code to place an order.',
      ],
      facts: ['Landscape catalog', '19 bath rugs', 'Cotton, microfiber and special fibres'],
      image: {
        src: '/projects/tri6/page-01-cover.webp',
        width: 1273,
        height: 900,
        alt: 'Tri6 catalog cover with a stack of folded towels and lavender beside the Tri 6 logo and the line From Factory to Online Store',
        caption: 'Cover of the Tri6 bath rug catalog, designed by Coding Media.',
      },
      brief: {
        title: ['Bath Rug', 'Catalog Brief', ''],
        challenge:
          'Many of the 19 rugs look alike in a thumbnail, and most come in five sizes and six colours. Sellers need the fibre, GSM, backing and product code for each rug, laid out so they can build a listing from the page.',
        decisions: [
          {
            icon: 'SquaresFour',
            title: 'One rug per landscape page',
            text: 'Each rug page has a large bathroom photo, two detail shots and a spec list with fibre, construction, GSM, backing and number of designs. The landscape format fits all of it on one screen.',
          },
          {
            icon: 'Package',
            title: 'Sizes and colours as pictures',
            text: 'Each size is shown as a small picture of the rug with its size in inches, and the colours sit below as swatches: sage, white, beige, silver, grey and sky blue. The product code sits in the corner of the photo, ready for a purchase order.',
          },
        ],
      },
      delivered:
        'A landscape product catalog in PDF with the Tri6 introduction, vision, mission and director’s message, three range pages and 19 rug pages with sizes, colours and product codes.',
      ctaIndustry: 'bath rug',
      glance: [
        { icon: 'Buildings', label: 'Client', value: 'Tri6' },
        { icon: 'ShoppingCart', label: 'Industry', value: 'Home textiles sourcing for eCommerce sellers' },
        { icon: 'FileText', label: 'Format', value: 'Landscape product catalog, PDF' },
        { icon: 'ListChecks', label: 'Content', value: '19 bath rugs in three fibre ranges' },
        { icon: 'MapPin', label: 'Designed by', value: 'Coding Media, Jaipur' },
        { icon: 'CheckCircle', label: 'Delivered', value: 'Company pages, range pages and rug pages with product codes' },
      ],
      pages: [
        { file: 'page-01-cover', title: 'Cover', text: 'Folded towels, the Tri 6 logo and the line From Factory to Online Store.' },
        { file: 'page-02-introduction', title: 'Introduction and vision', text: 'What Tri6 does for eCommerce sellers, then its vision, mission and director’s message.' },
        { file: 'page-04-cotton-bath-rugs', title: 'Cotton bath rugs', text: 'A range page on comfort, performance and care, then six rugs: Lush, Covo, Noola, Luma, Ruvo and Nuloa.' },
        { file: 'page-11-microfiber-bath-rugs', title: 'Microfiber bath rugs', text: 'A range page, then Micro Plush, Zyra, Zora, Sera, Nura, Isla and Arya Stripe.' },
        { file: 'page-19-special-fiber-rugs', title: 'Special fibre rugs', text: 'Cotton linen, cotton viscose and other fibre rugs: Avora, Dove, Lino, Edith, Words and Jasmine.' },
      ],
      faqTitle: ['Product', 'Catalog Design', 'FAQs'],
      faq: [
        {
          q: 'What should a bath rug catalog for online sellers include?',
          a: 'A photo of each rug in a bathroom, its fibre, construction, GSM and backing, the sizes and colours on offer, and a product code to order with. The Tri6 catalog puts all of this on one page per rug.',
        },
        {
          q: 'Should a product catalog be landscape or portrait?',
          a: 'Landscape suits catalogs read on a laptop or shared as a PDF, because one page fills the screen. Tri6 uses landscape so each rug page can hold a large photo and the full spec list side by side.',
        },
        {
          q: 'Who designed the Tri6 bath rug catalog?',
          a: 'Coding Media, a graphic design studio in Jaipur, India, designed the Tri6 catalog, including the introduction pages, range pages and rug pages.',
        },
        {
          q: 'Can Coding Media design catalogs for eCommerce suppliers?',
          a: 'Yes. We design product catalogs as PDFs that suppliers send to sellers by email or WhatsApp. Send us your product list and photos and we will reply with a page plan and a quote.',
        },
      ],
      related: ['handicraft-export-catalog-design', 'catalog-design', 'graphic-design'],
    },
  },
]

// Layout of placeholder slots in the editorial grid while PROJECTS is empty.
export const PROJECT_PLACEHOLDER_LAYOUT = ['wide', 'tall', 'standard', 'standard', 'wide']

// Picture in the "Need a Similar ..." CTA box on each case study page. Not the
// cover collage again (owner, 4 Dec 2026): the owner's printed mockup where
// there is one (src/data/mockups.js), otherwise two inside pages side by side
// (public/projects/<client>/spread.webp, made from the page renders).
const spreadImg = (folder, alt) => ({ src: `/projects/${folder}/spread.webp`, alt, width: 1600, height: 1000 })
const mockupImg = (file, alt) => ({ src: `/portfolio/mockups/${file}.webp`, alt, width: 800, height: 533 })
export const CTA_IMAGES = {
  'pharma-packaging-brochure-design': mockupImg('helium-foils', 'Helium Foils pharma packaging brochure designed by Coding Media'),
  'steel-fabrication-catalogue-design': spreadImg('aditya-enterprises', 'Aditya Enterprises steel fabrication catalog spread designed by Coding Media'),
  'led-lighting-catalogue-design': mockupImg('ag-light-catalogue', 'AG Light LED lighting catalog designed by Coding Media'),
  'jewellery-machinery-catalogue-design': mockupImg('as-technology', 'AS Technology jewellery machinery catalog designed by Coding Media'),
  'facade-panel-catalogue-design': mockupImg('adarsh-udyog', 'Adarsh Udyog facade panel catalog designed by Coding Media'),
  'textile-fabric-catalogue-design': mockupImg('breathable', 'Maral Overseas Breathable fabric catalog designed by Coding Media'),
  'bath-rug-catalogue-design': mockupImg('tri6', 'Tri6 bath rug catalog designed by Coding Media'),
}
