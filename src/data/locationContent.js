// Extra location page content (owner's SEO and GEO briefs, 13 Dec 2026):
// industry overview, business benefits, more FAQs and a closing line per
// page, plus the shared process and "why Coding Media" sections. Read by
// src/pages/LocationPage.jsx; the FAQs are merged into LOCATION_FAQS in
// src/data/locations.js so the FAQPage JSON-LD uses the same list.
// Facts here are general, public knowledge about each cluster. No client,
// office, figure or result is claimed outside what the site already shows.

const s = (title, text) => ({ title, text })
const q = (question, answer) => ({ q: question, a: answer })

// Sample catalog layouts supplied by the owner on 13 Dec 2026, one per
// catalog location page (public/brand/location-heroes/<slug>.webp, 800x533,
// and <slug>-640.webp). Designed samples, not client work: labelled as such
// in the alt text and caption. Sources in docs/ASSET_SOURCES.md.
export const LOCATION_HEROES = new Set([
  'agra', 'aligarh', 'bhadohi', 'bhilai', 'bhilwara', 'chittoor', 'coimbatore', 'firozabad', 'jaipur', 'jalandhar',
  'jalore', 'jamnagar', 'jamshedpur', 'jhalawar', 'jodhpur', 'kanpur', 'khurja', 'kishangarh', 'ludhiana', 'makrana',
  'meerut', 'moradabad', 'morbi', 'panipat', 'rajkot', 'saharanpur', 'surat', 'tiruppur', 'varanasi', 'yamunanagar-jagadhri',
])

// How a project runs, by service family. The last step names what you receive.
const DELIVERY = {
  catalog: s('Delivery', 'You get the print-ready file for your printer and a light PDF to send on WhatsApp and email.'),
  industrial: s('Delivery', 'You get the print-ready file for exhibitions and a light PDF that dealers can forward.'),
  brochure: s('Delivery', 'You get the print-ready file for meetings and a light PDF to send after calls.'),
  website: s('Launch', 'The site goes live on your domain, and the logins and files are handed over to you.'),
  packaging: s('Delivery', 'You get printer-ready files on your dieline, plus mockups to show buyers.'),
}

export function processSteps(family) {
  return [
    { icon: 'ChatCircleDots', ...s('Enquiry', 'Send your product list or a short brief on WhatsApp, email or the enquiry form.') },
    { icon: 'ClipboardText', ...s('Scope and quote', 'You agree the pages, content and files with us, then get a fixed price and delivery date in writing.') },
    { icon: 'PencilRuler', ...s('First draft', 'We build it to the agreed plan, using your photos, specifications and brand colours.') },
    { icon: 'ArrowsClockwise', ...s('Revisions', 'Mark changes on WhatsApp or on the PDF. Each round comes back updated until you are happy with it.') },
    { icon: 'SealCheck', ...s('Approval', 'You check names, codes, figures and contact details before you sign off.') },
    { icon: 'PaperPlaneTilt', ...DELIVERY[family] },
  ]
}

// Verified facts only: Jaipur studio (Organization schema, since 2017), real
// work on this site, written quote, WhatsApp updates, owner's rating figures
// (SITE.trust, shown in the footer on every page).
export const WHY_POINTS = [
  { icon: 'MapPin', ...s('Jaipur studio since 2017', 'Coding Media works from Sanganer, Jaipur and serves businesses across India online.') },
  { icon: 'FolderOpen', ...s('Real work you can check', 'The portfolio and case studies on this site are real client projects.') },
  { icon: 'CurrencyInr', ...s('Price agreed first', 'The price and delivery date are fixed in writing before work starts.') },
  { icon: 'WhatsappLogo', ...s('One contact on WhatsApp', 'Drafts, changes and approvals go through one person, so nothing gets lost.') },
  { icon: 'Star', ...s('Rated by past clients', 'Rated 5.0 on Google and 4.7 on IndiaMART.') },
]

