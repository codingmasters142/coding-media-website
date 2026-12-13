// Location pages (owner's 46-location brief, 10 Dec 2026). One page per
// city or industrial belt, each with one primary service. Surat keeps one
// page with separate textile and diamond sections; the paired belts
// (Yamunanagar and Jagadhri, Pune and Pimpri-Chinchwad, Noida and Greater
// Noida, Bharuch and Ankleshwar, Ratnagiri and Sindhudurg) keep their shared
// routes. URLs are /locations/<slug>/ and must not change.
//
// Facts: Coding Media's only office is in Sanganer, Jaipur. No page claims an
// office, client, review or result in another city. Industry details are the
// things buyers in that trade check; no statistics are given.
//
// Rendered by src/pages/LocationPage.jsx and prerendered by
// scripts/prerender-head.mjs. Prices come from services/pricing.js.
import { SERVICE_PRICING, priceLabel, timeLabel } from './services/pricing'
import { LOCATION_CONTENT } from './locationContent'

const s = (title, text) => ({ title, text })

// What every page in a family delivers, and what we always need for a quote.
export const FAMILIES = {
  catalog: {
    name: 'Product catalog design',
    noun: 'catalog',
    pricing: SERVICE_PRICING['industrial-catalogue-design'],
    receive: [
      s('A page plan and one layout', 'Every product gets the same spot for photo, code and details.'),
      s('Photos edited to match', 'Cropped and colour-matched so the range looks consistent.'),
      s('Variant and spec tables', 'Sizes, finishes and packing in tables buyers can quote from.'),
      s('Print file and WhatsApp PDF', 'A print-ready file and a light PDF for sharing.'),
    ],
    quote: ['Your product list, or your last catalog if you have one', 'Product photos (if you have none yet, we will tell you what to shoot)', 'Your logo and brand colours'],
  },
  industrial: {
    name: 'Industrial catalog design',
    noun: 'catalog',
    pricing: SERVICE_PRICING['industrial-catalogue-design'],
    receive: [
      s('Range and model pages', 'An overview per family, then a page for each model.'),
      s('Model comparison tables', 'Ratings, capacities and sizes side by side.'),
      s('Part numbers and drawings', 'Your part numbers and drawings beside each product.'),
      s('Print file and WhatsApp PDF', 'A print file for exhibitions and a PDF dealers can forward.'),
    ],
    quote: ['Your model or part list with the specifications of each', 'Drawings, data sheets or your last catalog', 'Product and factory photos, and your logo'],
  },
  website: {
    name: 'Website development',
    noun: 'website',
    pricing: SERVICE_PRICING['website-development'],
    receive: [
      s('Product and capability pages', 'One page per product family or process.'),
      s('An enquiry flow that qualifies leads', 'A form and WhatsApp button that ask for product, quantity and location.'),
      s('Built for phones', 'Fast on mobile data, for buyers who open WhatsApp links.'),
      s('Ready for Google', 'Page titles, descriptions and a sitemap for Google.'),
    ],
    quote: ['Your product or service list and the pages you want', 'Photos of your products, plant or team, and your logo', 'A website you like, and your domain name if you have one'],
  },
  brochure: {
    name: 'Brochure design',
    noun: 'brochure',
    pricing: SERVICE_PRICING['brochure-design'],
    receive: [
      s('Company and facility pages', 'Your plant, machines and approvals, from your details.'),
      s('Process pages', 'Your steps from raw material to dispatch.'),
      s('Capability tables', 'Size, capacity and materials in clear tables.'),
      s('Print file and WhatsApp PDF', 'A print file for meetings and a PDF to send after calls.'),
    ],
    quote: ['Company details: year started, plant size, machines and approvals', 'Photos of the plant, the process and finished products', 'Your logo and your last brochure if you have one'],
  },
  packaging: {
    name: 'Packaging design',
    noun: 'packaging',
    pricing: SERVICE_PRICING['packaging-design'],
    receive: [
      s('Artwork on your dieline', 'Each pack size designed on the dieline from your printer.'),
      s('One look across the range', 'Variants told apart, one brand look throughout.'),
      s('Pack text in place', 'Required pack details placed from what you send.'),
      s('Print files and mockups', 'Printer-ready files plus mockups for buyers.'),
    ],
    quote: ['Product names, variants and pack sizes', 'The dieline or box size from your printer, if you have it', 'Your logo, brand colours and the text that must appear on the pack'],
  },
}

