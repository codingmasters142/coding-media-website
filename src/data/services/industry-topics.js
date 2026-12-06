// Industry topics from the owner's 60-topic brief (6 Dec 2026) that are
// answered on an existing page instead of a page of their own, because the
// broader page already meets that buyer's need. index.js merges each entry
// into its page: the topic cards go first in the industries section (replacing
// the generic cards listed in `drop`), the FAQ is added before the closing
// questions and `related` links the page to its new industry pages.
const i = (icon, label, text) => ({ icon, label, text })

export const INDUSTRY_TOPICS = {
  'website-development': {
    drop: ['Professional services websites'],
    items: [
      i('Scales', 'Law firm websites', 'Practice area pages, lawyer profiles and a consultation request form, written to suit Bar Council rules on advertising.'),
      i('PencilRuler', 'Architecture portfolio websites', 'Large project galleries by type and location, with project notes and an enquiry form for new commissions.'),
    ],
    faq: {
      q: 'Do you build websites for law firms and architects?',
      a: 'Yes. Law firm sites focus on practice areas, lawyer profiles and a consultation form, worded to stay within Bar Council rules on advertising. Architecture sites are built around large project galleries that you can update. Both start from our website price and are quoted after we see your page list.',
    },
    related: ['real-estate-website', 'restaurant-website', 'school-website', 'hotel-website'],
  },
  'hospital-website': {
    drop: ['Diagnostic labs'],
    items: [
      i('CalendarCheck', 'Hospitals with online appointments', 'Doctor-wise slots or appointment requests that reach your front desk, with a confirmation message to the patient.'),
      i('Flask', 'Diagnostic labs', 'Test search, prices, home collection and online test booking. See our diagnostic lab website service.'),
    ],
    faq: {
      q: 'Can patients choose a doctor and a time slot when booking?',
      a: 'Yes. We can show each doctor’s OPD days and let patients request or book a slot, or connect the hospital management or booking software you already use. Your front desk confirms each appointment, and the patient gets a confirmation by SMS, email or WhatsApp.',
    },
    related: ['diagnostic-lab-website', 'dental-social-media'],
  },
  'catalog-website': {
    drop: ['Hospital and clinic websites', 'School and college websites', 'Hotel and restaurant websites'],
    items: [
      i('Gear', 'Machinery manufacturers', 'A product catalog website with machine pages, spec tables, brochure downloads and dealer enquiry forms.'),
      i('Handshake', 'Dealer and distributor networks', 'A dealer enquiry form, a dealer locator and a separate price list for registered dealers.'),
    ],
    faq: {
      q: 'Can machinery buyers download specifications and contact a dealer?',
      a: 'Yes. Each machine page can carry its specification table and a PDF brochure to download, plus an enquiry form that asks for the buyer’s city so it can go to the right dealer. We built websites with product catalogs for AS Technology and Aditya Enterprises.',
    },
    related: ['industrial-catalogue-design', 'lighting-catalog-design'],
  },
  'e-commerce-website-design': {
    drop: ['Jewellery stores'],
    items: [
      i('Diamond', 'Jewellery stores', 'Purity, weight, size guides and secure checkout. See our jewellery e-commerce website service.'),
    ],
    related: ['jewellery-ecommerce-website', 'restaurant-website'],
  },
  'social-media': {
    drop: ['Hospitals and clinics', 'Schools and coaching', 'Furniture and interiors', 'Professional services'],
    items: [
      i('Scissors', 'Beauty salons', 'Instagram management with reels of looks, offers and booking links for each service.'),
      i('Barbell', 'Gyms and fitness studios', 'Monthly packages of trainer reels, member stories you have consent for and trial class ads.'),
      i('TShirt', 'Fashion boutiques', 'Instagram marketing for new arrivals, styling reels and DM orders.'),
      i('Couch', 'Interior designers', 'Before and after projects and lead ads that ask for property type, size and budget.'),
      i('Gift', 'Wedding planners', 'Event highlight reels, vendor tags and enquiry ads in the wedding season.'),
      i('Airplane', 'Travel agencies', 'Package posts, destination reels and lead ads timed to holiday seasons.'),
      i('LinkedinLogo', 'IT consulting companies', 'LinkedIn company page management, case posts and posts from founders for B2B leads.'),
      i('Tooth', 'Dental clinics', 'Treatment posts and local ads. See our social media marketing for dentists.'),
    ],
    faq: {
      q: 'Do you offer social media packages for salons, gyms, boutiques and travel agencies?',
      a: 'Yes. Each plan is built around how that business gets customers: booking links for salons, trial class ads for gyms, DM orders for boutiques, seasonal packages for travel agencies and LinkedIn for IT consulting firms. The monthly price depends on posts, reels and ad management, and ad spend is separate.',
    },
    related: ['dental-social-media', 'coaching-social-media', 'car-dealer-facebook-ads'],
  },
  'industrial-catalogue-design': {
    drop: ['Tools and hardware'],
    items: [
      i('Car', 'Automotive spare parts', 'Part catalogs with part numbers, vehicle fitment tables and photos, so dealers order the right part.'),
      i('Wrench', 'Industrial fasteners', 'Bolt, nut and screw ranges with size, thread, grade and finish tables on every page.'),
    ],
    faq: {
      q: 'Can you design auto parts and fastener catalogs with large size tables?',
      a: 'Yes. We lay out part numbers, vehicle fitment, sizes, threads, grades and finishes in one table style used on every page, working from your Excel sheet. Your team checks the figures on the proof. Large tables may need more pages, which is reflected in the per-page quote.',
    },
    related: ['lighting-catalog-design', 'tile-sanitaryware-catalog-design'],
  },
  'electrical-catalogue-design': {
    drop: ['LED and commercial lighting'],
    items: [
      i('Plug', 'Electrical equipment makers', 'Switchgear, panels, transformers and cables with rating tables and certifications for contractors and dealers.'),
      i('Lightbulb', 'LED and lighting brands', 'Series pages with wattage and size tables. See our lighting catalog design service.'),
    ],
    faq: {
      q: 'Do you design catalogs for switchgear, panels and transformers?',
      a: 'Yes. Electrical equipment catalogs need ratings, model codes, dimensions and certifications in tables that contractors and dealers can compare. We have designed brochures for Microtek Transformers and a catalog for TSS Vision, and we work from your data sheets.',
    },
    related: ['lighting-catalog-design'],
  },
  'mattress-catalogue-design': {
    items: [
      i('Handshake', 'Mattress dealer catalogs', 'A catalog for dealers with every model’s layers, firmness, sizes and dealer price list in one place.'),
    ],
    faq: {
      q: 'Can you design a mattress catalog for our dealers with a separate price list?',
      a: 'Yes. The dealer catalog shows each model’s layers, firmness, thickness and size chart, and the price list is designed as a separate PDF so you can update prices without changing the catalog.',
    },
    related: ['furniture-catalog-design'],
  },
  'packaging-design': {
    drop: ['Food and snacks packaging', 'Cosmetics and skincare packaging'],
    items: [
      i('CookingPot', 'Packaged food brands', 'Pouches, boxes and labels with FSSAI details, nutrition tables and variant colours for each flavour.'),
      i('Drop', 'Cosmetics and skincare', 'Boxes, bottles, tubes and jars. See our cosmetics packaging design service.'),
      i('GameController', 'Toy brands', 'Toy boxes with age grading, safety marks and window cut-outs set on the printer’s dieline.'),
    ],
    faq: {
      q: 'Do you design packaging for food brands and toys?',
      a: 'Yes. Food packaging needs space for FSSAI details, ingredients and nutrition, with a colour for each variant. Toy boxes need age grading, safety marks and often a window cut-out. We design on your printer’s dieline, and your compliance team confirms the legal text.',
    },
    related: ['cosmetics-packaging-design'],
  },
  'label-design': {
    drop: ['Real estate', 'Schools and coaching'],
    items: [
      i('Wine', 'Beverage brands', 'Bottle and can labels for juices, water, soft drinks and other beverages, sized to the container and the labelling machine.'),
    ],
    faq: {
      q: 'Can you design labels for beverage bottles and cans?',
      a: 'Yes. We size the label to your bottle or can and the printer’s template, and keep the brand, flavour and legal information readable on a curved surface. Each flavour or pack size gets its own print-ready file.',
    },
    related: ['cosmetics-packaging-design'],
  },
  'book-cover-design': {
    items: [
      i('Books', 'Book publishers', 'Cover and interior layout design for a list of titles: typesetting, chapter openers and print-ready files in one series style.'),
    ],
    faq: {
      q: 'Do you design book interiors for publishers?',
      a: 'Yes. Along with covers, we typeset interiors: chapter openers, headings, page numbers, tables and images, set to your trim size and printer’s margins. Publishers with several titles get a series style so new books follow the same layout.',
    },
  },
  'graphic-design': {
    drop: ['Real estate', 'Hospitals and clinics', 'Schools and coaching'],
    items: [
      i('GameController', 'Gaming studios', 'Outsourced graphic design: store page art, social creatives, UI assets and promo banners to your style guide.'),
      i('Heartbeat', 'NGOs and nonprofits', 'Annual report design with impact numbers, stories and donor pages, in print and PDF.'),
      i('Megaphone', 'Event organisers', 'Event branding: stage backdrops, standees, signage, badges and social creatives in one look.'),
      i('ShieldCheck', 'Insurance companies', 'Sales collateral such as plan leaflets, comparison sheets and agent presentations.'),
      i('Television', 'Consumer electronics brands', 'Monthly graphic design for product launches, marketplace images and social posts.'),
    ],
    faq: {
      q: 'Can we hire you for monthly or outsourced graphic design?',
      a: 'Yes. Brands, gaming studios and agencies hire us for a set number of designs each month, such as social creatives, marketplace images, banners and presentations, following their style guide. NGOs and event organisers usually book per project, such as an annual report or event signage.',
    },
    related: ['cosmetics-packaging-design', 'pharma-brochure-design'],
  },
  'company-profile-design': {
    drop: ['Contractors and equipment', 'Real estate and construction'],
    items: [
      i('HardHat', 'Construction companies', 'Company profiles with completed projects, ongoing sites, equipment, safety records and client list for tenders.'),
      i('Truck', 'Logistics companies', 'Profiles that show your fleet, warehouses, routes, network map and industries served.'),
    ],
    faq: {
      q: 'Can you design company profiles for construction and logistics companies?',
      a: 'Yes. Construction profiles usually need a project list with photos, equipment and certifications for tenders. Logistics profiles show fleet, warehouses and a route or network map. We lay out the details you provide and you verify every figure before print.',
    },
  },
  'brochure-design': {
    drop: ['Jewellery brochure', 'Furniture and interior brochure', 'Event and exhibition brochure'],
    items: [
      i('SolarPanel', 'Solar companies', 'Brochures that explain rooftop or plant options, panel and inverter specs, subsidy steps and service.'),
      i('GraduationCap', 'Universities', 'Admission brochures with courses, eligibility, fees, campus and placement details you can verify.'),
      i('Plant', 'Farm equipment suppliers', 'Sales brochures with machine photos, specifications and dealer contacts in simple language.'),
      i('Drop', 'Water treatment companies', 'Plant brochures with process diagrams, capacities and project references.'),
      i('ShieldCheck', 'Security agencies', 'Service brochures for guarding, CCTV and training, with licences and client sectors.'),
      i('Buildings', 'Exhibition stand builders', 'Portfolio brochures of past stands with sizes, shows and build capabilities.'),
      i('Sparkle', 'Commercial cleaning companies', 'Service brochures with cleaning plans, equipment and industries served.'),
    ],
    faq: {
      q: 'Do you design brochures for solar, water treatment and security companies?',
      a: 'Yes. We design brochures for technical and service businesses, including solar installers, water treatment plants, security agencies, cleaning companies, farm equipment suppliers, universities and exhibition stand builders. Each one is planned around what that buyer needs to compare, from specifications to licences and past projects.',
    },
    related: ['pharma-brochure-design'],
  },
  'whatsapp-ai-agent': {
    drop: ['Startups and SaaS', 'Professional services'],
    items: [
      i('PawPrint', 'Veterinary clinics', 'Appointment booking for vaccinations, check-ups and grooming, with reminders for the next vaccine.'),
      i('Toolbox', 'Appliance repair companies', 'Service booking with appliance type, brand, problem and address, sent to your technicians.'),
      i('ShoppingCart', 'Online grocery stores', 'Order tracking on WhatsApp: customers send their order number and get the current status.'),
      i('Car', 'Car service centres', 'Service slot booking and reminders. See our WhatsApp booking agent for car service.'),
    ],
    faq: {
      q: 'Can a WhatsApp AI agent book vet appointments or appliance repairs?',
      a: 'Yes. The agent asks for the details your team needs, such as the pet and the reason for the visit, or the appliance, brand, problem and address, and offers the slots you set. For grocery stores it can look up an order and reply with its status, if your store system shares that data.',
    },
    related: ['car-service-whatsapp-agent', 'recruitment-screening-agent'],
  },
  'lead-generation-agent': {
    drop: ['Startups and SaaS'],
    items: [
      i('Bank', 'Loan distribution agencies', 'A WhatsApp agent that asks loan type, amount, income and city, and sends qualified leads to your loan advisors.'),
    ],
    faq: {
      q: 'Can the agent qualify loan leads before our advisors call?',
      a: 'Yes. It asks the questions your advisors use, such as loan type, amount, monthly income, employment and city, and marks leads that match your lenders’ criteria. It does not approve loans or collect bank or identity documents in the chat.',
    },
    related: ['chemical-quotation-agent'],
  },
  'ai-chatbot': {
    drop: ['Startups and SaaS', 'Professional services'],
    items: [
      i('Key', 'Property management companies', 'Tenant support for rent questions, maintenance requests and notices, with tickets passed to your team.'),
      i('Buildings', 'Coworking spaces', 'Answers on plans, prices and amenities, and tour bookings in the slots you set.'),
      i('Phone', 'Telecom providers', 'Customer support for plans, bills, connection issues and complaint tickets, with handover to agents.'),
    ],
    faq: {
      q: 'Can an AI chatbot handle tenant requests or telecom support?',
      a: 'Yes. For property managers it answers rent and policy questions and logs maintenance requests. For coworking spaces it shares plans and books tours. For telecom providers it answers plan and billing questions and opens complaint tickets. In every case it hands the chat to your team when it should.',
    },
    related: ['car-service-whatsapp-agent', 'recruitment-screening-agent'],
  },
}
