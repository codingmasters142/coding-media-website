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
}