// One entry per page. include: what goes in the project (Surat uses split);
// quote: extra items we need for this trade; related: service ids to link;
// study: case study slug; brief: how we lay the project out.
const pages = [
  {
    // City hub (content audit, 11 Dec 2026): the catalog keyword belongs to
    // /catalog-designing-services-morbi/, so this page introduces all five
    // Morbi service pages instead of competing with one of them.
    slug: 'morbi', city: 'Morbi', state: 'Gujarat', family: 'catalog', hub: true,
    service: 'Design, Website and Marketing Services', audience: 'tile, sanitaryware and wall clock companies',
    metaTitle: 'Design, Website and Marketing Services in Morbi | Coding Media',
    metaDesc: 'Catalogs, websites, brochures, tile box packaging and digital marketing for Morbi tile, sanitaryware and wall clock companies. Served online from Jaipur.',
    intro: 'Catalogs, websites, brochures, packaging and digital marketing for Morbi tile, sanitaryware and wall clock companies. One team plans all of it and works with you online from our Jaipur studio.',
    hook: 'catalogs, websites, brochures, packaging and marketing',
    include: ['Wall, floor and vitrified tile manufacturers', 'Sanitaryware makers and bathroom brands', 'Wall clock makers and brands', 'Tile traders and merchant exporters'],
    brief: 'Products sold by series, size and box to dealers, and by the container to buyers abroad.',
    quote: [],
    related: ['tile-sanitaryware-catalog-design', 'catalog-design', 'website-development', 'brochure-design', 'packaging-design', 'seo'],
  },
  {
    // City hub (content audit, 11 Dec 2026), as for Morbi above.
    slug: 'kishangarh', city: 'Kishangarh', state: 'Rajasthan', family: 'catalog', hub: true,
    service: 'Design, Website and Marketing Services', audience: 'marble, granite and stone businesses',
    metaTitle: 'Design, Website and Marketing Services in Kishangarh',
    metaDesc: 'Catalogs, websites, brochures, packaging and digital marketing for Kishangarh stone traders, processors and exporters. Served online from Jaipur.',
    intro: 'Catalogs, websites, brochures, packaging and digital marketing for Kishangarh marble, granite and stone businesses. One team plans all of it from our Jaipur studio, about two hours away, and works with you online.',
    hook: 'catalogs, websites, brochures, packaging and marketing',
    include: ['Indian and imported marble traders', 'Granite processors and gang saw units', 'Marble handicraft, temple and CNC carving studios', 'Stone exporters and marble powder units'],
    brief: 'Stone sold slab by slab to architects, builders and buyers in India and abroad.',
    quote: [],
    related: ['catalog-design', 'handicraft-export-catalog-design', 'website-development', 'brochure-design', 'packaging-design', 'seo'],
  },
  {
    slug: 'makrana', city: 'Makrana', state: 'Rajasthan', family: 'catalog', service: 'White Marble Catalog Design', audience: 'white marble suppliers',
    intro: 'Catalogs for Makrana white marble suppliers that separate each quality by tone and pattern, so buyers can compare grades before they ask for samples.',
    hook: 'qualities by tone, pattern and finish',
    include: ['Each quality name with a true-colour photo', 'Tone and pattern notes in the trade names you already use', 'Block or slab sizes, thickness and finish options', 'Photos of finished floors, temples or inlay work, if you have them'],
    quote: ['How many qualities you sell and what you call them', 'Whether handicraft or inlay products go in the same catalog'],
    related: ['catalog-design', 'handicraft-export-catalog-design'],
    brief: 'Separate selections by tone, pattern and finish. Show polished and unpolished samples under consistent lighting and let buyers request a specific lot by reference code.',
  },
  {
    slug: 'jalore', city: 'Jalore', state: 'Rajasthan', family: 'catalog', service: 'Granite Catalog Design', audience: 'granite suppliers',
    intro: 'Granite catalogs for Jalore suppliers and processors, with each colour shown up close and at full size, plus the slab sizes and finishes you supply.',
    hook: 'colours, slab sizes and finishes',
    include: ['The granite name and a close-up of the grain for each colour', 'A wider slab photo that shows how the pattern varies', 'Slab and tile sizes, thickness and edge options', 'Finishes such as polished, flamed, lapato or leather'],
    quote: ['Your full list of colours and which ones you export', 'Whether you sell slabs, tiles, monuments or all three'],
    related: ['catalog-design'],
    brief: 'List granite colors alongside slab sizes and surface finishes. Use a detail image for the grain and a wider view to help buyers judge pattern variation.',
  },
  {
    slug: 'jhalawar', city: 'Jhalawar', state: 'Rajasthan', family: 'catalog', service: 'Kota Stone Catalog Design', audience: 'Kota stone suppliers',
    intro: 'Kota stone catalogs for Jhalawar suppliers, showing each colour, cut size and finish so builders and contractors can order flooring or cladding with fewer calls.',
    hook: 'colours, cut sizes and finishes',
    include: ['Green and brown shades, each with a true-colour photo', 'Standard cut sizes, random slabs and thickness', 'Finishes: natural, polished, leather or lapato', 'Installed photos of floors, steps and outdoor areas'],
    quote: ['Your size list, and whether you take cut-to-size orders', 'Photos of past supplies to projects, if you can share them'],
    related: ['catalog-design'],
    brief: 'Show cut sizes, edge profiles and finishes for each stone range. Add installation photos where available, with separate examples for indoor and outdoor applications.',
  },
  {
    slug: 'khurja', city: 'Khurja', state: 'Uttar Pradesh', family: 'catalog', service: 'Ceramic Tableware Catalog Design', audience: 'ceramic tableware makers',
    intro: 'Tableware catalogs for Khurja pottery makers, with sets, glazes and capacities laid out so hotels, retailers and gift buyers can shortlist pieces quickly.',
    hook: 'sets, glazes, capacities and packing',
    include: ['Collections and dinner sets, with the piece count of each set', 'Glaze colours and finishes, photographed under the same light', 'Capacity and size of mugs, bowls, plates and planters', 'Carton quantity, and custom printing or logo options'],
    quote: ['How many items and sets you want to show', 'Whether the catalog is for retail, hotel or export buyers'],
    related: ['catalog-design', 'handicraft-export-catalog-design'],
    brief: 'Organise mugs, bowls and dinner sets by glaze and collection. Show piece counts, capacities and packing options so retail and hospitality buyers can shortlist complete sets.',
  },
  {
    slug: 'firozabad', city: 'Firozabad', state: 'Uttar Pradesh', family: 'catalog', service: 'Glassware Catalog Design', audience: 'glassware manufacturers',
    intro: 'Glassware catalogs for Firozabad manufacturers, with clear photos that show colour and transparency, and the capacity and carton details wholesale buyers ask for.',
    hook: 'colour, capacity and carton details',
    include: ['Product photos on a light background so the glass reads clearly', 'Capacity, height and diameter for each item', 'Colour and decoration options, such as frosted, cut or printed', 'Pieces per carton and minimum order quantity'],
    quote: ['Your item list, grouped as tumblers, lighting, decor or bangles', 'Whether retail and export buyers need separate catalogs'],
    related: ['catalog-design', 'lighting-catalog-design', 'handicraft-export-catalog-design'],
    brief: 'Use backlit photos to show transparency and colour differences. Include capacity, dimensions and carton quantities so buyers can compare items and place a wholesale enquiry.',
  },
  {
    slug: 'yamunanagar-jagadhri', city: 'Yamunanagar and Jagadhri', state: 'Haryana', family: 'catalog',
    service: 'Product Catalog Design for Plywood and Metalware Suppliers', titleService: 'Plywood and Metalware Catalog Design', metaTitle: 'Plywood and Metalware Catalog Design, Yamunanagar-Jagadhri',
    metaDesc: 'Plywood and metalware catalog design in Yamunanagar and Jagadhri: grades, sheet sizes, gauges and finishes. Print and PDF, ₹959 per page.', audience: 'plywood and metalware suppliers',
    intro: 'Catalogs for Yamunanagar plywood makers and Jagadhri metalware units, with grades, sizes and gauges set out in tables dealers can quote from.',
    hook: 'grades, sheet sizes, gauges and finishes',
    include: ['Plywood grades, thickness range and sheet sizes', 'Core, glue type and any certification you hold', 'Utensils and metalware by capacity, gauge and finish', 'Pack sizes and dealer order quantities'],
    quote: ['Whether plywood and metalware go in one catalog or two', 'The price list format, if dealers get one with the catalog'],
    related: ['catalog-design', 'furniture-catalog-design'],
    brief: 'A plywood catalog can show grades, thickness and sheet sizes. A metalware catalog can group utensils by capacity, gauge and finish with clear pack information.',
  },
  {
    slug: 'tiruppur', city: 'Tiruppur', state: 'Tamil Nadu', family: 'catalog', service: 'Knitwear Catalog Design', audience: 'knitwear manufacturers and exporters',
    intro: 'Knitwear catalogs for Tiruppur manufacturers and exporters, with styles, fabrics, GSM and size charts set out the way brand buyers and sourcing agents read them.',
    hook: 'styles, fabric, GSM and size charts',
    include: ['A style number and flat lay or model photos for each garment', 'Fabric, composition and GSM', 'Size chart and available colours', 'Private label, printing and packing options'],
    quote: ['Your style list and the season or buyer it is for', 'Whether you need a line sheet, a lookbook or a full catalog'],
    related: ['textile-catalog-design', 'catalog-design'],
    brief: 'Show fabric composition, GSM, size charts and colourways beside each garment. Include custom branding and packing options when buyers can specify them.',
  },
  {
    slug: 'surat', city: 'Surat', state: 'Gujarat', family: 'catalog',
    service: 'Catalog Design for Textile and Diamond Businesses', titleService: 'Textile and Diamond Catalog Design', audience: 'textile traders and diamond businesses',
    intro: 'Catalogs for Surat textile traders and diamond businesses, with one layout for fabric ranges and another for stones, so each buyer finds the details they check.',
    hook: 'fabric ranges and diamond catalogs',
    split: [
      { title: 'Textile catalogs', icon: 'FileText', items: ['Swatch photos with design numbers', 'Fabric type, width, GSM and composition', 'Colourways and minimum order per design', 'Sarees, dress materials and suiting kept in their own sections'] },
      { title: 'Diamond catalogs', icon: 'CheckCircle', items: ['Shape, carat range, colour and clarity as you grade them', 'Certificate lab and number, where you supply them', 'Jewellery pieces with metal, weight and item code', 'A private PDF version for trade buyers only'] },
    ],
    quote: ['Which business the catalog is for: textiles, diamonds or both', 'How many designs, stones or pieces go in'],
    related: ['textile-catalog-design', 'catalog-design', 'jewellery-ecommerce-website'],
    study: 'textile-fabric-catalogue-design',
    brief: 'For fabrics, show swatches with width, composition and finish. For diamonds, use a separate layout with cut, carat and grading details provided by the seller.',
  },
  {
    slug: 'ludhiana', city: 'Ludhiana', state: 'Punjab', family: 'catalog', service: 'Hosiery Catalog Design', audience: 'hosiery and knitwear manufacturers',
    intro: 'Hosiery catalogs for Ludhiana manufacturers, with each season’s range sorted by garment and fabric, plus size and colour codes distributors can order by.',
    hook: 'seasonal ranges, sizes and colour codes',
    include: ['Winter and summer ranges in separate sections', 'Article number, fabric and blend for each item', 'Size range and colour codes', 'Box or bundle quantities for distributors'],
    quote: ['How many articles are in the range', 'The trade fair or season launch the catalog is for'],
    related: ['textile-catalog-design', 'catalog-design'],
    brief: 'Build seasonal ranges around garment types and fabrics. Include sizing and colour codes so distributors can refer to the same variant when they request samples or stock details.',
  },
  {
    slug: 'panipat', city: 'Panipat', state: 'Haryana', family: 'catalog', service: 'Home Furnishing Catalog Design', audience: 'home furnishing suppliers',
    intro: 'Home furnishing catalogs for Panipat makers and exporters, with rugs, throws and cushions shown in rooms and up close, and the sizes buyers need beside them.',
    hook: 'room photos, weaves and sizes',
    include: ['A room photo and a texture close-up for each product', 'Weave, material and backing', 'Size options and colourways', 'Export packing and minimum order quantity'],
    quote: ['Your product groups, such as rugs, bath mats, throws or curtains', 'Whether the catalog is for one buyer or your whole range'],
    related: ['textile-catalog-design', 'handicraft-export-catalog-design'],
    study: 'bath-rug-catalogue-design',
    brief: 'Show rugs and furnishings in room settings with weave details and dimensions nearby. Add close-ups of textures and backing so buyers can compare ranges from a PDF.',
  },
  {
    slug: 'bhilwara', city: 'Bhilwara', state: 'Rajasthan', family: 'catalog', service: 'Fabric Catalog Design', audience: 'textile mills and fabric suppliers',
    intro: 'Fabric catalogs for Bhilwara mills and suppliers, with swatches, quality codes and blends laid out so garment makers can ask for the right sample.',
    hook: 'swatches, quality codes and blends',
    include: ['Swatch photos taken under the same light', 'Quality code, blend and composition', 'Width, weight and finish', 'Shade cards for each quality'],
    quote: ['How many qualities and shades you have', 'Whether you also need printed shade cards'],
    related: ['textile-catalog-design'],
    study: 'textile-fabric-catalogue-design',
    brief: 'Give swatches clear material codes and pair them with composition, width and finish. Group comparable fabrics together so buyers can request the right sample.',
  },
  {
    slug: 'varanasi', city: 'Varanasi', state: 'Uttar Pradesh', family: 'catalog', service: 'Saree Catalog Design', audience: 'Banarasi saree businesses',
    intro: 'Saree catalogs for Varanasi weavers and traders, with the drape, border and pallu of each Banarasi design shown clearly and a code buyers can quote.',
    hook: 'drape, border, pallu and design codes',
    include: ['A full drape photo and close-ups of the border and pallu', 'Fabric and weave, such as katan silk, organza or georgette', 'Design code and colour options', 'Blouse piece details and packing'],
    quote: ['How many designs go in this catalog', 'Whether it is for retailers, wholesale buyers or wedding clients'],
    related: ['textile-catalog-design', 'fashion-website'],
    brief: 'Show the full drape, border and pallu for each saree. Use close-ups for brocade detail and product codes so customers can enquire about a specific design.',
  },
  {
    slug: 'bhadohi', city: 'Bhadohi', state: 'Uttar Pradesh', family: 'catalog', service: 'Carpet Catalog Design', audience: 'carpet manufacturers and exporters',
    intro: 'Carpet catalogs for Bhadohi manufacturers and exporters, pairing an overhead view of each rug with a weave close-up and the sizes and construction buyers ask about.',
    hook: 'weave, construction and sizes',
    include: ['An overhead photo and a weave close-up for each design', 'Construction: hand-knotted, tufted, flat weave or others', 'Fibre, pile height and sizes', 'Design code and colourway options'],
    quote: ['How many designs, and which are new this season', 'The buyer or trade fair the catalog is for'],
    related: ['textile-catalog-design', 'handicraft-export-catalog-design'],
    study: 'bath-rug-catalogue-design',
    brief: 'Pair an overhead image with a close-up of the weave. List fibre, available dimensions and pile height or construction details supplied by your team.',
  },
  {
    slug: 'agra', city: 'Agra', state: 'Uttar Pradesh', family: 'catalog', service: 'Footwear Catalog Design', audience: 'footwear manufacturers',
    intro: 'Footwear catalogs for Agra manufacturers, with each model shown from the side, top and sole, and the size run and materials distributors order by.',
    hook: 'models, size runs and materials',
    include: ['Side, top and sole views of each model', 'Upper and sole material', 'Size run and colour codes', 'Pairs per carton and order minimums'],
    quote: ['How many models, and whether men, women and kids are separate', 'Whether you need a domestic and an export version'],
    related: ['catalog-design'],
    brief: 'Show side, sole and upper views for each shoe model. Add size runs, upper materials and colour codes to help distributors request specific samples.',
  },
  {
    slug: 'kanpur', city: 'Kanpur', state: 'Uttar Pradesh', family: 'catalog', service: 'Leather Goods Catalog Design', audience: 'leather goods manufacturers',
    intro: 'Leather goods catalogs for Kanpur manufacturers, with bags, belts and saddlery shown in detail, and the materials, sizes and branding options buyers need.',
    hook: 'materials, sizes and branding options',
    include: ['Close-ups of the leather, stitching and hardware', 'Leather type, finish and lining', 'Dimensions and colour options', 'Logo embossing and private label options'],
    quote: ['Your product groups: bags, belts, wallets, saddlery or safety items', 'Whether your buyers are brands, retailers or importers'],
    related: ['catalog-design'],
    brief: 'Show leather texture, stitching and hardware with detail photography. Give buyers dimensions, material information and options for branding or finishes where available.',
  },
  {
    slug: 'rajkot', city: 'Rajkot', state: 'Gujarat', family: 'industrial', service: 'Machinery Catalog Design', audience: 'machinery and engineering manufacturers',
    intro: 'Machinery catalogs for Rajkot manufacturers, with each machine on its own page and the models compared in one table, ready for dealers and trade fairs.',
    hook: 'machine pages and model tables',
    include: ['One page per machine, with photos and main features', 'A model table with capacity, power and size', 'Optional accessories and spare part numbers', 'Factory, testing and dispatch photos'],
    quote: ['Your model list and the specification sheet for each', 'Whether export buyers need the catalog in another language'],
    related: ['industrial-catalogue-design'],
    study: 'jewellery-machinery-catalogue-design',
    brief: 'Put model capacities and technical specifications in comparable tables. For cast parts, include supplied drawings and material grades so procurement teams can send a precise request.',
  },
  {
    slug: 'jamnagar', city: 'Jamnagar', state: 'Gujarat', family: 'industrial', service: 'Brass Components Catalog Design', audience: 'brass parts manufacturers',
    intro: 'Brass parts catalogs for Jamnagar manufacturers, with fittings sorted by type and thread, drawn to size, and listed with part numbers buyers can order by.',
    hook: 'part numbers, threads and drawings',
    include: ['A part number and a clear photo or drawing of each component', 'Thread type and size, such as BSP, NPT or metric', 'Material grade, finish and plating', 'A dimensions table and packing quantity'],
    quote: ['Your part list, even as a spreadsheet', 'Drawings or samples for parts that have no photos'],
    related: ['industrial-catalogue-design'],
    brief: 'Organise fittings by thread and application. Add dimensional drawings, part numbers and material specifications so buyers can identify the component before requesting a quote.',
  },
  {
    slug: 'coimbatore', city: 'Coimbatore', state: 'Tamil Nadu', family: 'industrial', service: 'Pump Catalog Design', audience: 'pump and motor manufacturers',
    intro: 'Pump catalogs for Coimbatore manufacturers, with models grouped by use and the head, flow and motor ratings dealers check to pick the right pump.',
    hook: 'models, ratings and performance data',
    include: ['Pumps grouped by use: domestic, farm, borewell or industrial', 'Head, flow, power and pipe size for each model', 'Performance curves and sectional drawings you supply', 'Warranty, certification and dealer support details'],
    quote: ['Your model list with rating data', 'Whether you also need a short leaflet for dealers'],
    related: ['industrial-catalogue-design', 'electrical-catalogue-design'],
    brief: 'Present pump models by application and include flow, head and motor ratings. Add performance curves when supplied so dealers can match a model to operating requirements.',
  },
  {
    slug: 'kolhapur', city: 'Kolhapur', state: 'Maharashtra', family: 'brochure', service: 'Foundry Brochure Design', audience: 'foundries and casting suppliers',
    intro: 'Foundry brochures for Kolhapur casting suppliers that explain your metals, part weights and machining, so purchase teams can judge fit before sending drawings.',
    hook: 'casting range, process and quality checks',
    include: ['The metals you cast, such as grey iron or SG iron', 'Part weight range and monthly or yearly capacity', 'Pattern making, moulding, machining and testing steps', 'Industries you supply and sample parts'],
    quote: ['Plant photos and the list of machines you run', 'The approvals and test equipment to mention'],
    related: ['brochure-design', 'company-profile-design'],
    brief: 'Describe casting processes, materials and the part sizes your plant handles. Use production and inspection photos to help procurement teams assess your capabilities before sharing drawings.',
  },
  {
    slug: 'belagavi', city: 'Belagavi', state: 'Karnataka', family: 'brochure', service: 'Foundry Company Profile Design', audience: 'foundries and engineering suppliers',
    pricingId: 'company-profile-design', noun: 'company profile',
    intro: 'Company profiles for Belagavi foundries and engineering units that set out what you cast and machine, your plant and your quality checks for new buyers.',
    hook: 'plant, process and capabilities',
    include: ['Company history, plant area and team size', 'The castings and machined parts you supply, with photos', 'Machines, capacities and inspection equipment', 'Customers or industries you serve, where you can name them'],
    quote: ['Your current profile or presentation, however old', 'Whether you need print, a PDF or both'],
    related: ['company-profile-design', 'brochure-design'],
    brief: 'Explain which parts you cast and which machining or inspection services you handle. A process overview and representative parts help buyers choose what to discuss in a first call.',
  },
  {
    slug: 'aligarh', city: 'Aligarh', state: 'Uttar Pradesh', family: 'industrial', service: 'Locks and Hardware Catalog Design', audience: 'lock and hardware manufacturers',
    intro: 'Lock and hardware catalogs for Aligarh manufacturers, with every model coded and sized, and the finishes and fittings laid out for distributors.',
    hook: 'model numbers, sizes and finishes',
    include: ['A model number and photo for each lock or fitting', 'Size, lever or key type and material', 'Finish options such as brass, chrome or antique', 'Fitting diagrams and pack quantities'],
    quote: ['Your model list and current price list format', 'Product photos, or samples for a photo shoot'],
    related: ['industrial-catalogue-design', 'catalog-design'],
    brief: 'Sort locks by application and show dimensions, finishes and compatible fittings. Add model numbers and installation diagrams where supplied to make distributor enquiries easier.',
  },
  {
    slug: 'jalandhar', city: 'Jalandhar', state: 'Punjab', family: 'catalog', service: 'Sports Goods Catalog Design', audience: 'sports goods manufacturers',
    intro: 'Sports goods catalogs for Jalandhar manufacturers, with balls, protective gear and equipment grouped by sport and level, plus the sizes dealers order by.',
    hook: 'products by sport, size and level',
    include: ['Products grouped by sport and playing level', 'Size, weight and material for each item', 'Article codes and colour options', 'Team, club and private label options'],
    quote: ['The sports and product groups to cover', 'Whether you sell to dealers, schools or export buyers'],
    related: ['catalog-design'],
    brief: 'For sporting ranges, show sizes and intended use. For hand tools, use separate product tables with working dimensions, materials and pack details for wholesale buyers.',
  },
  {
    slug: 'pune-pimpri-chinchwad', city: 'Pune and Pimpri-Chinchwad', state: 'Maharashtra', family: 'website', service: 'Auto Component Website Design', audience: 'automotive component suppliers',
    intro: 'Websites for auto component makers in Pune and Pimpri-Chinchwad that show your parts, processes and quality systems to OEM and tier-one buyers.',
    hook: 'parts, processes and quality pages',
    include: ['Pages for each part family, with materials and applications', 'Machining, pressing or casting capabilities and your machine list', 'Quality certifications and inspection equipment', 'An RFQ form that asks for drawings, volumes and timelines'],
    quote: ['Your part families and the processes you run', 'The certificates and customer types you can mention'],
    related: ['website-development', 'catalog-website'],
    brief: 'Give procurement teams a view of processes, machine capacity and quality checks. Add an enquiry page that prompts buyers to share part requirements and expected volumes.',
  },
  {
    slug: 'chennai', city: 'Chennai', state: 'Tamil Nadu', family: 'website', service: 'Automotive Supplier Website Design', audience: 'vehicle component manufacturers',
    intro: 'Websites for Chennai automotive suppliers, with a page for each component family and a clear route for sourcing teams who are qualifying new vendors.',
    hook: 'component pages and supplier details',
    include: ['A page for each component family and the vehicles it goes into', 'Plant locations, capacity and production lines', 'Quality approvals and test facilities', 'A supplier details page and an RFQ form'],
    quote: ['Your component list and plant photos', 'Whether you need pages in more than one language'],
    related: ['website-development', 'custom-website'],
    brief: 'Give each component family its own section with applications and production capabilities. Use manufacturing imagery and an enquiry route for sourcing teams looking to qualify suppliers.',
  },
  {
    slug: 'jamshedpur', city: 'Jamshedpur', state: 'Jharkhand', family: 'industrial', service: 'Steel Product Catalog Design', audience: 'steel suppliers and fabricators',
    intro: 'Steel product catalogs for Jamshedpur suppliers and fabricators, with each product listed by grade and section, and weight tables buyers can work from.',
    hook: 'grades, sections and weight tables',
    include: ['Products grouped by type: plates, sections, pipes or fabricated items', 'Grade, standard and size range', 'Weight per metre or per piece', 'Fabrication capability and project photos'],
    quote: ['Your product and grade list', 'The weight tables or data sheets you already use'],
    related: ['industrial-catalogue-design'],
    study: 'steel-fabrication-catalogue-design',
    brief: 'Present steel products by grade and section, with dimensions and weight tables where supplied. Give procurement teams a clear way to ask for a particular grade or quantity.',
  },
  {
    slug: 'bhilai', city: 'Bhilai', state: 'Chhattisgarh', family: 'industrial', service: 'Structural Steel Catalog Design', audience: 'structural steel and engineering suppliers',
    intro: 'Structural steel catalogs for Bhilai suppliers, with channels, angles and beams grouped by profile and the section data engineers check before they order.',
    hook: 'profiles, section data and lengths',
    include: ['Profiles: channels, angles, beams, flats and rails', 'Cross-section drawings with dimensions', 'Section weight, length and tolerance tables', 'The grades and standards you supply to'],
    quote: ['Your section list with dimensions and weights', 'Whether you also fabricate, and photos of that work'],
    related: ['industrial-catalogue-design'],
    study: 'steel-fabrication-catalogue-design',
    brief: 'Group channels, angles and sections by profile. Pair cross-section drawings with lengths and tolerances supplied by your team so buyers can identify the material their project requires.',
  },
  {
    slug: 'rourkela', city: 'Rourkela', state: 'Odisha', family: 'website', service: 'Steel Products Website Design', audience: 'steel plate, coil and pipe suppliers',
    intro: 'Websites for Rourkela steel suppliers that list plates, coils and pipes by grade and size, and take enquiries with cut sizes and quantities.',
    hook: 'grade and size pages with enquiry forms',
    include: ['Product pages by material, grade and thickness', 'Supply formats: plates, coils, sheets or pipes', 'Cutting, processing and delivery services', 'An enquiry form for size, grade and quantity'],
    quote: ['Your product and grade list', 'The areas you deliver to, and stockyard photos'],
    related: ['website-development', 'catalog-website'],
    brief: 'Structure product pages around material, thickness, grade and supply format. Let buyers describe their cut sizes or order requirements when they submit an enquiry.',
  },
  {
    slug: 'jaipur', city: 'Jaipur', state: 'Rajasthan', family: 'catalog', service: 'Jewellery Catalog Design', audience: 'gemstone and jewellery businesses',
    intro: 'Jewellery catalogs for Jaipur makers and gemstone dealers, with clean product photos, item codes, and the metal and stone details buyers here and abroad ask for.',
    hook: 'item codes, metal and stone details',
    include: ['Clean photos of each piece on a plain background', 'Item code, metal, purity and weight', 'Gemstone type, cut and size', 'Collection pages that work as a lookbook'],
    quote: ['How many pieces and collections you have', 'Whether you need a wholesale catalog, a retail lookbook or both'],
    related: ['catalog-design', 'jewellery-ecommerce-website'],
    brief: 'Pair clean product photography with gemstone details, metal options and item codes. A collection lookbook can show the pieces together while a wholesale catalog makes individual products easy to request.',
  },
  {
    slug: 'jodhpur', city: 'Jodhpur', state: 'Rajasthan', family: 'catalog', service: 'Furniture Catalog Design', audience: 'furniture makers and handicraft exporters',
    intro: 'Furniture catalogs for Jodhpur makers and exporters, with each piece shown in a room and up close, and the size, wood and finish options buyers ask for.',
    hook: 'room photos, sizes, woods and finishes',
    include: ['A room photo and detail shots of each piece', 'Item code, dimensions and CBM', 'Wood, metal or other materials, and finish options', 'Packing details for export containers'],
    quote: ['How many pieces and categories you have', 'Whether the catalog is for a trade fair or a buyer meeting'],
    related: ['furniture-catalog-design', 'handicraft-export-catalog-design'],
    brief: 'Show each piece in a room and from angles that reveal its construction. Include dimensions, materials and finish options for wholesale buyers planning a collection.',
  },
  {
    slug: 'saharanpur', city: 'Saharanpur', state: 'Uttar Pradesh', family: 'catalog', service: 'Woodcraft Catalog Design', audience: 'woodcraft and furniture makers',
    intro: 'Woodcraft catalogs for Saharanpur makers, with close-ups of carving and joinery, and the wood, finish and size details buyers compare across a range.',
    hook: 'carving detail, woods and sizes',
    include: ['Close-ups of carving, inlay and joinery', 'Wood type, finish and dimensions', 'The custom sizes and finishes you accept', 'Item codes and packing details'],
    quote: ['Your product groups: furniture, boxes, decor or gifts', 'Whether the catalog needs export price columns'],
    related: ['handicraft-export-catalog-design', 'furniture-catalog-design'],
    brief: 'Use close-up photography to show carving and joinery. List timber, finish, dimensions and available customisations so buyers can compare pieces across a collection.',
  },
  {
    slug: 'moradabad', city: 'Moradabad', state: 'Uttar Pradesh', family: 'catalog', service: 'Metal Decor Catalog Design', audience: 'metalware and decor exporters',
    intro: 'Metal decor catalogs for Moradabad exporters, with serveware and decor grouped by material and finish, shown to scale, with the packing details buyers plan with.',
    hook: 'materials, finishes and packing details',
    include: ['Photos that show scale, and close-ups of the finish', 'Material: brass, aluminium, iron or steel', 'Finish and colour options', 'Sets, and inner and master carton packing'],
    quote: ['Your item list and photos, or samples to shoot', 'The buyer or trade fair the catalog is for'],
    related: ['handicraft-export-catalog-design', 'catalog-design'],
    brief: 'Group serveware and home decor by material and finish. Show scale alongside close-ups and include packing details or coordinated set options for export buyers.',
  },
  {
    slug: 'meerut', city: 'Meerut', state: 'Uttar Pradesh', family: 'catalog', service: 'Cricket Equipment Catalog Design', audience: 'cricket and sports goods manufacturers',
    intro: 'Cricket equipment catalogs for Meerut manufacturers, with bats, balls and protective gear grouped by type and grade, plus the weights and sizes dealers order by.',
    hook: 'bats, balls and gear by grade',
    include: ['Bats by willow grade, with profile photos and weights', 'Balls by type and match level', 'Pads, gloves and guards by size', 'Article codes and team or club options'],
    quote: ['Your product list and the grade names you use', 'Whether dealers get a price list with the catalog'],
    related: ['catalog-design'],
    brief: 'Organise products by equipment type and playing level. Show bat profiles, weights and size ranges, with part codes for dealers who want to build a mixed order.',
  },
  {
    slug: 'kannauj', city: 'Kannauj', state: 'Uttar Pradesh', family: 'packaging', service: 'Attar Packaging Design', audience: 'attar and fragrance brands',
    intro: 'Attar packaging for Kannauj perfumers, with bottle labels and cartons that tell fragrances apart and carry the details customers and stockists look for.',
    hook: 'bottle labels, cartons and gift boxes',
    include: ['Label and carton design for each bottle size', 'A colour or pattern system for each fragrance family', 'Gift box and combo pack designs', 'Space for net quantity, batch and dates'],
    quote: ['Fragrance names, bottle sizes and photos of the bottles', 'The dieline or box sizes from your printer'],
    related: ['packaging-design', 'label-design', 'cosmetics-packaging-design'],
    brief: 'Build a label system that distinguishes fragrance families across bottle and carton sizes. Keep names and variants legible and use the product information your team provides.',
  },
  {
    slug: 'sivakasi', city: 'Sivakasi', state: 'Tamil Nadu', family: 'website', service: 'Printing Company Website Design', audience: 'printing and packaging businesses',
    intro: 'Websites for Sivakasi printers that show your work by product and finish, and take quote requests with the size, paper and quantity already filled in.',
    hook: 'print samples and quote forms',
    include: ['A page for each product: labels, cartons, calendars or notebooks', 'Machines, finishes and in-house processes', 'A gallery of print samples you are free to show', 'A quote form for size, paper, quantity and finish'],
    quote: ['The products you print and the machines you run', 'Photos of finished jobs you can show'],
    related: ['website-development', 'catalog-website'],
    brief: 'Show print samples by format and finish. Invite quotation requests with fields for print dimensions, stock, quantity and finishing requirements.',
  },
  {
    slug: 'noida-greater-noida', city: 'Noida and Greater Noida', state: 'Uttar Pradesh', family: 'website', service: 'Electronics Manufacturer Website Design', metaTitle: 'Electronics Website Design in Noida and Greater Noida',
    metaDesc: 'Electronics manufacturer website design in Noida and Greater Noida: product families, capabilities and data sheets. Sites from ₹24,000.', audience: 'electronics manufacturers',
    intro: 'Websites for electronics makers in Noida and Greater Noida, with product families, assembly capabilities and data sheets that distributors and OEM buyers can find.',
    hook: 'product families, capabilities and data sheets',
    include: ['Product family pages with specs and data sheet downloads', 'SMT, assembly and testing capabilities', 'The certifications and compliance marks you hold', 'Separate enquiry routes for distributors and OEM buyers'],
    quote: ['Your product list and data sheets', 'Whether you sell under your own brand, make for others, or both'],
    related: ['website-development', 'catalog-website'],
    brief: 'Present device families, assembly capabilities and technical documents where available. Give distributors and procurement teams separate links to the information needed to send an enquiry.',
  },
  {
    slug: 'sriperumbudur', city: 'Sriperumbudur', state: 'Tamil Nadu', family: 'brochure', service: 'Electronics Manufacturing Brochure Design', audience: 'electronics assembly suppliers',
    intro: 'Brochures for Sriperumbudur electronics suppliers that explain your assembly lines, testing and product categories to buyers who are assessing new vendors.',
    hook: 'lines, testing and product categories',
    include: ['Assembly and SMT lines, with line photos', 'Testing and quality steps', 'Product categories and the industries you supply', 'Certifications and plant capacity'],
    quote: ['Plant and line photos', 'Capacity figures and the certificates to mention'],
    related: ['brochure-design', 'company-profile-design'],
    brief: 'Explain the assembly and testing processes your facility handles. Include line photos and supported product categories so buyers can assess fit before sharing technical requirements.',
  },
  {
    slug: 'hyderabad', city: 'Hyderabad', state: 'Telangana', family: 'website', service: 'Pharma Company Website Design', audience: 'pharmaceutical manufacturers',
    intro: 'Websites for Hyderabad pharma companies that set out your product range, facilities and approvals for partners and distributors, using details your team has approved.',
    hook: 'products, facilities and approvals',
    include: ['Product pages by division or therapy area', 'Facility pages with company-approved details', 'The approvals and certifications you can publish', 'Contact routes for partners, distributors and job seekers'],
    quote: ['Your product list, and which details you can publish', 'Facility photos approved by your team'],
    related: ['website-development', 'pharma-brochure-design'],
    study: 'pharma-packaging-brochure-design',
    brief: 'Organise product information by business division and manufacturing capability. Use company-approved facility details and documentation, with a business contact route for partners.',
  },
  {
    slug: 'baddi', city: 'Baddi', state: 'Himachal Pradesh', family: 'brochure', service: 'Pharma Brochure Design', audience: 'pharmaceutical manufacturers',
    pricingId: 'pharma-brochure-design',
    intro: 'Pharma brochures for Baddi manufacturers that set out dosage forms, capacities and approvals for companies looking for a third-party or contract partner.',
    hook: 'dosage forms, capacities and approvals',
    include: ['Dosage forms: tablets, capsules, liquids or ointments', 'Production and packing capacity', 'The approvals and certifications you hold', 'Product list for third-party manufacturing'],
    quote: ['Your product list and dosage forms', 'Plant photos and the approvals you can publish'],
    related: ['pharma-brochure-design', 'brochure-design'],
    study: 'pharma-packaging-brochure-design',
    brief: 'Outline dosage forms, packaging capabilities and production lines using company-approved information. Build a brochure that a manufacturer can share when discussing contract production.',
  },
  {
    slug: 'bharuch-ankleshwar', city: 'Bharuch and Ankleshwar', state: 'Gujarat', family: 'website', service: 'Chemical Company Website Design', audience: 'industrial chemical suppliers',
    intro: 'Websites for chemical companies in Bharuch and Ankleshwar, with products grouped by use, data sheets on request, and an enquiry form for grade and quantity.',
    hook: 'product pages, data sheets and enquiry forms',
    include: ['Product pages with CAS number, grade and uses', 'TDS and SDS downloads, or a button to request them', 'Industries served and packing options', 'An enquiry form for grade, quantity and destination'],
    quote: ['Your product list with CAS numbers', 'Which documents can be public and which are on request'],
    related: ['website-development', 'chemical-quotation-agent'],
    brief: 'Group products by application and give procurement teams access to company-approved specifications and safety data sheets where available. Add an enquiry form for grade and quantity requests.',
  },
  {
    slug: 'nashik', city: 'Nashik', state: 'Maharashtra', family: 'website', service: 'Grape Exporter Website Design', audience: 'grape growers and exporters',
    intro: 'Websites for Nashik grape growers and exporters that show varieties, pack formats and season dates, with a trade enquiry route for importers.',
    hook: 'varieties, packs and season dates',
    include: ['Variety pages with photos and berry size', 'Pack formats and carton weights', 'Season calendar and the markets you ship to', 'Packhouse, cold chain and certification details'],
    quote: ['The varieties you grow or export', 'Packhouse photos and certificates'],
    related: ['website-development'],
    brief: 'Show varieties, pack formats and seasonal availability supplied by your team. Include packhouse photos and a trade enquiry route for buyers looking to discuss shipments.',
  },
  {
    slug: 'guntur', city: 'Guntur', state: 'Andhra Pradesh', family: 'packaging', service: 'Chilli Packaging Design', audience: 'chilli traders and spice brands',
    intro: 'Chilli packaging for Guntur traders and spice brands, with pouches, bags and cartons that tell varieties and pack sizes apart on a crowded shelf.',
    hook: 'pouches, bags and cartons by variety',
    include: ['Pouch designs for whole chilli and powder', 'Variety name and heat level that are easy to spot', 'Bulk bag and carton artwork for trade buyers', 'Space for weight, batch, dates and FSSAI details'],
    quote: ['Your varieties, forms and pack sizes', 'Pouch or bag sizes from your printer'],
    related: ['packaging-design', 'label-design'],
    brief: 'Distinguish whole chillies, powder and other formats through a clear pack hierarchy. Make variety, pack size and supplied product information easy to find across the range.',
  },
  {
    slug: 'ratnagiri-sindhudurg', city: 'Ratnagiri and Sindhudurg', state: 'Maharashtra', family: 'packaging', service: 'Mango Packaging Design', audience: 'mango growers and sellers',
    intro: 'Mango packaging for Ratnagiri and Sindhudurg growers, with cartons and gift boxes that show the fruit, grade and pack count, and space for batch details.',
    hook: 'cartons and gift boxes by grade',
    include: ['Carton artwork for each grade and pack count', 'Gift box designs for festive and corporate orders', 'Labels or stickers with origin and grower details', 'Space for weight, batch and harvest date'],
    quote: ['Carton sizes and pack counts', 'Whether you sell direct, to retailers or for export'],
    related: ['packaging-design', 'label-design'],
    brief: 'Design carton artwork around fruit grades, pack counts and seasonal gift ranges. Leave space for the harvest, batch and shipping information supplied by your business.',
  },
  {
    slug: 'chittoor', city: 'Chittoor', state: 'Andhra Pradesh', family: 'catalog', service: 'Fruit Pulp Catalog Design', audience: 'mango and fruit pulp processors',
    intro: 'Product catalogs for Chittoor fruit pulp processors, with each pulp variety, pack format and specification set out for food companies and importers.',
    hook: 'pulp varieties, packs and specifications',
    include: ['Pulp varieties, such as Totapuri and Alphonso', 'Brix, acidity and the other specifications you supply', 'Pack formats: cans, aseptic bags or drums', 'Storage, shelf life and certification details'],
    quote: ['Your product list with specification sheets', 'Plant photos and certificates'],
    related: ['catalog-design'],
    brief: 'Show pulp varieties and packaging formats, with specifications and storage details supplied by your team. Help food manufacturers request samples by product and pack size.',
  },
  {
    slug: 'namakkal', city: 'Namakkal', state: 'Tamil Nadu', family: 'website', service: 'Poultry Supplier Website Design', audience: 'egg suppliers and poultry businesses',
    intro: 'Websites for Namakkal egg and poultry suppliers that show grades, tray and carton formats and supply areas, with a form for wholesale enquiries.',
    hook: 'egg grades, packs and supply areas',
    include: ['Egg grades and sizes', 'Tray, carton and bulk pack formats', 'Farms, cold storage and the areas you supply', 'A wholesale form for quantity, destination and frequency'],
    quote: ['The products and grades you supply', 'Farm and packing photos'],
    related: ['website-development'],
    brief: 'Show egg grades, tray or carton formats and supply areas. Give wholesale buyers an enquiry route that captures quantity, delivery destination and order frequency.',
  },
]

