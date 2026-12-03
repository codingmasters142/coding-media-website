// Content for the sub-service pages linked from the homepage service chips.
// Plain facts about the work only: no client names, numbers or results until
// the business supplies them. Each page uses one of the STEPS sets below.

const STEPS = {
  design: {
    desc: 'Four steps from your brief to final files.',
    items: [
      { title: 'Tell us what you need', text: 'Share your products, content, size and how you plan to use the design.' },
      { title: 'First draft', text: 'We send a first design based on your brand colours and content.' },
      { title: 'Changes', text: 'You send feedback and we revise the design until it is right.' },
      { title: 'Final files', text: 'You get print-ready and digital files to use straight away.' },
    ],
  },
  web: {
    desc: 'Four steps from the first call to a live website.',
    items: [
      { title: 'Plan', text: 'We talk through your business, the pages you need and what visitors should do on the site.' },
      { title: 'Design', text: 'You see the page designs first and ask for changes before any code is written.' },
      { title: 'Build', text: 'We build the site, add your content and test it on phones and desktops.' },
      { title: 'Launch and support', text: 'We put the site live, show you how to update it and stay available for fixes.' },
    ],
  },
  marketing: {
    desc: 'Four steps from the first call to monthly reports.',
    items: [
      { title: 'Review', text: 'We look at your website, current accounts and competitors.' },
      { title: 'Plan', text: 'We agree on goals, budget and what gets done each month.' },
      { title: 'Run', text: 'We do the work and adjust it as the numbers come in.' },
      { title: 'Report', text: 'You get a regular report showing what was done and what changed.' },
    ],
  },
  ai: {
    desc: 'Four steps from your idea to a working AI agent.',
    items: [
      { title: 'Understand the task', text: 'We map the questions, tasks or steps you want the agent to take over.' },
      { title: 'Build', text: 'We set up the agent with your business information and connect it to your tools.' },
      { title: 'Test', text: 'You try it with real questions and we tune the answers before launch.' },
      { title: 'Launch and improve', text: 'We put it live and keep refining it from real conversations.' },
    ],
  },
}

const page = (p) => ({
  ...p,
  path: `/${p.slug}/`,
  steps: STEPS[p.steps],
  seoTitle: `${p.title} Service in Jaipur | Coding Media`,
})