export const LOCATION_CONTENT = {
  nashik: {
    overview: [
      'Nashik is known as the grape capital of India. Much of its table-grape crop is packed for Europe, the Middle East and Southeast Asia, and the district also has wineries and raisin makers. Exporters here sell to importers who have never seen the farms and want proof before they commit to a season.',
      'A website does that work between calls. Importers look for varieties and seasons, packing formats, cold storage, residue testing and export registrations, and they want to see the pack house. Wineries and FPOs need the same thing: a clear product page and an easy way to ask for samples.',
    ],
    benefits: [
      s('Proof for overseas importers', 'Pack house photos, varieties and certificates on one page you can send before a video call.'),
      s('Season enquiries in one place', 'The form asks for variety, pack size, destination port and quantity.'),
      s('Fewer repeat questions', 'Packing specs and shipment windows are answered on the site, not in every email.'),
      s('Your own name, not only an agent’s', 'Growers and FPOs can sell under their own brand.'),
    ],
    faqs: [
      q('What should a grape exporter website include?', 'Varieties and their seasons, packing formats such as carton weights and punnets, the pack house and cold storage, residue testing and the export registrations you hold. Add vineyard and packing line photos and an enquiry form that asks buyers for destination, volume and pack type.'),
      q('How long does a Nashik exporter website take?', 'It depends on how quickly photos and product details arrive. Plan to have the site live before harvest, when importers start their sourcing, so start a few weeks ahead of the season.'),
      q('Can buyers download a product sheet from the site?', 'Yes. Each variety or product page can carry a PDF with specifications and packing details, so importers can save it or forward it to their team.'),
    ],
    cta: 'Send your varieties, packing formats and a few farm photos, and get a website plan and a fixed price before the season.',
  },
  namakkal: {
    overview: [
      'Namakkal is often called the egg city of India. Layer farms, hatcheries, feed mills and egg transporters cluster around the town, and eggs go from here to markets across South India and overseas.',
      'Wholesalers, bakeries, hotel chains and exporters compare suppliers on steady supply, grading, packing and transport. That comparison now starts on a phone, so a clear website makes a better first impression than a phone number in a directory.',
    ],
    benefits: [
      s('Steady bulk buyers', 'Daily capacity, grades and delivery routes help wholesalers judge fit before they call.'),
      s('Trust on hygiene and quality', 'Farm, grading and packing photos, with the certificates you hold.'),
      s('Quote requests with the right details', 'The form asks for egg type, grade, quantity and delivery city.'),
      s('One link for every channel', 'Share the same site on WhatsApp, IndiaMART and visiting cards.'),
    ],
    faqs: [
      q('Can the website show daily egg prices?', 'It can have a price page you update yourself, or link to the published NECC rate. Many suppliers prefer "price on request" because rates move daily, and let the enquiry form start the conversation.'),
      q('Do I need a website if I already sell on IndiaMART?', 'A marketplace listing sits next to your competitors. Your own site shows only your farm, can appear on Google for your name and products, and gives you one link to send buyers who find you elsewhere.'),
      q('Can feed mills and hatcheries use the same kind of site?', 'Yes. The pages change to suit what you sell: feed types and bag sizes for a feed mill, breeds and chick supply schedules for a hatchery. The enquiry flow stays the same.'),
    ],
    cta: 'Send your products, capacity and delivery areas on WhatsApp for a website plan and a fixed price.',
  },
  guntur: {
    overview: [
      'Guntur’s Mirchi Yard is often described as Asia’s largest chilli market. The district grows varieties such as Teja and 334 (Sannam), traded across India and exported to China, Southeast Asia and the Middle East.',
      'As traders move from loose bags to branded chilli powder and whole-chilli packs, the pack has to sell on a shop shelf or an importer’s desk. It needs to show variety, heat and colour clearly, carry the required pack text and still stand out next to big spice brands.',
    ],
    benefits: [
      s('Shelf presence for retail packs', 'Brand, variety and pack size read at a glance.'),
      s('Variants told apart', 'Whole, powder and heat levels in one consistent family.'),
      s('Ready for export buyers', 'Space for the labelling details your buyer’s market asks for, from what you supply.'),
      s('Printer-ready first time', 'Files set up on your printer’s dieline to cut proofing rounds.'),
    ],
    faqs: [
      q('Can you design packs for both bulk and retail?', 'Yes. Bulk sacks and cartons need clear marks and grades; retail pouches and jars need shelf appeal. Both can share one brand look so buyers connect them.'),
      q('Do you print the packaging?', 'No. The work is the artwork and printer-ready files. You can use your own printer, and the files are set up to that printer’s specifications.'),
      q('How do we show the heat level on a chilli pack?', 'A simple scale, colour band or row of icons works well, as long as it stays the same across the range so regular buyers learn it quickly.'),
    ],
    cta: 'Send your product list, pack sizes and your printer’s dieline for a packaging quote.',
  },
  baddi: {
    overview: [
      'Baddi, with Barotiwala and Nalagarh in Solan district, is one of India’s largest pharmaceutical manufacturing hubs. Its plants make tablets, capsules, liquids, ointments and injectables, and many work on third-party and contract manufacturing.',
      'These companies sell to marketing companies, distributors and institutional buyers who compare plants on approvals, dosage forms and capacity. A brochure that sets this out clearly, with real plant photos and a product list, does much of the selling before the first plant visit.',
    ],
    benefits: [
      s('Win third-party manufacturing deals', 'Dosage forms, capacity and approvals that marketing companies check first.'),
      s('A product list buyers can use', 'Molecules, strengths and pack styles in clean tables.'),
      s('Credibility in audits and meetings', 'Plant, QC lab and warehouse pages built from your own photos.'),
      s('One PDF for every follow-up', 'A WhatsApp-friendly PDF to send after calls and expos.'),
    ],
    faqs: [
      q('Do you check the medical or regulatory wording?', 'No. The brochure is designed from the text you provide. Product details, claims and regulatory wording come from your regulatory team, who approve the final proof before printing.'),
      q('Can the same design be used for a product catalog later?', 'Yes. The brochure’s colours, fonts and table style can carry into a full product catalog or a website, so all your material looks like one set.'),
      q('What approvals should a pharma brochure show?', 'Show only what your plant holds, such as WHO-GMP or state GMP, with the dosage forms each covers. Buyers check these first, so put them near the front with plant photos.'),
    ],
    cta: 'Send your approvals, dosage forms and product list for a pharma brochure quote.',
  },
  kannauj: {
    overview: [
      'Kannauj, on the Ganga, has distilled attar for centuries using the deg-bhapka method: copper stills, bamboo pipes and sandalwood oil as the base. Rose, khus, mitti and shamama are among its best-known attars, and the town also supplies perfumers and incense makers.',
      'Much of this attar used to leave Kannauj in plain bottles for other brands to sell. Makers selling under their own name now need packaging that tells that story: labels, boxes and gift sets that look premium in photos online and in the hand.',
    ],
    benefits: [
      s('A premium look online and in store', 'Boxes and labels that support a premium price.'),
      s('A range that hangs together', 'Each attar gets its own colour or mark within one brand.'),
      s('Gift sets for festive sales', 'Set boxes for Eid, Diwali and wedding-season orders.'),
      s('Origin told on the pack', 'Space for the Kannauj and distillation story, in your words.'),
    ],
    faqs: [
      q('What packaging does an attar brand need?', 'Usually a bottle label, a single box and gift-set boxes. Some brands add a tag or a small card about the scent and how it was made. Every piece should share one look so the range sits well together.'),
      q('Can the packaging mention the Kannauj GI tag?', 'Kannauj perfume has a GI tag. Mention it only if your products are registered to use it; the approved wording you supply is placed as given.'),
      q('Do you supply bottles or boxes?', 'No. You get the artwork and printer-ready files. Bottles, boxes and printing come from your own suppliers, and the files are set up to their sizes.'),
    ],
    cta: 'Send your scents, bottle sizes and brand name for an attar packaging quote.',
  },
  sriperumbudur: {
    overview: [
      'Sriperumbudur, with the Oragadam and Irungattukottai industrial areas along the Chennai to Bengaluru highway, has phone and electronics assembly plants, automotive units and the supplier parks that feed them.',
      'Tier-two suppliers here, in PCB assembly, plastic moulding, cable harnesses, sheet metal and packaging, win work through vendor qualification. Purchase teams want a capability brochure they can pass around: processes, machine list, quality systems and the sectors you supply.',
    ],
    benefits: [
      s('Faster vendor screening', 'Capabilities, certificates and capacity laid out the way purchase teams check them.'),
      s('Machine and process clarity', 'SMT lines, moulding tonnage or press capacity in readable tables.'),
      s('Ready for supplier meets', 'A print version for events and a PDF for email follow-ups.'),
      s('One story across documents', 'The same structure can feed your website and company profile.'),
    ],
    faqs: [
      q('Can we show customer names in the brochure?', 'Only with your customers’ permission. Many suppliers list the sectors they serve instead, which still tells buyers you know their requirements.'),
      q('Can the brochure be updated when we add machines?', 'Yes. The layout is built in sections, so new machines or certificates can be added later without redesigning the whole brochure.'),
      q('Is a brochure enough, or do we need a website too?', 'A brochure works in meetings and emails. A website helps buyers find you in the first place. Many suppliers start with the brochure and reuse its content on a site.'),
    ],
    cta: 'Send your process list, machine details and certificates for a brochure quote.',
  },
  'ratnagiri-sindhudurg': {
    overview: [
      'Ratnagiri and Sindhudurg on the Konkan coast grow Alphonso mangoes, sold as hapus and covered by a GI tag since 2018. The season is short, roughly March to June, so growers sell fast: direct to customers, through city retailers and to exporters.',
      'With so many boxes calling themselves Alphonso, the box is often how a buyer decides whom to trust. It has to show origin, grade or count and care tips, and survive courier handling for online orders.',
    ],
    benefits: [
      s('Stand out from look-alike boxes', 'A brand mark and colours buyers recognise and reorder.'),
      s('Clear grade and count', 'Dozen, size and grade marked the same way on every box.'),
      s('Gift-ready for city buyers', 'Boxes and sleeves for corporate and festival orders.'),
      s('Origin on the pack', 'Space for farm, region and GI wording where you are registered.'),
    ],
    faqs: [
      q('Can we use the Alphonso GI logo on our boxes?', 'Only if you are a registered authorised user of the GI. The logo and wording you supply are placed as given, so check your registration before printing.'),
      q('Do you design for corrugated boxes and wooden crates?', 'Yes. Artwork can be made for corrugated cartons, gift boxes, sleeves and crate labels, using the sizes from your box maker.'),
      q('When should we start packaging design for the season?', 'Allow time for design, approval and printing before harvest. Starting in the winter months avoids the rush, when every grower needs boxes at once.'),
    ],
    cta: 'Send your box sizes, grades and brand name for a mango packaging quote before the season.',
  },
  sivakasi: {
    overview: [
      'Sivakasi is known for printing as much as for fireworks and matches. Its presses print calendars, diaries, notebooks, labels, cartons and packaging for buyers all over India.',
      'Print buyers now search online before they call. A website that shows your machines, products, sample work and turnaround helps a Sivakasi press win orders from buyers who have never visited the town.',
    ],
    benefits: [
      s('Orders from other states', 'Buyers outside Tamil Nadu can judge your work and capacity online.'),
      s('Pages buyers search for', 'Separate pages for calendars, labels, cartons and other jobs.'),
      s('Better quote requests', 'The form asks for size, quantity, paper and finish up front.'),
      s('Your machines on show', 'Press, finishing and die-cutting equipment in real photos.'),
    ],
    faqs: [
      q('Can buyers upload artwork through the website?', 'A simple upload field on the quote form works for most presses. Large files are better shared by link, and the form can ask for one.'),
      q('Can the site handle seasonal products like calendars and diaries?', 'Yes. Seasonal pages can be updated each year with new designs and order deadlines, so buyers know when to book.'),
      q('Will the website help us appear on Google?', 'Each product gets its own page, title and description, and the site loads fast on phones, which gives Google clear pages to show. Rankings are never guaranteed and take time.'),
    ],
    cta: 'Send your product list and machine details for a printing website plan and a fixed price.',
  },
  rourkela: {
    overview: [
      'Rourkela grew around the Rourkela Steel Plant, India’s first integrated steel plant in the public sector. Ancillary units around it supply plates, pipes, castings, fabrication and plant maintenance services.',
      'Stockists, traders and fabricators here compete on grades, sizes, stock and delivery. Buyers from construction, engineering and OEM companies want that information online, with a quick way to ask for a rate.',
    ],
    benefits: [
      s('Grades and sizes online', 'Plates, coils, pipes and sections listed with grades and size ranges.'),
      s('Faster rate enquiries', 'The form asks for product, grade, size, quantity and site.'),
      s('Credibility with project buyers', 'Yard, stock and dispatch photos, and how you supply test certificates.'),
      s('A home for your catalog', 'Downloadable PDFs of your products and weight charts.'),
    ],
    faqs: [
      q('Can the website show steel prices?', 'Steel prices change daily, so most suppliers show "price on request" and let the form collect product, size and quantity. A rate page you update yourself is possible if you prefer.'),
      q('Can you add weight charts and test certificates?', 'Yes. Weight charts can sit on product pages as tables, and sample mill test certificates can be shared as PDFs.'),
      q('Do fabricators need a different kind of site?', 'The structure changes: fabricators lead with projects and capacity, stockists with products and stock. The enquiry flow stays simple in both.'),
    ],
    cta: 'Send your product list, grades and stock locations for a website plan and a fixed price.',
  },
  kolhapur: {
    overview: [
      'Kolhapur, with the Shiroli and Gokul Shirgaon industrial areas, is one of India’s main foundry clusters. Its foundries cast grey and SG iron parts for cars, tractors, pumps, compressors and machine tools.',
      'Many of them supply OEMs and exporters who qualify vendors before a trial order. A brochure that shows casting range, weights, melting capacity, pattern shop, machining and testing helps a buyer shortlist the foundry quickly.',
    ],
    benefits: [
      s('Faster vendor qualification', 'Casting range, weights and capacity set out the way buyers check them.'),
      s('Export buyer confidence', 'Testing, metallurgy lab and certificates shown in real photos.'),
      s('Capability in one view', 'Pattern shop, moulding lines, machining and painting on clear pages.'),
      s('Useful at expos and audits', 'A print edition for meetings and a PDF for email.'),
    ],
    faqs: [
      q('What grades and capacities should a foundry brochure list?', 'The grades you pour (grey iron, SG iron, steel or aluminium), the casting weight range, melting and moulding capacity, and machining and testing equipment. Put these in tables so buyers can compare foundries quickly.'),
      q('Should we show photos of castings made for customers?', 'Casting photos are the strongest proof, but check whether your customers allow it. Photos of your process and generic parts work when they do not.'),
      q('Who writes the brochure content?', 'The text is written and arranged from the details and photos you send. You check every technical figure before it goes to print.'),
    ],
    cta: 'Send your grades, casting weights and plant photos for a foundry brochure quote.',
  },
  chennai: {
    overview: [
      'Chennai is one of India’s biggest automotive centres. Car, commercial vehicle and two-wheeler plants around Oragadam, Sriperumbudur, Ambattur and Gummidipoondi are supplied by a large base of component makers.',
      'Sourcing teams at OEMs and tier-one suppliers check a vendor’s website before they ask for a quote. They look for part families, processes, capacity, certificates such as IATF 16949, and a clear way to send drawings.',
    ],
    benefits: [
      s('Pass the first sourcing check', 'Part families, processes and approvals on clear pages.'),
      s('Drawing-based enquiries', 'An RFQ form that collects drawings, volumes and timelines.'),
      s('OEM and export credibility', 'Plant, test lab and quality system photos, not stock images.'),
      s('Fast on any device', 'Light pages that open quickly for buyers on the move.'),
    ],
    faqs: [
      q('What do automotive buyers look for on a supplier website?', 'Part families and the vehicles they fit, manufacturing processes, plant locations and capacity, quality certificates you hold (IATF 16949, ISO 14001), test facilities and a simple way to send an RFQ with drawings.'),
      q('Can we list our OEM customers?', 'Only with their permission. If you cannot name them, describe the vehicle segments and part types you supply.'),
      q('Can the RFQ form accept drawings?', 'Yes. The form can take uploads in common formats, or ask buyers to share a link for large CAD files.'),
    ],
    cta: 'Send your part families, processes and plant photos for a website plan and a fixed price.',
  },
  belagavi: {
    overview: [
      'Belagavi (Belgaum) has a long foundry and precision engineering base, with units in Udyambag, Macche and nearby industrial areas making castings, machined parts and hydraulic components. The city has also grown into a centre for aerospace component suppliers.',
      'These firms sell to OEMs in India and abroad who expect a formal company profile before the first audit. It sets out who you are, what you make, the equipment you run and the quality systems behind it.',
    ],
    benefits: [
      s('Ready for supplier audits', 'Facilities, processes and quality systems in one document.'),
      s('A clear capability story', 'Pattern and melting through to machining and inspection, in order.'),
      s('Works for export buyers', 'A clean, English-first layout for overseas sourcing teams.'),
      s('Reusable content', 'The same pages can feed your website and tender documents.'),
    ],
    faqs: [
      q('What should a foundry company profile include?', 'Company background, plant layout, melting and moulding capacity, casting range, machining and inspection equipment, certificates, the industries you serve, any safety or environmental practices you follow, and contact details.'),
      q('Can the machine list go in as a table?', 'Yes. Machine lists, capacities and inspection equipment work best as tables, which buyers can scan quickly.'),
      q('Can the company profile be shared as a PDF?', 'Yes. You get a print-ready file and a lighter PDF that is easy to send by email or WhatsApp.'),
    ],
    cta: 'Send your plant details, machine list and certificates for a company profile quote.',
  },
  hyderabad: {
    overview: [
      'Hyderabad is one of India’s main centres for pharmaceuticals and life sciences: bulk drug makers in Patancheru, Bollaram, Jeedimetla and Pashamylaram, formulation plants, and research firms around Genome Valley.',
      'API makers, formulation companies and contract manufacturers here sell to buyers who check regulatory standing, product lists and facilities online before they ask for documents or a quote. A pharma website has to present this clearly and carefully.',
    ],
    benefits: [
      s('Credibility with global buyers', 'Facilities, approvals and quality systems presented clearly.'),
      s('Searchable product lists', 'APIs with CAS numbers, or formulations with strengths and dosage forms.'),
      s('Better enquiries', 'The form asks for product, quantity, market and the documents needed.'),
      s('Careful with claims', 'Only wording your regulatory team approves goes live.'),
    ],
    faqs: [
      q('Can the product list be searchable?', 'Yes. A list you can filter by product name, therapeutic area or dosage form helps buyers find what they need in a large range.'),
      q('Who checks the regulatory and medical content?', 'Your regulatory team. The pages are built from the content you supply, with no medical claims added, and nothing goes live until you approve it.'),
      q('Can you also design our pharma brochure?', 'Yes. The website and brochure can share the same product data and look, so buyers see one consistent set of material.'),
    ],
    cta: 'Send your product list, sites and approvals for a pharma website plan and a fixed price.',
  },
  'bharuch-ankleshwar': {
    overview: [
      'Bharuch district holds some of Gujarat’s largest chemical estates: Ankleshwar GIDC, Jhagadia, Panoli and the Dahej PCPIR. They make dyes, intermediates, agrochemicals, specialty and bulk chemicals and pharma ingredients.',
      'Chemical buyers and traders shortlist suppliers online, then ask for TDS, SDS and samples. A website that lists products with CAS numbers, grades and packing, and makes those requests easy, saves both sides time.',
    ],
    benefits: [
      s('Products buyers can find', 'Each chemical with CAS number, grade, uses and packing.'),
      s('Document requests made easy', 'Buyers ask for TDS, SDS or COA through one form.'),
      s('Plant credibility', 'Reactor capacity, QC lab and safety practices in real photos.'),
      s('Export enquiries', 'Clear details for overseas buyers, including packing and port.'),
    ],
    faqs: [
      q('Can you also design our company profile?', 'Yes. Many Ankleshwar and Dahej suppliers use a company profile in meetings and the website for discovery. Both can share the same content and look.'),
      q('Can the site handle a long product list?', 'Yes. A searchable list by product name, CAS number or application keeps a large range easy to browse.'),
      q('Can buyers request samples through the website?', 'Yes. The enquiry form can include a sample request with product, grade and quantity, so your team gets what it needs to reply.'),
    ],
    cta: 'Send your product list, CAS numbers and plant photos for a website plan and a fixed price.',
  },
  'noida-greater-noida': {
    overview: [
      'Noida and Greater Noida, with the Yamuna Expressway belt, are among India’s biggest centres for mobile phone and electronics manufacturing, from phone and component assembly to LED lighting, appliances and their suppliers.',
      'Electronics makers here sell to brands, distributors and EMS partners who check capability online first. A manufacturer website should show products or services, lines and capacity, quality systems and a direct way to send a requirement.',
    ],
    benefits: [
      s('Win OEM and brand enquiries', 'Capabilities and capacity explained for sourcing teams.'),
      s('Product pages with specs', 'Each product or service with its own page and data sheet.'),
      s('Lead capture that qualifies', 'The form asks for product, volume and timeline.'),
      s('Option for an AI assistant', 'A chat or WhatsApp agent can answer common questions and pass on leads.'),
    ],
    faqs: [
      q('Can you add an AI chatbot or WhatsApp agent to the website?', 'Yes. An AI agent can answer common questions about products, minimum orders and lead times, collect enquiry details and pass them to your sales team. It is built and priced separately from the website.'),
      q('Can product pages show BIS registration details?', 'Yes. Product pages can show the registration details you supply. Check them before the site goes live.'),
      q('Can one website serve bulk buyers and retail customers?', 'Yes. Separate sections can serve bulk buyers and retail shoppers, each with its own enquiry or buying path.'),
    ],
    cta: 'Send your products, lines and capacity details for a website plan and a fixed price.',
  },
  'pune-pimpri-chinchwad': {
    overview: [
      'Pune and Pimpri-Chinchwad form one of India’s largest automotive and engineering belts. Chakan, Bhosari, Talegaon and Ranjangaon host vehicle plants and a deep base of component makers in machining, forging, casting, sheet metal and plastics.',
      'These manufacturers sell to OEMs and tier-one suppliers who want to see processes, machine capacity and quality systems before they send an RFQ. A website built around those questions makes the shortlist easier.',
    ],
    benefits: [
      s('Get on OEM shortlists', 'Processes, capacity and approvals on pages sourcing teams can scan.'),
      s('RFQs with drawings', 'The form collects drawings, volumes and target dates.'),
      s('Your plant on show', 'Machine shop, inspection room and dispatch in real photos.'),
      s('One link after exhibitions', 'A site to share after expos instead of loose PDFs.'),
    ],
    faqs: [
      q('Do we need a website if we already have a company profile PDF?', 'A PDF works once a buyer is interested. A website helps new buyers find you on Google and check you before the first call, and the profile content can be reused on it.'),
      q('Can the website be in Marathi or other languages?', 'Yes, if it helps your buyers. Most automotive sourcing teams use English, so it is usually the main language, with other languages added as needed.'),
      q('Can you also design our product catalog?', 'Yes. Industrial catalog design is a separate service, and the catalog can share the same look and product data as the website.'),
    ],
    cta: 'Send your part families, processes and machine list for a website plan and a fixed price.',
  },
  // Catalog location pages (owner's SEO brief, 17 Dec 2026): general, public
  // facts about each cluster; no client, office or result is claimed.
  makrana: {
    overview: [
      'Makrana, in Nagaur district, has been quarried for white marble for centuries, and the stone in the Taj Mahal came from here. Today the town supplies slabs, tiles, temple work, murtis and inlay to builders, architects and temple trusts across India.',
      'Buyers usually see the stone on a phone first. They want to know the quality or trade name, how white and how veined it is, the sizes and thickness you cut, and the finishes you offer. A catalog that shows every quality the same way saves a trip to the yard.',
    ],
    benefits: [
      s('Qualities compared fairly', 'Each grade photographed with the same light, so buyers see real differences in whiteness and veining.'),
      s('Temple trusts and architects served', 'Slab pages for builders, a separate section for temple and inlay work.'),
      s('Fewer yard visits for samples', 'Sizes, thickness and finishes are clear before a buyer travels.'),
      s('A name buyers remember', 'Your firm’s name on the cover, not just “Makrana marble”.'),
    ],
    faqs: [
      q('How many pages does a Makrana marble catalog usually need?', 'Most suppliers start with 8 to 16 pages: a cover, a page on the company and the quarry, one page per quality or a pair of qualities per spread, and a final page for sizes and contact details. At ₹599 per page, a 12-page catalog costs ₹7,188.'),
      q('Can the catalog show slabs that change from block to block?', 'Yes. Natural stone varies, so each quality page says that the photo is a representative piece. Many suppliers keep a separate WhatsApp stock list for the slabs in the yard this week.'),
      q('Is a catalog useful for murti and handicraft orders?', 'Yes. Murtis, jaalis and inlay pieces get their own pages with height, finish and a note on custom orders, so temple committees can shortlist before they call.'),
    ],
    cta: 'Send your marble qualities, sizes and a few yard photos, and get a page plan and a fixed price for your catalog.',
  },
  jalore: {
    overview: [
      'Jalore is one of Rajasthan’s main granite processing centres. Gangsaws and cutting units here turn blocks into slabs, tiles and monument stone for builders across India and for export buyers.',
      'A granite buyer compares colour, grain and finish across many suppliers. They also ask about slab sizes, thickness, edge profiles and how stock is packed for the truck or container. When these answers sit in a catalog, the first call is about the order, not about basics.',
    ],
    benefits: [
      s('Colours side by side', 'Every granite shown at the same scale so buyers can tell close shades apart.'),
      s('Export questions answered', 'Packing, container loading and sizes on one page for overseas buyers.'),
      s('Ready for dealer counters', 'Printed copies for showrooms and a PDF for builders and contractors.'),
      s('Monument and tile ranges kept apart', 'Each product line has its own section, so the right buyer finds it.'),
    ],
    faqs: [
      q('Should a granite catalog include prices?', 'Most Jalore suppliers leave prices out because rates move with block cost and size. A short rate sheet sent on WhatsApp works better, and the catalog stays usable for longer.'),
      q('Can the catalog show granite in finished rooms?', 'Yes, if you have photos from real projects. Application photos sit next to the close-up, so buyers see the colour in a kitchen or floor as well as on a slab.'),
      q('How do you photograph polished granite without glare?', 'Usually you send the photos, and we advise on angle and light before the shoot. Reflections are cleaned up in editing, but the stone colour itself is never changed.'),
    ],
    cta: 'Send your granite colours, slab sizes and finishes for a catalog plan and a fixed price.',
  },
  jhalawar: {
    overview: [
      'Jhalawar and the nearby Ramganj Mandi belt are where most Kota stone is mined and dressed. The limestone is used for flooring in homes, factories, schools and paving, and buyers come from across India.',
      'Kota stone looks similar from supplier to supplier, so buyers decide on colour, finish, size and price. A clear catalog shows the green and brown shades, the natural, polished and leather finishes, and the sizes you cut, so a contractor can order without a site visit.',
    ],
    benefits: [
      s('Finishes buyers can tell apart', 'Natural, polished and other finishes shown on the same stone.'),
      s('Sizes and thickness in one table', 'Contractors read the options at a glance.'),
      s('Project photos for trust', 'Floors and paving you supplied, placed next to the raw stone.'),
      s('A stronger name in a common product', 'Your own brand on every page sets you apart from traders.'),
    ],
    faqs: [
      q('Who uses a Kota stone catalog?', 'Contractors, builders, architects and building material dealers. Dealers often keep a printed copy at the counter, and contractors use the PDF on site with the client.'),
      q('Can you design a small catalog for a new Kota stone unit?', 'Yes. A 6 to 8 page catalog with colours, finishes, sizes and contact details is enough to start. More project pages can be added as you complete work.'),
      q('Can the catalog show other stones we sell?', 'Yes. Sandstone, granite or marble you trade can sit in a later section, so Kota stone stays the main focus.'),
    ],
    cta: 'Send your Kota stone shades, finishes and sizes, and get a fixed price for your catalog.',
  },
  khurja: {
    overview: [
      'Khurja, in Bulandshahr district, is one of India’s oldest pottery towns. Its units make ceramic tableware, crockery, decorative pottery and also ceramic insulators for the electrical trade.',
      'Tableware buyers are hotels, restaurants, retailers and corporate gifting firms. They look at shape, glaze, size and how many pieces come in a set, and many ask whether a design is microwave or dishwasher safe. A catalog with these details turns a sample request into an order.',
    ],
    benefits: [
      s('Sets shown as buyers use them', 'Plates, bowls and cups styled together, with piece counts.'),
      s('Hotel and retail ranges separated', 'Each buyer goes straight to the section made for them.'),
      s('Care and use details on the page', 'Oven, microwave and dishwasher notes where you provide them.'),
      s('Corporate gifting enquiries', 'Gift sets and logo options make the catalog useful for gifting firms.'),
    ],
    faqs: [
      q('What sizes should a ceramic tableware catalog list?', 'Diameter or length for plates and platters, capacity in millilitres for cups and bowls, and the piece count of each set. Weight helps buyers who ship in bulk.'),
      q('Can you design a catalog for our insulator range too?', 'Yes, but as a separate catalog. Electrical buyers need ratings and drawings, which do not belong next to dinner sets.'),
      q('How long does a tableware catalog take?', 'A catalog with ready photos takes about one week for a short range. Larger ranges or new photo editing take longer; the timeline is fixed in your quote.'),
    ],
    cta: 'Send your tableware range and photos, and get a fixed price for your catalog.',
  },
  firozabad: {
    overview: [
      'Firozabad is known across India as the glass city. Its furnaces and workshops make bangles, glassware, decorative glass items, lighting glass and gift pieces for wholesalers, retailers and exporters.',
      'Glass is hard to sell from a phone photo, because colour, clarity and finish are lost easily. Buyers want clean photos, sizes and capacities, colour options and how each item is packed. A good catalog shows all of this without making every piece look the same.',
    ],
    benefits: [
      s('Clear, accurate product photos', 'Glass shown on clean backgrounds with true colour.'),
      s('Range by product type', 'Bangles, tumblers, decor and lighting each get their own section.'),
      s('Packing details for wholesalers', 'Pieces per box and carton notes beside each item.'),
      s('Export-ready version', 'An English catalog for importers and trade fairs.'),
    ],
    faqs: [
      q('Can bangles and glassware be in one catalog?', 'They can, but buyers are usually different. Many Firozabad firms keep one catalog per trade, which keeps each one shorter and easier to forward.'),
      q('Do you edit glass photos for the catalog?', 'Basic cleanup is included: background, dust and reflections. Colours are matched to the real product, because buyers return goods that look different.'),
      q('Can we show colour options without photographing every one?', 'Yes. One main photo per item with colour swatches below it is common, as long as the swatches are matched to real samples.'),
    ],
    cta: 'Send your glass product list and photos for a catalog plan and a fixed price.',
  },
  tiruppur: {
    overview: [
      'Tiruppur is India’s best-known knitwear cluster. Its units make T-shirts, polo shirts, innerwear, babywear and sportswear, and a large share goes to brands and retailers abroad.',
      'Knitwear buyers check fabric, GSM, sizes, colours, minimum order quantities and the certifications a unit holds. Brands also want to see the factory. A catalog that answers these questions helps a merchandiser shortlist you before the sampling stage.',
    ],
    benefits: [
      s('Styles with full specs', 'Fabric, GSM, sizes and colours on every style page.'),
      s('Factory and compliance pages', 'Capacity, machines and certifications you hold, up front.'),
      s('Private label made clear', 'Label, tag and packing options shown for brand buyers.'),
      s('Quick seasonal updates', 'Editable files so new styles are added each season.'),
    ],
    faqs: [
      q('Should a knitwear catalog show the factory?', 'Yes, if you can. Brand buyers want proof of capacity: knitting, dyeing or stitching photos, machine counts and certifications you actually hold. One or two pages is enough.'),
      q('How do you show size charts in a knitwear catalog?', 'One standard size chart per product type, placed once in each section, rather than repeated on every page. Custom size sets are noted as available on request.'),
      q('Can the catalog be sent to buyers before a trade fair?', 'Yes. A digital PDF is ready before the printed copies, so you can email it to buyers ahead of the show and bring print copies to the stand.'),
    ],
    cta: 'Send your styles, fabrics and factory photos, and get a fixed price for your knitwear catalog.',
  },
  ludhiana: {
    overview: [
      'Ludhiana is Punjab’s largest industrial city and the centre of India’s woollen hosiery trade. Its units make sweaters, thermals, socks, shawls and knitwear for winter, alongside a large bicycle and auto parts industry.',
      'Hosiery sales follow the season. Distributors and retailers book winter stock months ahead, and they compare designs, sizes, fabrics and pack quantities. A catalog that reaches them early, in print and on WhatsApp, helps you get into their order list first.',
    ],
    benefits: [
      s('Ready before booking season', 'A planned timeline so the catalog reaches buyers on time.'),
      s('Design codes buyers can order by', 'Every style has a code, size range and colour options.'),
      s('Pack details for distributors', 'Pieces per pack and per carton beside each design.'),
      s('Men, women and kids kept separate', 'Each range is easy to find and forward.'),
    ],
    faqs: [
      q('What does a hosiery catalog cost in Ludhiana?', 'Catalog design costs ₹599 per page. A 20-page winter catalog therefore costs ₹11,980, and the page count depends on how many designs you place on each page.'),
      q('Can you design catalogs for our bicycle parts range too?', 'Yes, as a separate industrial catalog with part numbers and specifications, laid out the way the industrial catalog design page describes.'),
      q('How many designs fit on one catalog page?', 'Usually four to six for hosiery, with photo, code, sizes and colours. Fewer per page looks more premium; more per page keeps the catalog short.'),
    ],
    cta: 'Send your season’s designs and pack details, and get a fixed price before the booking season.',
  },
  panipat: {
    overview: [
      'Panipat is one of India’s largest home furnishing and textile recycling centres. Its weavers and exporters make blankets, rugs, bath mats, cushion covers, curtains and throws for importers and retailers in many countries.',
      'Importers buy by collection, size, material and price band, and they often want custom colours. A catalog that groups products into clear collections, with sizes, composition and packing, helps their buying teams pick ranges for the next season.',
    ],
    benefits: [
      s('Collections buyers can pick from', 'Products grouped by theme and season, not just by item.'),
      s('Composition and care on each page', 'Material, weight and wash care where you provide them.'),
      s('Custom options made clear', 'Colours, sizes and labels you can change, shown once.'),
      s('A catalog per importer when needed', 'Selected ranges for one buyer, from the same design files.'),
    ],
    faqs: [
      q('Do importers expect sustainability details in the catalog?', 'Many do. If you use recycled yarn or hold certifications, a short page explaining the material and the certificates you hold helps. Only include certifications you actually have.'),
      q('Can you show the same product in several colours?', 'Yes. One styled photo per product, plus swatches or small flat photos for the other colours, keeps the page clean.'),
      q('How often should a home furnishing catalog be updated?', 'Most exporters update once or twice a year, before the main buying seasons. Editable files make each update faster than the first catalog.'),
    ],
    cta: 'Send your collections, sizes and photos, and get a fixed price for your home furnishing catalog.',
  },
  bhilwara: {
    overview: [
      'Bhilwara is called the textile city of Rajasthan. Its mills and processing houses make suiting and shirting fabrics, polyester-viscose blends and yarn, sold to wholesalers, garment makers and traders across India.',
      'Fabric buyers decide on quality, composition, width, weight and shade. They also want to know the minimum order and how quickly a quality can be repeated. A catalog and shade card that answer these questions make trade meetings and agent visits shorter.',
    ],
    benefits: [
      s('Qualities with full specs', 'Composition, weight and width beside each quality.'),
      s('Shades shown accurately', 'Swatch pages planned with your printer so colours match.'),
      s('Agents carry one clear catalog', 'A printed copy for visits and a PDF for WhatsApp.'),
      s('Suiting and shirting separated', 'Each fabric family has its own section.'),
    ],
    faqs: [
      q('Can a fabric catalog replace physical swatches?', 'Not fully. Buyers still want to feel the fabric. The catalog helps them shortlist qualities so you send fewer, better-targeted swatches.'),
      q('How do you keep printed shades accurate?', 'We set up the files for your printer and recommend a printed proof before the full run, because screen colour and paper colour differ.'),
      q('Can yarn and fabric be in the same catalog?', 'They can share a company section, but yarn buyers and fabric buyers are different, so separate product sections or separate catalogs work better.'),
    ],
    cta: 'Send your qualities, compositions and shade list, and get a fixed price for your fabric catalog.',
  },
  varanasi: {
    overview: [
      'Varanasi is home to the Banarasi saree, woven in silk with zari and brocade work. Banaras brocades and sarees carry a GI tag, and weavers, master weavers and traders sell to retailers and wedding buyers across India.',
      'A Banarasi saree is bought on detail: the weave, the zari, the border and the pallu. Buyers want close-ups as well as the full drape, plus fabric, weave type and colour options. A catalog that shows this properly respects the craft and the price.',
    ],
    benefits: [
      s('Weave and zari in close-up', 'Border, pallu and body shown in detail, not only the drape.'),
      s('Organised by weave and occasion', 'Katan, organza, wedding and festive ranges in clear sections.'),
      s('Retail and wedding buyers served', 'A WhatsApp PDF for quick shortlists, print for showrooms.'),
      s('Your house name on the work', 'Buyers remember who made the saree, not only where.'),
    ],
    faqs: [
      q('How many photos does each Banarasi saree need?', 'Usually three: the full drape, a close-up of the border or pallu, and a detail of the weave or zari. Fewer photos hide the work buyers are paying for.'),
      q('Can the catalog mention the GI tag?', 'Only if you are a registered user or sell GI-certified products. In that case a short note and your registration details can go on the company page.'),
      q('Should saree catalogs show prices?', 'Many traders share prices separately, because rates change with silk and zari costs. A catalog without prices stays usable for a full season.'),
    ],
    cta: 'Send your saree range and photos, and get a fixed price for a catalog that shows the weave properly.',
  },
  bhadohi: {
    overview: [
      'Bhadohi, with nearby Mirzapur, is India’s best-known carpet belt, and Bhadohi handmade carpets carry a GI tag. Hand-knotted, hand-tufted and flat-woven rugs are made here mainly for importers and retailers in the US and Europe.',
      'Carpet buyers look at design, construction, material, knot count or pile, sizes and lead times, and most want custom colours or sizes. A catalog that shows each design with its construction details and options helps importers pick designs for their next collection.',
    ],
    benefits: [
      s('Construction shown clearly', 'Hand-knotted, tufted and flat-weave ranges labelled and kept apart.'),
      s('Design and detail photos', 'Full rug, corner close-up and pile detail for each design.'),
      s('Customisation in one place', 'Sizes, colours and materials buyers can change.'),
      s('Ready for trade fairs', 'A print run for the stand and a PDF for follow-ups.'),
    ],
    faqs: [
      q('Can a carpet catalog show room settings?', 'Yes, if you have styled photos or approved room renders. Importers like both: the rug flat for detail and in a room for scale.'),
      q('Should the catalog include the weaving process?', 'One or two pages on looms, materials and quality checks build trust with importers, especially if you hold compliance or child-labour-free certifications.'),
      q('How do you name designs so importers can reorder?', 'Each design gets a code, used the same way in the catalog, the price list and your samples, so a buyer can reorder by code alone.'),
    ],
    cta: 'Send your carpet designs, constructions and sizes, and get a fixed price for your catalog.',
  },
  agra: {
    overview: [
      'Agra is one of India’s largest footwear clusters. Units here make leather shoes, sandals, chappals and safety footwear for brands, wholesalers and exporters, alongside a large domestic market.',
      'Footwear buyers check the model, upper and sole material, construction, size run and colour options. Brands and importers also ask about lasts, minimum quantities and private label. A catalog that lays this out model by model makes the sampling stage faster.',
    ],
    benefits: [
      s('Each model shown fully', 'Side, top and sole views, so buyers see the construction.'),
      s('Size runs and materials clear', 'Upper, lining and sole on every page.'),
      s('Domestic and export ranges', 'Separate sections or catalogs, from the same files.'),
      s('Private label buyers served', 'Logo, packaging and minimums explained once.'),
    ],
    faqs: [
      q('Should men’s, women’s and kids’ footwear be in one catalog?', 'For a small range, one catalog with three sections is fine. Larger ranges work better as separate catalogs, so each buyer gets a shorter file.'),
      q('Can you design a catalog from factory sample photos?', 'Yes, if the photos are sharp and on a plain background. We clean up the background and colour, and tell you early if a model needs a reshoot.'),
      q('How do importers order from a footwear catalog?', 'By model code, colour and size run. Each page carries the code clearly, and a closing page explains minimums and how to request samples.'),
    ],
    cta: 'Send your models, materials and size runs, and get a fixed price for your footwear catalog.',
  },
  kanpur: {
    overview: [
      'Kanpur has long been one of India’s main leather centres. Its tanneries and factories make finished leather, saddlery, bags, belts, wallets and safety footwear, much of it for export.',
      'Leather goods buyers care about the leather itself: type, finish, stitching and hardware. Brands and importers also ask about dimensions, colours, lining and branding options. A catalog with close-ups and clear specifications answers these before the first sample.',
    ],
    benefits: [
      s('Leather and stitching in close-up', 'Detail photos that show quality, not only shape.'),
      s('Specs for brand buyers', 'Dimensions, materials, lining and hardware on each page.'),
      s('Saddlery and fashion kept apart', 'Each buyer type reads its own section.'),
      s('Branding options shown', 'Embossing and private label noted where you offer them.'),
    ],
    faqs: [
      q('Can tanneries use a catalog for finished leather?', 'Yes. A finished leather catalog shows each article with its finish, thickness, colours and uses, laid out like a swatch book, separate from any product catalog.'),
      q('Should the catalog mention compliance or certifications?', 'If you hold them, yes, on the company page. Importers often ask first about environmental and social compliance. Never list a certificate you do not hold.'),
      q('How many pages does a leather goods catalog need?', 'Small ranges fit in 12 to 16 pages. With several product groups, 24 pages or more is common. At ₹599 per page, a 16-page catalog costs ₹9,584.'),
    ],
    cta: 'Send your product groups, leathers and photos, and get a fixed price for your leather catalog.',
  },
  rajkot: {
    overview: [
      'Rajkot is one of Gujarat’s main engineering centres. Its units make diesel engines, pumps, machine tools, castings, auto parts and bearings, and sell to dealers, OEMs and buyers in India and abroad.',
      'Machinery buyers compare models by specification, not by photo alone. They want power, capacity, dimensions, weight and model differences in a table, plus the applications each machine suits. A catalog built around clear spec tables helps dealers sell your range correctly.',
    ],
    benefits: [
      s('Model comparison tables', 'Buyers see which model fits their job at a glance.'),
      s('Dealer-ready layout', 'One machine per page, easy to explain at the counter.'),
      s('Export and trade fair use', 'English catalog with company, testing and service pages.'),
      s('Spare parts in a later section', 'Part numbers kept separate from the main range.'),
    ],
    faqs: [
      q('What files do you need for a machinery catalog?', 'Product photos, a spec sheet or Excel for each model, any drawings you want shown, and your logo. If photos are poor, we point out which machines need a reshoot.'),
      q('Can the catalog be in Hindi or Gujarati as well?', 'Yes. The layout can be repeated in a second language, provided you supply the translated text or approve a translation before printing.'),
      q('How long does a machinery catalog take?', 'A 12 to 20 page catalog with ready specs and photos usually takes one to two weeks. Redrawing technical drawings adds time, which is set out in your quote.'),
    ],
    cta: 'Send your models and spec sheets, and get a fixed price for your machinery catalog.',
  },
  jamnagar: {
    overview: [
      'Jamnagar is known as India’s brass city. Thousands of units here make brass parts: fittings, fasteners, electrical and sanitary components, and precision turned parts for buyers in India and around the world.',
      'Brass buyers order by part number, size, thread and material grade, often from drawings. A catalog that groups hundreds of parts into families, with sizes and standards in tables, lets a purchase team find the right part and send an enquiry with the code.',
    ],
    benefits: [
      s('Hundreds of parts, easy to find', 'Parts grouped by family with an index at the front.'),
      s('Sizes and threads in tables', 'Buyers read the spec instead of asking for it.'),
      s('Custom work shown as a capability', 'Machining and finishing options for drawing-based orders.'),
      s('Export buyers covered', 'Material grades, finishes and packing in English.'),
    ],
    faqs: [
      q('Can a brass parts catalog work without a photo of every part?', 'Yes. One photo per family with a size table often works better than hundreds of small photos. Key parts can still have their own image.'),
      q('Should material grades go in the catalog?', 'Yes, if buyers ask for them. List the brass grades you actually work with and the finishes you offer, such as nickel or chrome plating.'),
      q('How do you handle custom parts in a standard catalog?', 'A capability section shows your machines, tolerances you work to and sample custom parts, so buyers know they can send drawings.'),
    ],
    cta: 'Send your part families and size lists, and get a fixed price for your brass parts catalog.',
  },
  coimbatore: {
    overview: [
      'Coimbatore is one of India’s largest centres for pumps and motors, and also makes textile machinery, wet grinders and foundry products. Its pump makers sell to dealers, farmers, builders and industry across India and abroad.',
      'Pump buyers and dealers choose by head, flow, power and application: agriculture, domestic, borewell or industrial. A catalog with clear model groups and performance data helps a dealer recommend the right pump instead of the cheapest one.',
    ],
    benefits: [
      s('Models grouped by use', 'Agricultural, domestic, borewell and industrial ranges kept apart.'),
      s('Performance data that reads easily', 'Head, flow and power in tables and curves you supply.'),
      s('Dealer and farmer friendly', 'Simple language on application pages, full specs in tables.'),
      s('Service and warranty pages', 'Support details that help dealers sell with confidence.'),
    ],
    faqs: [
      q('Can a pump catalog be made in Tamil as well as English?', 'Yes. The layout can be set in two languages if you provide or approve the Tamil text. Many dealers prefer a local-language catalog for farmers.'),
      q('Do we need a separate catalog for motors?', 'If motors are sold to a different buyer, yes. If they are sold with the pumps, a motor section at the back of the pump catalog is enough.'),
      q('What does a pump catalog cost?', 'Catalog design costs ₹599 per page. A 16-page pump catalog costs ₹9,584. Redrawing many performance curves can add time, which is fixed in your quote.'),
    ],
    cta: 'Send your pump models and performance data, and get a fixed price for your catalog.',
  },
  aligarh: {
    overview: [
      'Aligarh is India’s lock city. Its makers produce padlocks, door locks, mortise locks and builders’ hardware such as handles, hinges and fittings, sold through hardware dealers across the country.',
      'Hardware dealers stock hundreds of items and order by code, size, finish and pack quantity. They also want to show customers the range. A catalog that is organised the way a dealer’s shelf is organised makes reordering simple.',
    ],
    benefits: [
      s('Range organised like a dealer shelf', 'Padlocks, door locks and fittings in clear sections.'),
      s('Codes, sizes and finishes together', 'Everything a dealer needs to reorder.'),
      s('Counter copies for customers', 'A printed catalog customers can browse in the shop.'),
      s('Security features explained', 'Levers, keys and mechanism notes in plain words.'),
    ],
    faqs: [
      q('Should a lock catalog show keys and mechanisms?', 'For premium locks, yes: a cutaway or key photo helps explain the security level. For basic ranges, a short line on lever count or mechanism is enough.'),
      q('How do we show finishes like brass, chrome and black?', 'One product photo with small finish swatches beside it, so the page stays short and dealers still see every option.'),
      q('Can you make a price list to go with the catalog?', 'Yes. A separate price list with the same codes lets you change rates without reprinting the catalog.'),
    ],
    cta: 'Send your lock and hardware range with codes, and get a fixed price for your catalog.',
  },
  jalandhar: {
    overview: [
      'Jalandhar is one of India’s main sports goods centres. Its manufacturers make balls, protective gear, fitness equipment, team wear and accessories for many sports, and also supply hand tools and rubber goods.',
      'Sports goods buyers include retailers, distributors, schools, clubs and exporters. They want to find products by sport, see sizes and materials, and know about team or logo customisation. A catalog organised by sport helps each buyer get to their part quickly.',
    ],
    benefits: [
      s('Organised by sport', 'Each sport has its own section and colour code.'),
      s('Specs that buyers check', 'Sizes, materials and grades on each product.'),
      s('Customisation shown clearly', 'Team names, logos and colours explained once.'),
      s('School and club orders', 'A section for institutional buyers and bulk orders.'),
    ],
    faqs: [
      q('How long can a sports goods catalog be?', 'Large ranges run to 40 pages or more. Splitting by sport, or keeping a short best-sellers catalog for WhatsApp, makes it easier to share.'),
      q('Can the catalog show approval or certification marks?', 'Only those you actually hold, such as approvals from a sports body. They go on the product page with the approval name.'),
      q('Can we have a catalog for retailers and one for exporters?', 'Yes. Both can come from the same design, with different sections, prices or languages for each version.'),
    ],
    cta: 'Send your sports range and photos, and get a fixed price for your sports goods catalog.',
  },
  jamshedpur: {
    overview: [
      'Jamshedpur grew around Tata Steel and is one of India’s oldest steel cities. With the Adityapur industrial area next door, it has many fabricators, forging and casting units and auto component suppliers that work with large plants.',
      'Steel product buyers check grades, sizes, weights per metre and standards. Fabrication buyers want to see capacity, machines and past projects. A catalog that covers stock products and fabrication work separately serves both kinds of enquiry.',
    ],
    benefits: [
      s('Product data buyers trust', 'Grades, sizes and weight tables in a clear layout.'),
      s('Capability pages for projects', 'Machines, capacity and project photos for fabrication buyers.'),
      s('Vendor registration made easier', 'A catalog to attach to supplier and tender forms.'),
      s('Stock and custom work apart', 'Each buyer finds the right section quickly.'),
    ],
    faqs: [
      q('Can a steel catalog help with vendor registration?', 'Yes. Large plants and contractors often ask for a company profile or catalog with the vendor form. A clear document with capacity, certifications you hold and past work helps.'),
      q('Can you design an industrial brochure instead of a full catalog?', 'Yes. A 4 to 8 page brochure covering the company, capabilities and main products suits fabricators who do mostly custom work.'),
      q('Should weight tables follow a standard?', 'Yes. Use the standard you supply to and the figures from your own data sheets; we lay them out but do not change the numbers.'),
    ],
    cta: 'Send your products, grades and project photos, and get a fixed price for your steel catalog.',
  },
  bhilai: {
    overview: [
      'Bhilai is home to the SAIL Bhilai Steel Plant, one of India’s major integrated steel plants, known for rails and structural steel. Around it, fabricators, engineering firms and steel traders supply structures, sections and services to industry and infrastructure projects.',
      'Structural steel buyers and consultants read section sizes, weights and properties, and want proof that a fabricator can deliver at scale. A catalog with clean section drawings, tables and project pages gives them what they need for approvals.',
    ],
    benefits: [
      s('Section drawings that print well', 'Clean, consistent drawings for each section.'),
      s('Tables engineers can use', 'Sizes, weights and properties from your data.'),
      s('Project pages for consultants', 'Completed structures with scope and tonnage you confirm.'),
      s('Use for tenders and vendor lists', 'A professional document to attach to bids.'),
    ],
    faqs: [
      q('Can you show project tonnage and clients in the catalog?', 'Yes, if you confirm the figures and have permission to name clients. Otherwise we describe the project type and scope without names.'),
      q('Is a catalog or a company profile better for fabricators?', 'Fabricators doing project work usually need a company profile with capabilities and projects. Traders and stockists need a product catalog. Some need both.'),
      q('How long does a structural steel catalog take?', 'With data and drawings ready, a 12 to 20 page catalog takes one to two weeks. Redrawing many sections takes longer; the time is fixed in your quote.'),
    ],
    cta: 'Send your sections, data sheets and projects, and get a fixed price for your catalog.',
  },
  jaipur: {
    overview: [
      'Jaipur is one of the world’s largest centres for coloured gemstone cutting, and its jewellers make silver, gold, kundan, meenakari and gemstone jewellery for buyers in India and abroad. Johari Bazaar and the city’s export houses sell to retailers, wholesalers and private clients.',
      'Jewellery buyers decide on design, stone, metal and finish, and they need close, sharp photos. Wholesale buyers also want design codes, weights and order minimums. A catalog that shows each piece clearly, with codes and details, helps them order without a showroom visit.',
    ],
    benefits: [
      s('Sharp, true-colour photos', 'Stones and metal shown the way they look in hand.'),
      s('Codes, weights and metal on every piece', 'Wholesale buyers order by code.'),
      s('Lookbook or wholesale, or both', 'A styled lookbook for retail, a code catalog for trade.'),
      s('Meet in Jaipur if you prefer', 'Our studio is in Sanganer, so local jewellers can sit with us.'),
    ],
    faqs: [
      q('Can a jewellery catalog show gemstone details?', 'Yes: stone name, cut, approximate size and the metal and finish, as you provide them. Certification details can be added for pieces that carry a certificate.'),
      q('Should a jewellery catalog be kept private?', 'Many wholesale catalogs are shared only with known buyers by PDF. Designs can carry codes without prices, and prices can go in a separate list.'),
      q('Have you designed for Jaipur businesses?', 'Yes. Coding Media designed the 2026 product brochure for Helium Foils, the packaging division of Jaipur-based Helium Export Private Limited: an A4 brochure presenting 15 pharma, food and FMCG packaging lines with photos and spec tables. The work is shown in the case studies section of this site.'),
      q('What does a jewellery catalog cost?', 'Catalog design costs ₹599 per page. A 16-page jewellery catalog costs ₹9,584. Photo retouching for many pieces can add to the quote, which you get before work starts.'),
    ],
    cta: 'Send your collection, codes and photos, or visit the Sanganer studio, and get a fixed price for your jewellery catalog.',
  },
  jodhpur: {
    overview: [
      'Jodhpur is one of India’s main furniture and handicraft export hubs. Its makers work in sheesham, mango and acacia wood, iron and reclaimed timber, and ship furniture and decor to importers and retailers worldwide.',
      'Furniture importers choose by design, material, finish and dimensions, and they need to know CBM, packing and how many pieces fit a container. A catalog that gives these details for every item helps buyers plan orders before and after a trade fair.',
    ],
    benefits: [
      s('Dimensions and finishes on every item', 'Buyers compare without asking for each spec.'),
      s('CBM and packing for importers', 'Container planning made easier.'),
      s('Collections by style', 'Industrial, rustic or modern ranges in clear sections.'),
      s('Trade fair and follow-up ready', 'Print for the stand, PDF for emails after the show.'),
    ],
    faqs: [
      q('Should a furniture export catalog include CBM?', 'Yes. Importers plan containers by CBM and pieces per container, so adding packed dimensions and CBM per item saves many emails.'),
      q('Can you design for both export and Indian buyers?', 'Yes. The same design can have an export version in English with CBM and FOB notes, and a domestic version with sizes in feet and inches.'),
      q('How do you show wood and finish options?', 'One main photo per item, plus a finishes page with wood and colour swatches, referenced by code on each product page.'),
    ],
    cta: 'Send your furniture range, dimensions and packing details, and get a fixed price for your catalog.',
  },
  saharanpur: {
    overview: [
      'Saharanpur is known for its hand-carved woodwork. Carpenters and exporters here make carved furniture, boxes, screens, frames and decor in sheesham and other woods, for buyers in India and abroad.',
      'Carving is the selling point, so buyers want to see detail, not just shape. They also ask about wood type, finish, sizes and whether a design can be changed. A catalog that shows the carving up close, with dimensions, helps buyers trust the work from a distance.',
    ],
    benefits: [
      s('Carving shown up close', 'Detail photos next to the full piece.'),
      s('Wood, finish and size listed', 'Every item has the specs buyers check.'),
      s('Custom work explained', 'Sizes and designs you can change, shown once.'),
      s('Gift and decor ranges', 'Small items grouped for retailers and gifting buyers.'),
    ],
    faqs: [
      q('How do you photograph carved wood for a catalog?', 'Side light brings out the carving. If you shoot the photos yourself, we send a short guide; editing then corrects colour without hiding the wood grain.'),
      q('Can small items and furniture share one catalog?', 'Yes, in separate sections. Gift and decor buyers rarely want large furniture, so some makers keep two short catalogs instead.'),
      q('Do importers need packing details for wooden items?', 'Yes, especially for export: packed dimensions, weight and pieces per carton help buyers plan shipping.'),
    ],
    cta: 'Send your carved range and photos, and get a fixed price for your woodcraft catalog.',
  },
  moradabad: {
    overview: [
      'Moradabad is India’s brass city for metal handicrafts. Its exporters make decor, lighting, tableware, planters and gift items in brass, iron, aluminium and steel, and ship them to retailers and importers in many countries.',
      'Metal decor buyers choose by design, material, finish and size, and they plan orders by carton and container. A catalog that shows scale, finishes and packing for every item makes buying meetings and trade fair follow-ups much faster.',
    ],
    benefits: [
      s('Finishes shown accurately', 'Antique, polished and coated finishes in true colour.'),
      s('Scale buyers can understand', 'Sizes and styled photos show how big each piece is.'),
      s('Packing for container planning', 'Carton sizes and pieces per carton on each item.'),
      s('Seasonal collections', 'Christmas, garden or tableware ranges in their own sections.'),
    ],
    faqs: [
      q('How often do Moradabad exporters update their catalog?', 'Most update before each main trade fair or buying season. With editable files, new designs are added and old ones removed without starting again.'),
      q('Can the catalog show materials other than brass?', 'Yes. Iron, aluminium and steel items can sit in their own sections, with the material named on every page so buyers are never unsure.'),
      q('Can you make a catalog for a single buyer’s selection?', 'Yes. A short catalog with only the items one importer picked is quick to make from the main catalog files.'),
    ],
    cta: 'Send your metal decor range, finishes and packing details, and get a fixed price for your catalog.',
  },
  meerut: {
    overview: [
      'Meerut is one of India’s major sports goods centres, best known for cricket equipment: bats, balls, pads, gloves and helmets, along with other sports gear, sold to dealers, academies and exporters.',
      'Cricket buyers compare willow type and grade, weight, size and the protective gear range. Academies and clubs ask about team orders and branding. A catalog that lists each product by grade and size helps dealers explain the difference between ranges.',
    ],
    benefits: [
      s('Bats listed by willow and grade', 'Buyers see why one bat costs more than another.'),
      s('Sizes and weights in tables', 'Junior to senior sizes in one clear layout.'),
      s('Protective gear grouped', 'Pads, gloves and helmets as matched sets.'),
      s('Academy and club orders', 'Team branding and bulk options explained.'),
    ],
    faqs: [
      q('Should English willow and Kashmir willow bats be in separate sections?', 'Yes. Buyers shop by willow first, so separate sections with grades inside each make the range easier to understand.'),
      q('Can the catalog carry player or team endorsements?', 'Only endorsements you have in writing. Without them, the catalog should show the product and its specs, not player names.'),
      q('Is a WhatsApp catalog useful for cricket gear?', 'Yes. Dealers and coaches forward PDFs before the season. A light PDF version of the catalog is part of the delivery.'),
    ],
    cta: 'Send your cricket range with grades and sizes, and get a fixed price for your catalog.',
  },
  chittoor: {
    overview: [
      'Chittoor district in Andhra Pradesh is a major mango-growing area, and its processing units turn Totapuri and other varieties into pulp and concentrate for beverage makers in India and overseas.',
      'Pulp buyers are food and beverage companies. They buy on variety, Brix, acidity, packing (aseptic or canned) and the food safety certifications a plant holds. A product catalog that sets out each product’s specifications and packing helps their purchase and quality teams shortlist you.',
    ],
    benefits: [
      s('Specifications buyers check', 'Brix, acidity and packing beside each product.'),
      s('Plant and quality pages', 'Processing, testing and certifications you hold.'),
      s('Export-ready English layout', 'For importers and international trade fairs.'),
      s('Season planning', 'Availability windows shown so buyers book early.'),
    ],
    faqs: [
      q('What should a fruit pulp catalog include?', 'Each product’s variety, Brix, acidity and other specifications you test for, packing formats and shelf life, plus a plant and quality section with certifications you actually hold.'),
      q('Can the catalog show other fruits we process?', 'Yes. Guava, papaya or other pulps can each have a product page in the same format as mango.'),
      q('Should prices be in a pulp catalog?', 'Usually not. Pulp prices change with each season’s crop, so they are better sent as a separate offer.'),
    ],
    cta: 'Send your products, specifications and plant photos, and get a fixed price for your catalog.',
  },
  'yamunanagar-jagadhri': {
    overview: [
      'Yamunanagar is one of India’s largest plywood and veneer centres, with hundreds of units making plywood, blockboard, flush doors and veneers. Neighbouring Jagadhri is known for metal utensils and metal sheet products.',
      'Plywood buyers are dealers, contractors and interior designers. They check grade, thickness, sizes, core and the standard each board meets. Utensil buyers check material, gauge and sizes. A clear catalog for each trade helps dealers sell the right product.',
    ],
    benefits: [
      s('Grades and thickness in one table', 'Dealers read options without calling.'),
      s('Standards and warranties stated', 'Only the standards and warranties you offer.'),
      s('Utensil ranges by material', 'Steel, aluminium and brass items kept apart.'),
      s('Counter copies for dealers', 'Printed catalogs for showrooms and a WhatsApp PDF.'),
    ],
    faqs: [
      q('What does a plywood catalog cost?', 'Catalog design costs ₹599 per page. A 12-page plywood catalog costs ₹7,188. Most plywood catalogs are short, because grades and sizes fit in tables.'),
      q('Can laminates and doors go in the plywood catalog?', 'Yes. Flush doors, blockboard and laminates can each have a section, with the main plywood grades first.'),
      q('How do you show utensils with many sizes?', 'One photo per product with a size and gauge table below it, so a 20-size range fits on one page.'),
    ],
    cta: 'Send your plywood grades or utensil range, and get a fixed price for your catalog.',
  },
  surat: {
    overview: [
      'Surat is India’s largest centre for synthetic textiles and one of the world’s biggest diamond cutting and polishing centres. Textile traders sell sarees, dress materials and fabrics, while diamond firms and jewellers sell to the trade.',
      'Textile buyers look at fabric, design, colours and set sizes, and order fast through agents and WhatsApp. Diamond and jewellery buyers want sharp images and exact specifications, shared privately. Each trade needs its own catalog style.',
    ],
    benefits: [
      s('Fast catalogs for textile launches', 'New designs ready for WhatsApp and agents quickly.'),
      s('Set and colour details clear', 'Pieces per set and colour options on each design.'),
      s('Private diamond and jewellery catalogs', 'Shared by PDF only with known buyers.'),
      s('One team for both trades', 'Separate catalogs, the same reliable process.'),
    ],
    faqs: [
      q('How quickly can a saree or dress material catalog be ready?', 'A short catalog with ready photos takes about one week. For regular launches, a fixed template makes each new catalog faster.'),
      q('What does a textile catalog cost in Surat?', 'Catalog design costs ₹599 per page. A 20-page design catalog costs ₹11,980, and each later launch on the same template is quicker.'),
      q('Can a diamond catalog show grading details?', 'Yes: shape, carat, colour, clarity and certificate number for stones that carry one, laid out in a table and shared privately.'),
    ],
    cta: 'Send your designs or stone list, and get a fixed price for your Surat catalog.',
  },
}