// Separate local service pages that exist for a location
// (src/data/services/morbi.js and kishangarh.js, 10 Dec 2026).
// One line per local service, shown on the city hub page.
export const LOCAL_SERVICE_LINES = {
  'morbi-catalog-design': 'Tile and sanitaryware catalogs grouped by series, size and finish, as a print file and a WhatsApp PDF.',
  'morbi-website-development': 'Websites with series pages, catalog downloads and a WhatsApp button for dealers and exporters.',
  'morbi-brochure-design': 'Company profiles, launch leaflets and trade fair brochures.',
  'morbi-digital-marketing': 'SEO, Google Business Profile, social media and Google Ads for tile and ceramic companies.',
  'morbi-packaging-design': "Tile box, sanitaryware carton and wall clock box artwork on your printer's dieline.",
  'kishangarh-catalog-design': 'Marble and granite catalogs with slab photos, veining close-ups and stone codes.',
  'kishangarh-website-development': 'Websites with stone galleries, slab enquiries and a WhatsApp button.',
  'kishangarh-brochure-design': 'Company profiles, stone range brochures and trade fair leaflets.',
  'kishangarh-digital-marketing': 'SEO, Google Business Profile, slab videos and Google Ads for stone businesses.',
  'kishangarh-packaging-design': 'Handicraft gift boxes, export crate labels, slab stickers and powder bag artwork.',
}