export const SERVICE_PAGES = [
  // Graphic design
  page({
    id: 'catalog-design', slug: 'catalog-design-service', steps: 'design', icon: 'BookOpen', title: 'Catalog Design',
    seoDescription: 'Product catalog design for print and PDF by Coding Media, Jaipur. Clear layouts, product photos and pricing that buyers can scan quickly.',
    intro: 'Product catalogs for print or PDF, laid out so buyers can find a product, read its details and contact you without hunting through pages.',
    offerTitle: 'What We Design', offerDesc: 'Catalogs for manufacturers, wholesalers, retailers and exporters.',
    offers: [
      { title: 'Product catalogs', text: 'Product pages with photos, codes, sizes and prices in a layout that repeats cleanly page after page.' },
      { title: 'Price lists', text: 'Short, easy-to-update price lists that go out with a catalog or on their own.' },
      { title: 'Digital PDF catalogs', text: 'Light PDF files for WhatsApp and email, with clickable contact details.' },
      { title: 'Print-ready files', text: 'Files set up with bleed and the right colour settings for your printer.' },
    ],
  }),
  page({
    id: 'brochure-design', slug: 'brochure-design-service', steps: 'design', icon: 'Books', title: 'Brochure Design',
    seoDescription: 'Company and product brochure design by Coding Media, Jaipur. Bi-fold, tri-fold and multi-page brochures for print and PDF.',
    intro: 'Company and product brochures that explain what you do in a few pages, for meetings, trade fairs and sending on WhatsApp.',
    offerTitle: 'What We Design', offerDesc: 'Brochures in the format that suits how you hand them out.',
    offers: [
      { title: 'Company profiles', text: 'A few pages on who you are, what you offer and how to reach you.' },
      { title: 'Bi-fold and tri-fold brochures', text: 'Folded brochures for counters, events and direct mail.' },
      { title: 'Product and service brochures', text: 'One brochure per product line or service, with the details buyers ask about.' },
      { title: 'PDF brochures', text: 'Digital versions sized for phones, email and WhatsApp.' },
    ],
  }),
  page({
    id: 'packaging-design', slug: 'packaging-design-service', steps: 'design', icon: 'Package', title: 'Packaging Design',
    seoDescription: 'Packaging design by Coding Media, Jaipur. Boxes, labels, pouches and stickers designed for your brand and set up for printing.',
    intro: 'Boxes, labels and pouches that look right on the shelf and carry the details your product needs to show.',
    offerTitle: 'What We Design', offerDesc: 'Packaging for food, cosmetics, retail and other consumer products.',
    offers: [
      { title: 'Box design', text: 'Mono cartons and product boxes, designed on your printer’s dieline.' },
      { title: 'Labels and stickers', text: 'Jar, bottle and product labels with room for ingredients, barcodes and MRP.' },
      { title: 'Pouch design', text: 'Stand-up and flat pouches for snacks, spices, tea and similar products.' },
      { title: 'Print-ready files', text: 'Final files checked against the dieline, ready to send to your printer.' },
    ],
  }),

  // Website development
  page({
    id: 'custom-website', slug: 'custom-website-development-service', steps: 'web', icon: 'Code', title: 'Custom Website Development',
    seoDescription: 'Custom website development by Coding Media, Jaipur. Websites coded to your requirements, fast on phones and easy to update.',
    intro: 'Websites coded for your business when a theme or page builder can’t do what you need.',
    offerTitle: 'What We Build', offerDesc: 'Custom sites for businesses with specific needs.',
    offers: [
      { title: 'Business websites', text: 'Company sites with your services, work and contact details, built from your own design.' },
      { title: 'Web portals', text: 'Sites with logins, dashboards or member areas.' },
      { title: 'Booking and enquiry forms', text: 'Forms that send enquiries to your email or WhatsApp.' },
      { title: 'Speed and SEO basics', text: 'Clean code, compressed images and proper page titles from day one.' },
    ],
  }),

  // Digital marketing
  page({
    id: 'seo', slug: 'seo-service', steps: 'marketing', icon: 'MagnifyingGlass', title: 'SEO',
    seoDescription: 'SEO service by Coding Media, Jaipur. On-page SEO, local SEO, technical fixes and content to help your website show up on Google.',
    intro: 'Search engine optimisation to help your website show up when people in your area search for what you sell.',
    offerTitle: 'What We Do', offerDesc: 'SEO work for local businesses and companies selling across India.',
    offers: [
      { title: 'On-page SEO', text: 'Page titles, descriptions, headings and content written around the searches that matter to you.' },
      { title: 'Local SEO', text: 'Google Business Profile setup and updates so you show up in map results.' },
      { title: 'Technical SEO', text: 'Fixes for speed, broken links, indexing and mobile issues.' },
      { title: 'Keyword research', text: 'A list of the searches your customers use, so the work targets the right terms.' },
    ],
  }),
  page({
    id: 'social-media', slug: 'social-media-marketing-service', steps: 'marketing', icon: 'ShareNetwork', title: 'Social Media Marketing',
    seoDescription: 'Social media marketing by Coding Media, Jaipur. Post design, content calendars, page management and paid campaigns on Instagram and Facebook.',
    intro: 'Regular posts, page management and paid campaigns on Instagram, Facebook and LinkedIn.',
    offerTitle: 'What We Do', offerDesc: 'Social media work planned month by month.',
    offers: [
      { title: 'Content calendar', text: 'A monthly plan of posts so your pages stay active.' },
      { title: 'Post and reel design', text: 'Graphics and short videos in your brand style.' },
      { title: 'Page management', text: 'Posting, profile updates and replies to comments.' },
      { title: 'Paid campaigns', text: 'Meta ads set up and adjusted to bring in enquiries.' },
    ],
  }),
  page({
    id: 'google-ads', slug: 'google-ads-service', steps: 'marketing', icon: 'Target', title: 'Google Ads',
    seoDescription: 'Google Ads management by Coding Media, Jaipur. Search, display and shopping campaigns set up and managed around your budget.',
    intro: 'Google Ads campaigns that put your business in front of people already searching for it.',
    offerTitle: 'What We Do', offerDesc: 'Campaign setup and ongoing management within your budget.',
    offers: [
      { title: 'Search campaigns', text: 'Text ads on Google search for the terms your customers use.' },
      { title: 'Display and remarketing', text: 'Banner ads that reach people who visited your site.' },
      { title: 'Shopping campaigns', text: 'Product ads for online stores, linked to your product feed.' },
      { title: 'Conversion tracking', text: 'Tracking for calls, forms and sales so you can see what the ads bring in.' },
    ],
  }),
  page({
    id: 'content-marketing', slug: 'content-marketing-service', steps: 'marketing', icon: 'Article', title: 'Content Marketing',
    seoDescription: 'Content marketing by Coding Media, Jaipur. Blog posts, website copy and newsletters written for your customers and for search.',
    intro: 'Blog posts, website copy and newsletters that answer your customers’ questions and help your pages rank.',
    offerTitle: 'What We Write', offerDesc: 'Content planned around what your customers search for.',
    offers: [
      { title: 'Blog posts', text: 'Articles on the topics your customers ask about, written with SEO in mind.' },
      { title: 'Website copy', text: 'Clear text for your home, service and about pages.' },
      { title: 'Email newsletters', text: 'Regular emails to keep past customers and leads in touch.' },
      { title: 'Content plan', text: 'A topic list and schedule so content goes out regularly.' },
    ],
  }),

  // E-commerce
  page({
    id: 'shopify', slug: 'shopify-website-development-service', steps: 'web', icon: 'ShoppingBag', title: 'Shopify Website Development',
    seoDescription: 'Shopify store development by Coding Media, Jaipur. Store setup, theme design, product upload and payment integration.',
    intro: 'Shopify stores set up with your products, payments and shipping, ready to take orders.',
    offerTitle: 'What We Build', offerDesc: 'Shopify work from new stores to changes on an existing one.',
    offers: [
      { title: 'Store setup', text: 'A new Shopify store with your domain, payments and shipping rules.' },
      { title: 'Theme design', text: 'A theme customised to your brand, or a new design built on it.' },
      { title: 'Product upload', text: 'Products, photos, variants and collections added and organised.' },
      { title: 'Apps and integrations', text: 'Reviews, WhatsApp chat, shipping and other apps set up.' },
    ],
  }),
  page({
    id: 'woocommerce', slug: 'woocommerce-website-development-service', steps: 'web', icon: 'ShoppingCart', title: 'WooCommerce Website Development',
    seoDescription: 'WooCommerce store development by Coding Media, Jaipur. WordPress online stores with Indian payment gateways and easy product management.',
    intro: 'Online stores on WordPress and WooCommerce that you can manage from one dashboard.',
    offerTitle: 'What We Build', offerDesc: 'WooCommerce stores for businesses that want full control of their site.',
    offers: [
      { title: 'Store setup', text: 'WooCommerce on WordPress with your products, tax and shipping settings.' },
      { title: 'Payment gateways', text: 'Razorpay, PayU, UPI or cash on delivery, as you need.' },
      { title: 'Custom design', text: 'Shop, product and checkout pages designed for your brand.' },
      { title: 'Maintenance', text: 'Plugin updates, backups and fixes after launch.' },
    ],
  }),
  page({
    id: 'custom-ecommerce', slug: 'custom-ecommerce-website-development-service', steps: 'web', icon: 'Storefront', title: 'Custom E-commerce Development',
    seoDescription: 'Custom e-commerce website development by Coding Media, Jaipur. Online stores built for your products, pricing and order flow.',
    intro: 'Online stores coded for your business when Shopify or WooCommerce don’t fit how you sell.',
    offerTitle: 'What We Build', offerDesc: 'Stores with custom pricing, ordering or admin needs.',
    offers: [
      { title: 'Custom storefront', text: 'Product, cart and checkout pages built from your design.' },
      { title: 'Admin panel', text: 'A dashboard to manage products, orders and customers.' },
      { title: 'B2B and bulk ordering', text: 'Dealer pricing, minimum order quantities and quote requests.' },
      { title: 'Integrations', text: 'Payment gateways, shipping partners and billing software connected.' },
    ],
  }),
  page({
    id: 'catalog-website', slug: 'catalog-website-development-service', steps: 'web', icon: 'Browser', title: 'Catalog Website Development',
    seoDescription: 'Catalog website development by Coding Media, Jaipur. Product showcase websites with enquiry buttons instead of checkout.',
    intro: 'Product websites without a checkout, where buyers browse your range and send an enquiry on WhatsApp or by form.',
    offerTitle: 'What We Build', offerDesc: 'A good fit for manufacturers, wholesalers and B2B sellers.',
    offers: [
      { title: 'Product listings', text: 'Categories, filters and product pages with photos and specifications.' },
      { title: 'Enquiry buttons', text: 'Each product sends an enquiry to WhatsApp or email.' },
      { title: 'Downloadable catalogs', text: 'PDF catalogs and price lists buyers can download.' },
      { title: 'Easy updates', text: 'An admin area to add products and change details yourself.' },
    ],
  }),

  // AI agents
  page({
    id: 'ai-chatbot', slug: 'ai-chatbot-development-service', steps: 'ai', icon: 'ChatCircleDots', title: 'AI Chatbot Development',
    seoDescription: 'AI chatbot development by Coding Media, Jaipur. Website chatbots trained on your business information to answer customer questions.',
    intro: 'Chatbots for your website that answer customer questions using your own business information.',
    offerTitle: 'What We Build', offerDesc: 'Chatbots set up for your products, services and FAQs.',
    offers: [
      { title: 'Website chatbot', text: 'A chat window on your site that answers questions any time of day.' },
      { title: 'Trained on your content', text: 'Answers come from your services, prices, policies and FAQs.' },
      { title: 'Hand-off to your team', text: 'Questions it can’t answer go to a person on your team.' },
      { title: 'Enquiry capture', text: 'Names and phone numbers collected and sent to you.' },
    ],
  }),
  page({
    id: 'whatsapp-ai-agent', slug: 'whatsapp-ai-agent-service', steps: 'ai', icon: 'WhatsappLogo', title: 'WhatsApp AI Agent',
    seoDescription: 'WhatsApp AI agent development by Coding Media, Jaipur. Automated replies, order updates and lead collection on the WhatsApp Business API.',
    intro: 'An AI agent on your WhatsApp Business number that replies to customers, shares details and passes leads to your team.',
    offerTitle: 'What We Build', offerDesc: 'WhatsApp automation on the WhatsApp Business API.',
    offers: [
      { title: 'Automatic replies', text: 'Answers to common questions about products, prices and timings.' },
      { title: 'Catalog sharing', text: 'Product details and brochures sent on request.' },
      { title: 'Order and booking updates', text: 'Confirmations and reminders sent automatically.' },
      { title: 'Team hand-off', text: 'Conversations passed to a person when needed.' },
    ],
  }),
  page({
    id: 'business-automation', slug: 'business-automation-service', steps: 'ai', icon: 'Lightning', title: 'Business Automation',
    seoDescription: 'Business automation by Coding Media, Jaipur. AI and workflow automation that takes repetitive tasks off your team.',
    intro: 'Automations that take repetitive work like data entry, follow-ups and reports off your team.',
    offerTitle: 'What We Automate', offerDesc: 'Everyday tasks that follow the same steps each time.',
    offers: [
      { title: 'Lead follow-ups', text: 'New enquiries saved to a sheet or CRM and sent a reply automatically.' },
      { title: 'Data entry', text: 'Details from forms, emails and invoices copied where they need to go.' },
      { title: 'Reports', text: 'Daily or weekly summaries created and emailed without manual work.' },
      { title: 'Tool connections', text: 'Your website, sheets, CRM and WhatsApp linked together.' },
    ],
  }),
  page({
    id: 'lead-generation-agent', slug: 'lead-generation-ai-agent-service', steps: 'ai', icon: 'Funnel', title: 'Lead Generation AI Agent',
    seoDescription: 'Lead generation AI agents by Coding Media, Jaipur. AI agents that qualify enquiries and pass ready leads to your sales team.',
    intro: 'AI agents that talk to new enquiries, ask the right questions and pass ready leads to your sales team.',
    offerTitle: 'What We Build', offerDesc: 'Agents that work on your website, WhatsApp and forms.',
    offers: [
      { title: 'Lead qualification', text: 'The agent asks about budget, timeline and requirements.' },
      { title: 'Instant replies', text: 'New enquiries get a reply straight away, even after hours.' },
      { title: 'CRM updates', text: 'Lead details saved to your CRM or Google Sheet.' },
      { title: 'Meeting booking', text: 'Qualified leads can book a call in your calendar.' },
    ],
  }),

  // UI/UX
  page({
    id: 'website-ui', slug: 'website-ui-design-service', steps: 'design', icon: 'Layout', title: 'Website UI Design',
    seoDescription: 'Website UI design by Coding Media, Jaipur. Page designs in Figma for desktop and mobile, ready for development.',
    intro: 'Website page designs for desktop and mobile, made in Figma and ready for your developers.',
    offerTitle: 'What We Design', offerDesc: 'Designs for new websites and redesigns.',
    offers: [
      { title: 'Page designs', text: 'Home, service, product and contact pages designed in your brand style.' },
      { title: 'Mobile layouts', text: 'Every page designed for phone screens as well as desktop.' },
      { title: 'Design system', text: 'Colours, fonts, buttons and components kept consistent across pages.' },
      { title: 'Developer handoff', text: 'Figma files organised so developers can build from them.' },
    ],
  }),
  page({
    id: 'app-ui', slug: 'app-ui-design-service', steps: 'design', icon: 'DeviceMobile', title: 'App UI Design',
    seoDescription: 'Mobile app UI design by Coding Media, Jaipur. Screen designs and clickable prototypes for Android and iOS apps.',
    intro: 'Screen designs and clickable prototypes for Android and iOS apps.',
    offerTitle: 'What We Design', offerDesc: 'App design from the first wireframe to final screens.',
    offers: [
      { title: 'Wireframes', text: 'Simple layouts of each screen to agree on structure first.' },
      { title: 'Screen designs', text: 'Final screens in your brand style for Android and iOS.' },
      { title: 'Clickable prototype', text: 'A Figma prototype you can tap through before development.' },
      { title: 'Developer handoff', text: 'Specs and assets ready for your app developers.' },
    ],
  }),
  page({
    id: 'ux-audit', slug: 'ux-audit-service', steps: 'marketing', icon: 'ListChecks', title: 'UX Audit',
    seoDescription: 'UX audit by Coding Media, Jaipur. A review of your website or app with a clear list of usability fixes.',
    intro: 'A review of your website or app that finds what confuses visitors and lists the fixes in order of priority.',
    offerTitle: 'What We Check', offerDesc: 'A written report you can hand to your team.',
    offers: [
      { title: 'Navigation', text: 'Whether visitors can find pages and products easily.' },
      { title: 'Forms and checkout', text: 'Steps where people drop off before sending an enquiry or order.' },
      { title: 'Mobile experience', text: 'Layout, tap targets and speed on phones.' },
      { title: 'Prioritised fixes', text: 'A list of changes ranked by effort and impact.' },
    ],
  }),
  page({
    id: 'landing-page', slug: 'landing-page-design-service', steps: 'web', icon: 'RocketLaunch', title: 'Landing Page Design',
    seoDescription: 'Landing page design by Coding Media, Jaipur. Single pages for ads and campaigns, designed to turn visitors into enquiries.',
    intro: 'Single pages for ads and campaigns, built around one offer and one clear next step.',
    offerTitle: 'What We Build', offerDesc: 'Landing pages for Google Ads, Meta ads and launches.',
    offers: [
      { title: 'Campaign pages', text: 'A page for each ad campaign, matching the ad’s message.' },
      { title: 'Enquiry forms', text: 'Short forms and WhatsApp buttons placed where visitors decide.' },
      { title: 'Fast loading', text: 'Light pages that open quickly on mobile data.' },
      { title: 'Tracking', text: 'Analytics and ad conversion tracking set up.' },
    ],
  }),
]

const BY_ID = Object.fromEntries(SERVICE_PAGES.map((p) => [p.id, p]))

// Path of a sub-service page by id, for chips and links.
export const servicePath = (id) => BY_ID[id].path
