// Own material for the industry, landing and software pages (7 Dec 2026).
// A content review found these pages shared 55 to 62% of their wording with
// each other, because the process, quick answers and closing FAQs came from
// the same templates. Pages marked unique: true (industryPage(), sw() and the
// four landing pages) now take their process from here, build their quick
// answers from their own data (answers.js uniqueAnswers) and drop the
// category FAQs. No page was removed.
//
// steps: the process for that industry, four steps.
// pricePages: a worked example for per-page catalog pricing (pages x rate).
//   It is arithmetic on the owner's published rate, not a claim about a
//   typical catalog.
// caseStudy: the real project from src/data/projects.js that is closest to
//   the page, with a line saying how it relates. Only real projects.

const s = (title, text) => ({ title, text })

export const INDUSTRY_OWN = {
  // Catalog design (landing pages)
  'industrial-catalogue-design': {
    steps: {
      sub: 'How a machine or parts range becomes a catalog engineers can order from.',
      items: [
        s('Collect the technical data', 'You send spec sheets, drawings and photos for each product line. We list every field that has to appear, such as model, capacity, size and power.'),
        s('Fix one spec table', 'We design a single table layout and test it on your longest and shortest product, so every page reads the same way.'),
        s('Lay out the range', 'Products are grouped by line or application, with section tabs and an index, and photos are cleaned up to match.'),
        s('Check numbers and hand over', 'Your team checks every value before final files. You get the print PDF, a WhatsApp PDF and editable files for the next update.'),
      ],
    },
    pricePages: 28,
    caseStudy: { slug: 'steel-fabrication-catalogue-design', note: 'An industrial catalog we designed for a steel fabrication company, with project photos and capability pages.' },
  },
  'electrical-catalogue-design': {
    steps: {
      sub: 'How switches, wires, panels or fittings become a catalog dealers can quote from.',
      items: [
        s('List the ranges and ratings', 'You share your product list with codes, ratings, pack sizes and any certification marks you are allowed to print.'),
        s('Design the product grid', 'We set one grid for codes, ratings and pack quantities, so a dealer can find a part by code or by rating.'),
        s('Add range pages', 'Each range gets an opening page with its use, then product tables. Wiring or mounting diagrams are redrawn where you supply them.'),
        s('Proof and deliver', 'You check codes and ratings line by line. Final files come as a print PDF and a light PDF for WhatsApp groups.'),
      ],
    },
    pricePages: 36,
  },
  'digital-catalog-design': {
    steps: {
      sub: 'How a product range becomes an e-catalog buyers can tap through on a phone.',
      items: [
        s('Plan the screen version', 'You send your product list and photos and say where the catalog will be read: WhatsApp, email, a flipbook link or your website.'),
        s('Design for the screen', 'Pages are laid out so text and prices are readable on a phone, with one product grid used throughout.'),
        s('Add the links', 'A clickable contents page, links to each section, and tap-to-call, WhatsApp, email and website buttons are added and tested.'),
        s('Check and hand over', 'You check every page and link. You get the interactive PDF, a print version if you need one, and the editable files.'),
      ],
    },
    pricePages: 12,
  },
  'luxury-catalog-lookbook-design': {
    steps: {
      sub: 'How a premium collection becomes a catalog or lookbook that sells the look as well as the product.',
      items: [
        s('Agree the mood', 'You share the collection, your best photos and two or three catalogs or lookbooks you admire, and we agree the look before any page is designed.'),
        s('Choose the hero pages', 'The strongest photos are picked for full-page and opening spreads; product detail pages follow in a quieter grid.'),
        s('Set the type and finish', 'Fonts, spacing and paper or finish notes for the printer are fixed so the catalog feels premium in the hand.'),
        s('Proof and deliver', 'You check names, codes and prices. You get the print-ready file, a PDF to share and the editable files.'),
      ],
    },
    pricePages: 16,
  },
  'ppt-presentation-design': {
    steps: {
      sub: 'How your content becomes a deck your team can present and edit.',
      items: [
        s('Share the content', 'You send your existing slides, notes or document, your logo and the meeting the deck is for.'),
        s('Plan the slides', 'The content is split into one idea per slide and the order is agreed before design starts.'),
        s('Design the master and slides', 'A slide master with your fonts and colours is built first, then every slide, charts and icons included.'),
        s('Review and hand over', 'You check the deck in PowerPoint, ask for changes, then get the editable PPTX and a PDF copy.'),
      ],
    },
    pricePages: 15,
  },
  'pitch-deck-design': {
    steps: {
      sub: 'How a founder\'s story and numbers become a deck investors can follow in a few minutes.',
      items: [
        s('Read your story and numbers', 'You send your current deck or notes: problem, product, market, traction, team and how much you are raising.'),
        s('Fix the slide order', 'The story is set in the order investors expect, one point per slide, before any design work.'),
        s('Design the deck', 'Numbers become charts, the product gets clear screenshots or photos, and every slide uses one consistent style.'),
        s('Send-ahead and pitch versions', 'You get an editable deck to present and a PDF that reads well when an investor opens it alone.'),
      ],
    },
    pricePages: 12,
  },
  'magazine-design': {
    steps: {
      sub: 'How articles and photos become a finished issue ready for print or screen.',
      items: [
        s('Plan the issue', 'You share the articles, photos, ads and page count, and the flat plan for the issue is agreed.'),
        s('Set the design system', 'Cover style, page grid, fonts and section openers are designed once, so every issue looks related.'),
        s('Lay out the pages', 'Each article is set with its photos, headings and pull quotes, and ads go into their agreed spaces.'),
        s('Proof and deliver', 'You mark corrections on the PDF. You get the print-ready file, a digital PDF and the open files.'),
      ],
    },
    pricePages: 24,
  },
  'mattress-catalogue-design': {
    steps: {
      sub: 'How a mattress range becomes a catalog that helps a dealer close a sale.',
      items: [
        s('Gather each model', 'You send the layers, comfort level, thickness options, sizes and warranty for every model, with any photos you have.'),
        s('Plan the comparison', 'We decide how models sit side by side, usually by comfort level or price band, so buyers can narrow down quickly.'),
        s('Design model pages', 'Each model gets a bedroom photo, a layer cutaway and a size and thickness chart in the same position on the page.'),
        s('Final files for dealers', 'After your checks you get the print file and a WhatsApp PDF that showroom staff can send while the customer is still in the shop.'),
      ],
    },
    pricePages: 12,
  },
  'company-profile-design': {
    steps: {
      sub: 'How your company story, capacity and clients become a profile buyers read.',
      items: [
        s('Interview and collect', 'A short call to understand what you make, who you supply and what buyers usually ask before they place a first order.'),
        s('Write the page plan', 'We agree what each page does: about, products or services, facilities, certifications, clients you can name and contact.'),
        s('Design and edit', 'Pages are designed in your brand style and the text is tightened so a buyer understands your business in a few minutes.'),
        s('Print and PDF versions', 'You get a print-ready profile and a smaller PDF to attach to tender bids, emails and WhatsApp messages.'),
      ],
    },
  },

  // Catalog design (industry pages)
  'furniture-catalog-design': {
    steps: {
      sub: 'How a furniture range becomes a catalog dealers and interior buyers order from.',
      items: [
        s('Sort the range', 'You send product codes, sizes, materials and photos. We group them by room or collection the way your dealers place orders.'),
        s('Set the product layout', 'One layout is fixed for photo, code, dimensions and finish options, and tested on your largest and smallest piece.'),
        s('Build the finish pages', 'Wood finishes, laminates and fabrics are put together on swatch pages, each with its own code.'),
        s('Check and hand over', 'You check sizes and codes before the final print file, WhatsApp PDF and an optional separate price list.'),
      ],
    },
    pricePages: 24,
  },
  'lighting-catalog-design': {
    steps: {
      sub: 'How a lighting range becomes a catalog that architects and dealers can specify from.',
      items: [
        s('Collect the specifications', 'You send wattage, lumen output, colour temperature, beam angle, IP rating and sizes for each fitting, with product photos.'),
        s('Design the spec block', 'We fix one block for these values and the product code, so every fitting can be compared at a glance.'),
        s('Show the light in use', 'Ranges open with an application photo or render, such as a ceiling, a facade or a shop, followed by the product pages.'),
        s('Verify and deliver', 'Your team checks every value. You get the print catalog, a WhatsApp PDF and the editable source files.'),
      ],
    },
    pricePages: 32,
    caseStudy: { slug: 'led-lighting-catalogue-design', note: 'The LED lighting catalog we designed for AG Light, with product codes, sizes and application photos.' },
  },
  'textile-catalog-design': {
    steps: {
      sub: 'How fabric qualities become a catalog buyers can shortlist from.',
      items: [
        s('Collect the qualities', 'You send each fabric with its quality name, composition, GSM, width, finish and colour range, plus swatch photos.'),
        s('Design the fabric page', 'One page layout is set for the swatch, the technical details and the colours, so every quality reads the same way.'),
        s('Group the collection', 'Fabrics are grouped by use, such as sportswear, shirting or home textiles, with an index at the front.'),
        s('Colour check and files', 'Swatch colours are checked against your samples before the print file and WhatsApp PDF are finalised.'),
      ],
    },
    pricePages: 12,
    caseStudy: { slug: 'textile-fabric-catalogue-design', note: 'The knitted fabric catalog we designed for Maral Overseas, one fabric quality per page.' },
  },
  'tile-sanitaryware-catalog-design': {
    steps: {
      sub: 'How tiles, panels or sanitaryware become a catalog that sells in a showroom.',
      items: [
        s('Collect sizes and series', 'You send each series with sizes, finishes, thickness and codes, plus product photos and any room renders.'),
        s('Plan series pages', 'Each series gets a room or facade photo and a table of sizes and finishes beside it.'),
        s('Add technical pages', 'Installation notes, pack details and care instructions go at the back, where installers and contractors look for them.'),
        s('Proof and deliver', 'After your checks you receive the print catalog and a PDF for dealers and architects.'),
      ],
    },
    pricePages: 20,
    caseStudy: { slug: 'facade-panel-catalogue-design', note: 'The closest project we have done: a facade panel catalog for Adarsh Udyog, built around series pages and building photos.' },
  },
  'handicraft-export-catalog-design': {
    steps: {
      sub: 'How a handmade range becomes a catalog overseas buyers can order from.',
      items: [
        s('Gather items and export data', 'You send item codes, sizes, materials and photos, plus carton sizes, CBM and MOQ if buyers ask for them.'),
        s('Set an export layout', 'We design a clean English layout with codes and sizes in the same place on every page.'),
        s('Add the company pages', 'Opening pages cover your workshop, materials, certifications and the markets you ship to.'),
        s('Files for fairs and email', 'You get a print file for trade fairs and a PDF small enough to email to importers.'),
      ],
    },
    pricePages: 16,
    caseStudy: { slug: 'bath-rug-catalogue-design', note: 'The closest project we have done: a bath rug and home textile catalog for Tri6, with sizes, colours and codes.' },
  },

  // Packaging and brochure (industry pages)
  'cosmetics-packaging-design': {
    steps: {
      sub: 'How a skincare or cosmetics range gets packaging that sits together on a shelf.',
      items: [
        s('Brief and dielines', 'You send the product list, bottle and box sizes, and the dielines from your printer or packaging supplier.'),
        s('One look for the range', 'We design the hero product first, then adapt the look across sizes and variants so the range looks like one brand.'),
        s('Label text and claims', 'Ingredients, usage, batch and legal text are placed in the space your printer allows. You confirm all claims and mandatory text.'),
        s('Mockups and print files', 'You approve 3D mockups, then get print-ready files for each box, bottle label and tube.'),
      ],
    },
  },
  'pharma-brochure-design': {
    steps: {
      sub: 'How a pharma product range becomes a brochure medical reps and buyers can use.',
      items: [
        s('Collect product data', 'You send composition, strengths, pack sizes and approved text for each product. We only use text your team has cleared.'),
        s('Plan by category', 'Products are grouped by therapy area or product type, with an index so a buyer can find one quickly.'),
        s('Design the product pages', 'Each product gets the same block for name, composition and pack details, with photos where you have them.'),
        s('Regulatory check and files', 'Your team checks every detail before final print and PDF files are made.'),
      ],
    },
    caseStudy: { slug: 'pharma-packaging-brochure-design', note: 'The pharma packaging brochure we designed for Helium Foils, with a numbered section and spec table for each product.' },
  },

  // Websites (industry pages)
  'real-estate-website': {
    steps: {
      sub: 'How your projects and listings become a website that brings site-visit enquiries.',
      items: [
        s('List projects and filters', 'We agree how buyers will search, such as by location, budget, plot size or property type, and which details each listing shows.'),
        s('Design listing and project pages', 'You approve the home page, a listing page and a project page with photos, map, price range and an enquiry button.'),
        s('Build and load listings', 'We build the site, add your first listings and set up enquiries to reach you on WhatsApp and email.'),
        s('Launch and train', 'The site goes live and your team is shown how to add or mark listings as sold.'),
      ],
    },
  },
  'restaurant-website': {
    steps: {
      sub: 'How your menu, photos and location become a website that brings orders and table bookings.',
      items: [
        s('Menu and ordering plan', 'We agree how people will order or book: a menu with WhatsApp ordering, links to delivery apps or a booking form.'),
        s('Design the menu pages', 'You approve the home page and menu layout, built to read well on a phone held in one hand.'),
        s('Build and add location', 'We add your menu, photos, opening hours and a map, and connect your Google Business Profile.'),
        s('Launch and menu updates', 'After launch you are shown how to change prices and dishes yourself.'),
      ],
    },
  },
  'school-website': {
    steps: {
      sub: 'How your school information becomes a website parents trust before admission.',
      items: [
        s('Plan pages for parents', 'We list what parents check before they apply: fees process, admissions, facilities, faculty, transport and contact.'),
        s('Design and approve', 'You approve the home page and the admissions page, with the enquiry form placed where parents look for it.'),
        s('Build notices and gallery', 'We add the notice board, events gallery and downloads such as the prospectus and admission form.'),
        s('Launch and staff training', 'Your office staff are shown how to post notices and photos without calling us.'),
      ],
    },
  },
  'hotel-website': {
    steps: {
      sub: 'How your rooms and location become a website that brings direct bookings.',
      items: [
        s('Rooms and booking plan', 'We agree how guests will book: an enquiry form, WhatsApp or your booking engine, and which room details to show.'),
        s('Design room pages', 'You approve the home page and a room page with photos, amenities, occupancy and a booking button.'),
        s('Build and add the area', 'We add rooms, a gallery and a location page covering nearby sights and how to reach you.'),
        s('Launch and connect', 'The site goes live with your Google Business Profile and booking links connected.'),
      ],
    },
  },
  'diagnostic-lab-website': {
    steps: {
      sub: 'How your tests, packages and collection service become a website patients book from.',
      items: [
        s('List tests and packages', 'You share your test list, health packages, home collection areas and report timelines.'),
        s('Design booking pages', 'You approve the home page and a package page with what is included, preparation needed and a booking button.'),
        s('Build and connect', 'We build the site and send bookings to WhatsApp or email. A report download link is added if your lab software supports one.'),
        s('Launch and updates', 'Your staff are shown how to change package prices and add new tests.'),
      ],
    },
  },
  'jewellery-ecommerce-website': {
    steps: {
      sub: 'How your jewellery range becomes an online store buyers trust with a high-value order.',
      items: [
        s('Catalog and pricing rules', 'We agree categories, product details such as metal, purity and weight, and whether prices are fixed or calculated from metal rates.'),
        s('Design product pages', 'You approve the home page and a product page with zoomable photos, size options and trust details such as certification and returns.'),
        s('Build store and payments', 'We build the store, load your first products and set up payment, shipping and order emails.'),
        s('Launch and handover', 'Your team is shown how to add designs, manage stock and handle orders.'),
      ],
    },
  },

  // Social media and ads (industry pages)
  'dental-social-media': {
    steps: {
      sub: 'How a dental clinic gets a steady social media presence that brings appointment calls.',
      items: [
        s('Clinic review', 'We look at your treatments, location and current pages, and agree which treatments to promote first.'),
        s('Monthly content plan', 'You approve a calendar of posts and reels: treatment explainers, clinic tour, team and patient questions.'),
        s('Create and post', 'We design and post the content, using only photos and patient stories you have consent to share.'),
        s('Monthly report', 'You get a plain report on reach, messages and calls, and what changes next month.'),
      ],
    },
  },
  'coaching-social-media': {
    steps: {
      sub: 'How a coaching institute fills batches through social media.',
      items: [
        s('Course and batch review', 'We list your courses, batch dates, fees process and results you can share, and agree which batch to fill first.'),
        s('Content calendar', 'You approve posts and reels for each stage: demo classes, faculty, results, doubt sessions and batch reminders.'),
        s('Create and post', 'We design, write and post the content, timed around admission season and batch start dates.'),
        s('Report and adjust', 'A monthly report shows enquiries and demo bookings, and the plan changes with your admission calendar.'),
      ],
    },
  },
  'car-dealer-facebook-ads': {
    steps: {
      sub: 'How a car dealership turns Facebook and Instagram ads into test drive leads.',
      items: [
        s('Stock and offer review', 'We look at the models and offers you want to push and the area your buyers come from.'),
        s('Ad and form setup', 'You approve ad creatives and a lead form asking for name, phone, model and preferred test drive time.'),
        s('Run and follow up', 'Ads run within your budget and leads reach your sales team on WhatsApp so they can call back quickly.'),
        s('Report by model', 'A report shows leads and cost per lead by model, so budget moves to the cars that sell.'),
      ],
    },
  },

  // AI agents (industry pages)
  'car-service-whatsapp-agent': {
    steps: {
      sub: 'How a workshop gets a WhatsApp agent that books service slots.',
      items: [
        s('Map the questions', 'We collect what customers ask: service cost, pickup, slot availability, job status and insurance claims.'),
        s('Connect your slots', 'The agent is set up with your service menu and connected to the sheet or software where you keep bookings.'),
        s('Test with real chats', 'Your advisors test it with real customer messages and we fix answers before launch.'),
        s('Go live with handover', 'It goes live on your WhatsApp number and hands chats to an advisor whenever a person is needed.'),
      ],
    },
  },
  'recruitment-screening-agent': {
    steps: {
      sub: 'How a hiring team gets an agent that screens applicants before the first call.',
      items: [
        s('Define the screening', 'We agree the questions and must-have criteria for each role with your HR team.'),
        s('Connect your sources', 'The agent reads applications from your form, email or job portal export and records answers in your sheet or ATS.'),
        s('Test on past applicants', 'We run it on applications you have already reviewed and compare its shortlist with your team’s.'),
        s('Launch and review', 'It goes live, and your team makes the final decision on every candidate.'),
      ],
    },
  },
  'chemical-quotation-agent': {
    steps: {
      sub: 'How a chemical trader or maker gets an agent that drafts quotations from enquiries.',
      items: [
        s('Collect pricing rules', 'You share your product list, grades, pack sizes, price logic, freight rules and payment terms.'),
        s('Build the draft quote', 'The agent reads an enquiry from email or WhatsApp and drafts a quote in your format.'),
        s('Test against old quotes', 'We compare its drafts with quotes your team has already sent and fix the rules until they match.'),
        s('Launch with approval', 'It goes live with a person approving every quote before it reaches the customer.'),
      ],
    },
  },

  // Business software
  'hospital-management-software': {
    steps: {
      sub: 'How a hospital or clinic moves from registers to one system.',
      items: [
        s('Walk the patient journey', 'We follow a patient from registration to OPD, lab, pharmacy, IPD and billing, and note where time is lost today.'),
        s('Approve key screens', 'Reception, doctor and billing staff see the main screens before development and tell us what is missing.'),
        s('Build module by module', 'Registration and OPD usually come first, then billing, pharmacy and IPD, each tested by the staff who use it.'),
        s('Train and switch over', 'Staff are trained shift by shift and old patient data is moved in before you stop the registers.'),
      ],
    },
  },
  'restaurant-pos-software': {
    steps: {
      sub: 'How a restaurant or cloud kitchen gets billing, KOT and stock in one system.',
      items: [
        s('Observe a service', 'We watch how orders move from table or counter to kitchen to bill during a busy hour.'),
        s('Approve billing screens', 'Cashiers and captains try the billing and KOT screens before development and suggest changes.'),
        s('Build and add the menu', 'We build billing, KOT, tables and stock, load your menu with GST rates and connect your printers.'),
        s('Go live on a quiet day', 'The switch happens on a slow day, with us on call through the first busy service.'),
      ],
    },
  },
  'hotel-management-software': {
    steps: {
      sub: 'How a hotel gets front desk, rooms and billing in one system.',
      items: [
        s('Map the guest stay', 'We follow a booking from enquiry to check-in, housekeeping, room service and check-out.'),
        s('Approve front desk screens', 'Your front desk team tries the booking calendar and check-in screens before development.'),
        s('Build and load rooms', 'Rooms, rates and seasons are loaded, and invoices are set up in your GST format.'),
        s('Train and go live', 'Front desk and housekeeping staff are trained, and future bookings are moved in before the switch.'),
      ],
    },
  },
  'hrms-payroll-software': {
    steps: {
      sub: 'How HR moves attendance, leave and salary out of spreadsheets.',
      items: [
        s('Collect your rules', 'We list your leave types, shifts, salary structure, deductions and approval chain.'),
        s('Approve the screens', 'HR and a few employees try the attendance, leave and payslip screens before development.'),
        s('Build and run a parallel month', 'Payroll runs alongside your current method for one month so every salary can be compared.'),
        s('Switch and train', 'Once the numbers match, employees get their logins and HR is trained on month-end steps.'),
      ],
    },
  },
  'real-estate-crm': {
    steps: {
      sub: 'How a real estate team stops losing leads between portals, calls and site visits.',
      items: [
        s('Map your lead sources', 'We list where leads come from, such as portals, ads, walk-ins and channel partners, and how each one is followed up today.'),
        s('Approve the pipeline', 'Your sales team agrees the lead stages, from new enquiry to site visit, booking and payment.'),
        s('Build and connect', 'We build the CRM, connect the lead sources that allow it and import your current leads.'),
        s('Train the sales team', 'Each salesperson is shown their follow-up list and how to log calls and visits from a phone.'),
      ],
    },
  },
  'erp-software-development': {
    steps: {
      sub: 'How a business connects purchase, stock, sales and accounts in one ERP.',
      items: [
        s('Map departments', 'We meet each department and draw how an order moves from purchase to stock, production, sales and accounts.'),
        s('Choose the first modules', 'You pick the modules that cause the most trouble today. They are built first and others follow in stages.'),
        s('Build and test with data', 'Each module is tested with your real items, parties and opening balances.'),
        s('Train and link accounts', 'Teams are trained by department, and data is exported to your accounting software if you keep it.'),
      ],
    },
  },
  'custom-crm-development': {
    steps: {
      sub: 'How a sales team gets a CRM built around the way it already sells.',
      items: [
        s('Map your sales process', 'We list your lead sources, sales stages, follow-up rules and the reports the owner wants each week.'),
        s('Approve screens', 'Salespeople try the lead list, lead detail and follow-up screens before development.'),
        s('Build and import', 'We build the CRM, import your current leads from Excel and set up WhatsApp and email reminders.'),
        s('Train and review', 'The team is trained, and after a month we adjust stages and reports from real use.'),
      ],
    },
  },
  'event-management-software': {
    steps: {
      sub: 'How an event company manages registrations, vendors and payments in one place.',
      items: [
        s('Map an event', 'We follow one event from enquiry and quotation through vendors, registrations and final settlement.'),
        s('Approve screens', 'Your coordinators try the event board and registration screens before development.'),
        s('Build and set up forms', 'We build the system, set up registration forms and payment links, and add your vendor list.'),
        s('Run the first event', 'We stay on call through your first event on the new system and fix what comes up.'),
      ],
    },
  },
  'manufacturing-management-software': {
    steps: {
      sub: 'How a factory tracks orders, production and stock without chasing people.',
      items: [
        s('Walk the shop floor', 'We follow an order from enquiry to raw material, production stages, quality check and dispatch.'),
        s('Approve screens', 'Supervisors try the job card and stock screens, including on a phone or tablet on the floor.'),
        s('Build with your BOMs', 'We build the system and load your items, bills of material and opening stock.'),
        s('Train by shift', 'Each shift is trained on its own screens and we stay on call during the first production week.'),
      ],
    },
  },
  'school-management-software': {
    steps: {
      sub: 'How a school moves admissions, fees, attendance and results into one system.',
      items: [
        s('Map the school year', 'We list your admission steps, fee heads, class structure, exam pattern and report card format.'),
        s('Approve screens', 'Office staff and teachers try the fee, attendance and marks screens before development.'),
        s('Build and load students', 'Student records, fee structures and timetables are loaded from your current sheets.'),
        s('Launch before a term', 'The switch is planned before a term starts, with staff trained and a parent login if you want one.'),
      ],
    },
  },
}