export const LOCAL_SERVICES = {
  morbi: ['morbi-catalog-design', 'morbi-website-development', 'morbi-brochure-design', 'morbi-digital-marketing', 'morbi-packaging-design'],
  kishangarh: ['kishangarh-catalog-design', 'kishangarh-website-development', 'kishangarh-brochure-design', 'kishangarh-digital-marketing', 'kishangarh-packaging-design'],
}

const TAIL = {
  catalog: 'Print and PDF, ₹959 per page.',
  industrial: 'Print and PDF, ₹959 per page.',
  website: 'Sites from ₹24,000.',
  brochure: 'Print file and PDF.',
  packaging: 'From ₹4,000 per product.',
}

export const LOCATION_PAGES = pages.map((p) => {
  const fam = FAMILIES[p.family]
  const pricing = p.pricingId ? SERVICE_PRICING[p.pricingId] : fam.pricing
  const titleCore = `${p.titleService || p.service} in ${p.city}`
  return {
    ...p,
    noun: p.noun || fam.noun,
    path: `/locations/${p.slug}/`,
    title: p.metaTitle || (titleCore.length <= 45 ? `${titleCore} | Coding Media` : titleCore),
    description: p.metaDesc || `${p.titleService || p.service} in ${p.city} for ${p.audience}: ${p.hook}. ${TAIL[p.family]}`,
    price: priceLabel(pricing),
    time: timeLabel(pricing),
    localServices: LOCAL_SERVICES[p.slug] || [],
  }
})

// Titles of the case studies linked above (src/data/projects.js), kept here
// so the location chunk does not load the full project data.
export const CASE_STUDY_TITLES = {
  'pharma-packaging-brochure-design': 'Pharma Packaging Brochure Design for Helium Foils',
  'steel-fabrication-catalogue-design': 'Steel Fabrication Catalog Design for Aditya Enterprises',
  'jewellery-machinery-catalogue-design': 'Jewellery Machinery Catalog Design for AS Technology',
  'textile-fabric-catalogue-design': 'Textile Fabric Catalog Design for Maral Overseas',
  'bath-rug-catalogue-design': 'Bath Rug Catalog Design for Tri6',
}

// Page-specific FAQs (SEO skill audit, 10 Dec 2026): real buyer questions for
// each trade, so no two location pages share the same body copy. Shown on the
// page and used for its FAQPage JSON-LD (scripts/prerender-head.mjs).
const q = (question, answer) => ({ q: question, a: answer })
const BASE_FAQS = {
  morbi: [
    q('Which service should a Morbi tile company start with?', 'Dealers and export buyers usually ask for a catalog first, so many companies start there. A website with the same series and a downloadable PDF can come next, then Google Business Profile and ads once the site is live. We can quote for one service or several together.'),
    q('Can one team handle the catalog, website and packaging?', 'Yes. The catalog, website, brochures and boxes use the same photos, series names and brand colours, so dealers see one range. You deal with one contact on WhatsApp for all of it.'),
    q('Do you have an office in Morbi?', 'No. Our only office is in Sanganer, Jaipur. Morbi companies work with us over WhatsApp, phone, video calls and email, and the final files reach you the same way.'),
  ],
  kishangarh: [
    q('Which service should a Kishangarh marble business start with?', 'Architects and buyers often ask for a stone catalog or stock PDF after a visit, so many traders start there. A website with the same stone pages and a Google Business Profile then helps buyers find you before they come to the market.'),
    q('Can one team handle the catalog, website and packaging?', 'Yes. The catalog, website, brochures and gift boxes use the same stone photos, names and brand colours, so buyers see one range. You deal with one contact on WhatsApp for all of it.'),
    q('Do you have an office in Kishangarh?', 'No. Our office is in Sanganer, Jaipur, about two hours away on NH-48. Kishangarh businesses work with us over WhatsApp, phone, video calls and email. If you would like to meet in person, say so when you enquire.'),
  ],
  makrana: [
    q('How do buyers compare Makrana marble grades in a catalog?', 'We put the qualities side by side with the same crop and lighting, and label each one with the trade name you already use. A short note on tone, veining and typical use helps a buyer shortlist before asking for a sample.'),
    q('Can temple and inlay work go in the same catalog?', 'Yes. We keep slabs and tiles in the first part and give temple, murti or inlay work its own section with project photos, so stone buyers and craft buyers each find their part quickly.'),
  ],
  jalore: [
    q('Which details matter most in a granite catalog?', 'Buyers want the colour name, a close-up of the grain, a wider slab view, sizes, thickness and finish. If you export, add the sizes you cut for each market and whether you supply slabs, tiles or cut-to-size work.'),
    q('Do you design separate catalogs for domestic and export granite?', 'We can. Many suppliers use one catalog with all colours and a short export edition with only the colours, sizes and finishes that overseas buyers order. Both come from the same files, so updates stay simple.'),
  ],
  jhalawar: [
    q('What should a Kota stone catalog show?', 'Show each shade, the standard cut sizes, thickness, edge options and finishes, and installed photos. Contractors want to see how the stone looks on a floor or a staircase, not just a single sample.'),
    q('Can you include a size and rate sheet?', 'Yes. We add a sheet with sizes and thickness that your team can update. Rates change often, so many suppliers keep them on a separate page and send it with the catalog only when a buyer asks.'),
  ],
  khurja: [
    q('How should ceramic tableware be photographed for a catalog?', 'Shoot each piece on a plain background with the same light, then one styled photo for each set. Show the glaze up close, because buyers compare finish and colour more than shape when they shortlist.'),
    q('Can hotels and retailers use the same catalog?', 'Usually yes. We list every item with capacity, size and carton quantity, then mark which items come as hotel sets or gift sets. If the order sizes are very different, a short hotel edition works better.'),
  ],
  firozabad: [
    q('How do you make glass look clear in catalog photos?', 'Glass needs backlight or a light background, not a flat white sweep. We ask for photos shot that way, or tell your photographer what to do, then clean up reflections so colour and clarity read clearly in print and PDF.'),
    q('What details do wholesale glassware buyers ask for?', 'They ask for capacity, height, diameter, colour options, pieces per carton and the minimum order. We put these in one table per range so a buyer can compare items without calling.'),
  ],
  'yamunanagar-jagadhri': [
    q('Should plywood and utensils be in one catalog?', 'Only if the same dealers buy both. If your plywood and metalware go to different buyers, two short catalogs from one design system work better, and each sales team sends only the products its buyers need.'),
    q('What goes in a plywood catalog page?', 'The grade, core and glue type, thickness range, sheet sizes and any certification you hold, with a photo of the face and edge. A comparison table lets dealers pick the right grade for furniture, doors or shuttering.'),
  ],
  tiruppur: [
    q('What is the difference between a line sheet and a knitwear catalog?', 'A line sheet is a short list of styles with photos, fabric, GSM, sizes and prices for one buyer or season. A catalog covers your full range and company details. Many exporters need both, and we design them to match.'),
    q('Can you add private label and packing options?', 'Yes. We add a page that shows label, print and packing options, such as polybags, hang tags and carton marks, using the options you offer. This helps brand buyers see what you can do before they send a tech pack.'),
  ],
  surat: [
    q('Why keep textile and diamond catalogs separate?', 'The buyers are different and check different details. Fabric buyers look at swatches, width and composition, while diamond buyers look at shape, carat, colour, clarity and certificates. Separate layouts keep each catalog short and easy to read.'),
    q('Can a diamond catalog be kept private?', 'Yes. We can make a trade-only PDF that you send to known buyers, and a lighter public version without stone details or prices. Both use the same design so your brand looks the same.'),
  ],
  jamshedpur: [
    q('Should a steel catalog include weight tables?', 'Yes, if you supply them. Buyers use weight per metre or per piece to estimate cost and transport, so a clear table saves them a call. We set your existing tables in a readable layout and do not calculate new figures.'),
    q('Can fabrication work go in the same catalog as stock products?', 'Yes. We put stock products first, grouped by type and grade, and fabrication in its own section with project photos and the work you take on.'),
  ],
  bhilai: [
    q('How should structural sections be shown in a catalog?', 'Each profile gets a cross-section drawing with its dimensions, followed by a table of sizes, weight per metre and standard lengths. Engineers read the drawing and table together, so they sit on the same page.'),
    q('Can you redraw section drawings for print?', 'Yes. We redraw simple profile drawings from your data sheets so they print sharply at any size. The figures come only from the data you send.'),
  ],
  ludhiana: [
    q('When should a hosiery catalog be ready?', 'Ideally a few weeks before your season starts or before a trade fair, so distributors can book orders early. If you send the article list and photos on time, a simple catalog can be ready from one week.'),
    q('How do distributors order from a hosiery catalog?', 'They quote the article number, size and colour code. We make those codes large and consistent on every page, so an order on WhatsApp matches the catalog exactly.'),
  ],
  panipat: [
    q('Do home furnishing buyers prefer room photos or flat photos?', 'Both. A room photo shows how the product looks in use, and a flat or close-up photo shows weave, texture and colour. We pair them on the same page so buyers do not have to switch between files.'),
    q('Can you make a catalog for one importer?', 'Yes. Many exporters make a short catalog for each buyer meeting with only the designs that buyer asked about. We build it from your full range so new editions take less time.'),
  ],
  bhilwara: [
    q('What should a fabric catalog include?', 'Swatch photos, quality codes, composition, width, weight and finish, grouped by fabric type. Garment makers use the quality code to ask for samples, so it must match your mill records exactly.'),
    q('Can you design printed shade cards too?', 'Yes. We design shade cards with swatch windows and quality details, sized for your printer. The digital catalog then shows the same shades, so buyers see one consistent range.'),
  ],
  varanasi: [
    q('How should a Banarasi saree be shown in a catalog?', 'Show the full drape first, then close-ups of the border, pallu and body motifs. Buyers judge a Banarasi by its weave detail, so the close-ups matter as much as the full photo.'),
    q('Can wedding buyers order from a WhatsApp PDF?', 'Yes. Each design gets a code printed large on the page, so a buyer can send a screenshot or the code on WhatsApp and your team knows exactly which saree they mean.'),
  ],
  bhadohi: [
    q('What details do carpet importers check in a catalog?', 'They check construction, fibre, pile height, available sizes and colourways, and they want a top view and a weave close-up of each design. Design codes help them refer to a rug in later emails.'),
    q('Can the catalog show custom size and colour options?', 'Yes. We add a page that explains which designs you can make in custom sizes and colours, and what the buyer needs to send, such as a size list or colour references.'),
  ],
  agra: [
    q('How many photos does each shoe model need?', 'Three views work well: side, top and sole. For formal shoes, a close-up of the stitching or leather also helps. We arrange them in the same order on every page so buyers can compare models.'),
    q('Should a footwear catalog show prices?', 'Many manufacturers keep prices on a separate sheet, because they change by season and by buyer. The catalog stays the same while the price list is updated and sent with it.'),
  ],
  kanpur: [
    q('What makes a leather goods catalog useful to buyers?', 'Clear close-ups of leather, stitching and hardware, plus dimensions, colours and lining details. Importers also want to know what you can customise, such as logo embossing, colours or packing.'),
    q('Can saddlery and bags go in one catalog?', 'They can, in separate sections. Saddlery buyers and fashion buyers rarely overlap, so many companies make two editions from one design system and send each buyer only their section.'),
  ],
  rajkot: [
    q('What goes in a machinery catalog page?', 'A clear machine photo, the main features, and a specification table with capacity, motor power, size and weight. If you have several models, a comparison table helps dealers pick the right one for a customer.'),
    q('Can you redraw technical drawings for the catalog?', 'Yes. We can clean up or redraw simple dimension drawings from the files or sketches you supply, so they print clearly. Detailed engineering drawings stay as you provide them.'),
  ],
  jamnagar: [
    q('How do you organise hundreds of brass parts in one catalog?', 'We group parts by type and application, then by thread or size, with a part number on every item. An index at the front lets buyers jump to the right section, and the PDF can be searched by part number.'),
    q('Do I need photos of every brass part?', 'Not always. Similar parts can share one photo with a dimension drawing and a table of sizes. We will tell you which parts need their own photo after we see your list.'),
  ],
  coimbatore: [
    q('Should a pump catalog include performance curves?', 'Yes, if you have them. Dealers and engineers use the curve to match a pump to the required head and flow. We place the curve beside the model table so both can be read together.'),
    q('How do you group pump models?', 'By use first, such as domestic, farm, borewell or industrial, then by rating. This matches how dealers search when a customer describes the job the pump must do.'),
  ],
  kolhapur: [
    q('What should a foundry brochure tell a buyer?', 'Which metals you cast, the part weight range, your capacity, the machining and testing you do in-house, and the industries you supply. Buyers use this to decide whether to send you a drawing.'),
    q('Do foundries need a brochure if they already have a website?', 'Many do. A brochure is what purchase teams save and forward inside their company, and it is often asked for at supplier registration. We keep the brochure and website wording consistent.'),
  ],
  belagavi: [
    q('What is the difference between a company profile and a brochure?', 'A company profile introduces your whole business: history, plant, machines, quality checks and customers. A brochure is usually shorter and focused on products or one capability. Foundries often need the profile first, for supplier approvals.'),
    q('Why is there no fixed price for a company profile?', 'The page count and content vary a lot, from a short profile to a full presentation with plant and process pages. We give a quote after seeing your outline and photos.'),
  ],
  aligarh: [
    q('How should locks be grouped in a catalog?', 'By application first, such as padlocks, door locks, cabinet locks and hardware, then by size. Each model gets a number, a photo and its key details so distributors can order by code.'),
    q('Can installation diagrams be added?', 'Yes. We place simple fitting diagrams or cut-out sizes next to the product, using the drawings you supply. This reduces fitting questions from carpenters and dealers.'),
  ],
  jalandhar: [
    q('How do you organise a sports goods catalog with many sports?', 'One section per sport, then by product type and playing level. Each item gets an article code, size and material, so dealers and schools can order from a single list.'),
    q('Can the catalog show team and club customisation?', 'Yes. We add a page showing the print, embroidery or colour options you offer for teams and clubs, with notes on what the buyer needs to send, such as a logo or size list.'),
  ],
  'pune-pimpri-chinchwad': [
    q('What do OEM buyers look for on an auto component website?', 'They look for the parts you make, the processes and machines you run, quality certifications and a way to send an RFQ with drawings. Clear capability pages help you get shortlisted before a plant visit.'),
    q('Can buyers upload drawings through the website?', 'Yes. The RFQ form can take drawing files along with quantity and timeline. Files go to your email so your team can quote without a back-and-forth.'),
  ],
  chennai: [
    q('Why do automotive suppliers need a separate page per component family?', 'Sourcing teams search for specific parts. A page for each family, with materials, applications and capacity, matches those searches and gives buyers the facts they need to include you in a vendor list.'),
    q('Can the website be in more than one language?', 'Yes. We can add a second language for key pages, such as Japanese or German for overseas buyers, using translations you provide or approve.'),
  ],
  rourkela: [
    q('What should a steel supplier website show?', 'Products by material, grade, thickness and supply format, your processing services, delivery areas and a clear enquiry form. Buyers want to know quickly whether you stock what they need.'),
    q('Can buyers send cut sizes through the enquiry form?', 'Yes. The form can ask for grade, thickness, cut sizes and quantity, so your team gets a complete requirement and can reply with a quote faster.'),
  ],
  jaipur: [
    q('Can I meet you in Jaipur to discuss a jewellery catalog?', 'Yes. Our studio is in Sanganer, Jaipur, so you can meet us there or share your pieces and photos on WhatsApp. Many Jaipur jewellers prefer to bring samples for us to see.'),
    q('What is the difference between a jewellery lookbook and a wholesale catalog?', 'A lookbook shows pieces styled together to sell a collection. A wholesale catalog lists every piece with item code, metal, purity, weight and stone details. Exporters often need both.'),
  ],
  jodhpur: [
    q('What do furniture importers expect in a catalog?', 'A clear photo of each piece, item code, dimensions, CBM, materials and finish options. Room photos help them picture the collection, and CBM helps them plan containers.'),
    q('Can you make a catalog for a trade fair?', 'Yes. We can make a short fair catalog with your newest pieces and a full range PDF to send after the meeting. Both share one design, so new pieces are easy to add.'),
  ],
  saharanpur: [
    q('How do you show hand carving in a catalog?', 'With close-ups taken at an angle so the depth of the carving shows. A full view of each piece sits beside the close-up, with wood type, finish and size.'),
    q('Can buyers ask for custom sizes from the catalog?', 'Yes. We add a note or page on the sizes and finishes you can change, so buyers know what to ask for when they send an enquiry.'),
  ],
  moradabad: [
    q('How do you show scale for metal decor products?', 'We add a size line or place the item beside a familiar object in one photo, and list height, width and weight in the table. Export buyers need to judge size from a PDF.'),
    q('What packing details should a metal decor catalog include?', 'Pieces per inner and master carton, carton size and weight. These help buyers plan shipments, so we put them in the same place on every page.'),
  ],
  meerut: [
    q('How should cricket bats be listed in a catalog?', 'By willow grade and model, with a profile photo, weight range, handle type and size. Dealers sell bats by grade and feel, so those details need to be easy to compare.'),
    q('Can one catalog cover bats, balls and protective gear?', 'Yes, in separate sections, each with its own table. Article codes let dealers build a mixed order from one catalog.'),
  ],
  kannauj: [
    q('How do you tell attar fragrances apart on packaging?', 'We give each fragrance family a colour or pattern and keep the name large on the label. Customers and stockists can then pick the right bottle quickly, even on a crowded shelf.'),
    q('Can you design labels for very small attar bottles?', 'Yes. Small bottles leave little space, so we keep the name and size on the bottle label and move other details to the carton or a tag.'),
  ],
  sivakasi: [
    q('What pages does a printing company website need?', 'A page for each product type, your machines and finishes, a sample gallery and a quote form. Buyers want to see past work and know whether you can handle their size, paper and quantity.'),
    q('Can customers request a quote online?', 'Yes. The quote form asks for product, size, paper, quantity and finish, and buyers can attach artwork. The request reaches your email or WhatsApp.'),
  ],
  'noida-greater-noida': [
    q('Should an electronics manufacturer website have data sheets?', 'Yes, if you can share them. Engineers and distributors often download the data sheet before they contact you. We can make them downloadable or send them on request.'),
    q('How do you separate distributor and OEM enquiries?', 'With two short forms or one form that asks the buyer type. Distributors ask about stock and pricing, while OEM buyers ask about custom builds, so each request reaches the right person.'),
  ],
  sriperumbudur: [
    q('What should an electronics manufacturing brochure include?', 'Your assembly and SMT lines, testing steps, certifications, capacity and the product categories you build. Buyers use it to judge whether to start a supplier evaluation.'),
    q('Can the brochure be used for supplier audits?', 'It helps as an introduction before an audit. We keep the facts to what you can show and prove, such as line photos and certificates you hold.'),
  ],
  hyderabad: [
    q('What can a pharma company show on its website?', 'Only what your team approves for public view: divisions, product range, facility details and approvals. We work from your approved content and leave out anything that needs regulatory review.'),
    q('Can the website include a careers section?', 'Yes. A simple careers page with openings and a contact route is common for pharma companies, and it keeps job enquiries away from your sales inbox.'),
  ],
  baddi: [
    q('What should a pharma brochure for third-party manufacturing show?', 'Your dosage forms, production and packing capacity, approvals and a product list. Marketing companies looking for a contract partner use these details to shortlist manufacturers.'),
    q('Do you use real plant photos in pharma brochures?', 'Yes, when you supply them and approve them for use. We do not add stock photos of labs that are not yours.'),
  ],
  'bharuch-ankleshwar': [
    q('Should chemical data sheets be public on the website?', 'That is your choice. Some companies publish TDS openly and keep SDS on request; others keep both on request. We set up the product pages to match your policy.'),
    q('What details should a chemical product page show?', 'The product name, CAS number, grade, uses, packing options and a request button for documents or a quote. Clear product pages help buyers search by chemical name or CAS number.'),
  ],
  nashik: [
    q('What do grape importers look for on an exporter website?', 'Varieties, berry size, pack formats, season dates, certifications and packhouse details. A clear season calendar helps importers plan orders before the harvest starts.'),
    q('Can the website show season availability?', 'Yes. We add a calendar section you can update each year, so buyers see when each variety is available.'),
  ],
  guntur: [
    q('How do you design chilli pouches for different varieties?', 'We use one brand layout and change the colour band and heat level for each variety. Shoppers and traders can then tell whole chilli, powder and each variety apart quickly.'),
    q('What details must chilli packaging carry?', 'Usually the product name, net weight, batch, packing and expiry dates, FSSAI details and your address. We place the details you send in clear, readable spots on each pack.'),
  ],
  'ratnagiri-sindhudurg': [
    q('What should a mango carton show?', 'The variety, grade, piece count, weight and origin, with space for batch and packing date. A clean design also helps the box stand out in a market or as a gift.'),
    q('Can you design festive and corporate gift boxes?', 'Yes. We design gift boxes in the sizes your printer supplies, with room for a greeting or company logo for corporate orders.'),
  ],
  chittoor: [
    q('What specifications should a fruit pulp catalog list?', 'Variety, Brix, acidity, pack format, storage conditions and shelf life, as supplied by your quality team. Food manufacturers compare these before asking for samples.'),
    q('Can the catalog show different pack formats?', 'Yes. We show each format, such as cans, aseptic bags or drums, with sizes and pallet details, so buyers can choose the right pack for their plant.'),
  ],
  namakkal: [
    q('What should an egg supplier website show?', 'Egg grades and sizes, pack formats, supply areas and how to place a wholesale order. Buyers want to know quickly whether you can supply their volume and location.'),
    q('Can wholesale buyers place enquiries online?', 'Yes. The form asks for quantity, delivery location and how often they need supply, and it sends the request to your phone or email.'),
  ],
}

// The page's own FAQs, then the extra ones in src/data/locationContent.js.
export const LOCATION_FAQS = Object.fromEntries(
  Object.keys({ ...BASE_FAQS, ...LOCATION_CONTENT }).map((slug) => [slug, [...(BASE_FAQS[slug] || []), ...(LOCATION_CONTENT[slug]?.faqs || [])]]),
)
