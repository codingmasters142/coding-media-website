// Page-specific copy for the website and online store pages (6 Dec 2026).
// Before this, all 13 pages built with svc('web') shared the same process
// steps, "how to choose" answer, comparison question, "what do I need to send"
// and "can I update it" answers (up to 45% shared wording, see
// docs/SEO_AUDIT_2026-12-06.md). svc() in shared.js and quickAnswers() in
// answers.js use these when a page has an entry, and fall back to the shared
// category copy otherwise. Promises stay within src/data/legal.js: quotes
// before work, design approval before code, training at launch, support as
// written in the quote.

const steps = (sub, items) => ({ sub, items: items.map(([title, text]) => ({ title, text })) })

export const PAGE_COPY = {
  'website-development': {
    steps: steps('Four steps from your first message to a website that brings enquiries.', [
      ['Plan', 'We list your services, the pages each one needs and the action you want visitors to take, such as a call or a WhatsApp message.'],
      ['Design', 'You approve the home page and an inner page on screen before any code is written.'],
      ['Build', 'We build on the platform that suits you, WordPress, Shopify, WooCommerce or custom code, add your content and test every form.'],
      ['Launch', 'The site goes live on your domain and you get a short training session on updates.'],
    ]),
    choose: 'Ask the company which platform it recommends for you and why. The answer should depend on whether you need a simple site, a store or custom features. Open their live websites on your phone, check that the quote lists every page, and confirm that the domain and hosting will be registered in your name.',
    compare: {
      q: 'WordPress, Shopify or custom code: which is right for my business website?',
      a: 'WordPress suits service businesses that want to edit pages and blog posts themselves. Shopify suits shops that sell online and want payments and shipping handled for them. Custom code suits sites with special features, such as price calculators or dealer logins. Coding Media builds on all three, so the recommendation follows your needs.',
    },
    send: 'Your logo, a list of the services or products you offer, photos of your work or premises, your contact details and two or three websites you like. Rough notes are fine. You get a page-by-page list of anything still missing.',
    update: 'On WordPress, Shopify or WooCommerce, yes: at launch you are shown how to change text, photos and products. On a custom or static site, send the change on WhatsApp. What support covers, and the cost of bigger changes, is written into your quote.',
    whyExtra: { icon: 'DeviceMobile', title: 'Every platform, one team', text: 'The same team builds on WordPress, Shopify, WooCommerce and custom code, so you get the platform that fits your plans.' },
  },

  'static-website': {
    steps: steps('Four steps to a small, fast website with very little to maintain.', [
      ['Agree the pages', 'A static site usually has a handful of pages. We agree the list and what each page says before design starts.'],
      ['Design', 'You approve the page designs on screen before the build starts.'],
      ['Build', 'We code the pages as plain, light files, so they open quickly even on a slow mobile connection.'],
      ['Launch', 'The site goes live on your domain, the contact form is connected and every page is checked on phones.'],
    ]),
    choose: 'Pick a company that will tell you honestly whether a static site is enough or you need an editable one. Ask how text changes are handled after launch, since there is no admin panel, and what they cost. Fast-loading sites in their portfolio and a quote that lists every page are good signs.',
    compare: {
      q: 'Static website or WordPress: which should I choose?',
      a: 'A static website has no admin panel, plugins or database, so it loads faster, costs less to host and needs very little upkeep. WordPress lets your team edit pages and publish blog posts without a developer. If your content rarely changes, static is the simpler choice. If you plan to post updates often, choose WordPress.',
    },
    send: 'The text for each page, or notes we can write from, your logo, a few photos and your contact details. A static site has only a few pages, so this is usually all that is needed to start.',
    whyExtra: { icon: 'Lightning', title: 'Fast on every phone', text: 'Plain pages with no database open quickly, even on a slow mobile connection.' },
  },

  'website-redesign': {
    steps: steps('Four steps from your old site to the new one, without losing Google traffic.', [
      ['Review', 'We go through your current site and, if you share access, its Google Search Console data, to see which pages bring visits and enquiries.'],
      ['Map the URLs', 'Every old address is matched to its new page, so links and rankings carry over.'],
      ['Redesign and build', 'You approve the new designs, then the site is built with your content moved across and improved.'],
      ['Switch over', 'We launch, set up the redirects and check that old addresses open the right new pages.'],
    ]),
    choose: 'Ask how the company will protect your Google rankings, and look for a URL and redirect plan in the quote. Check that your current content is moved across and that the old site stays live until you approve the new one. Ask to see a site they redesigned and compare its speed before and after.',
    compare: {
      q: 'Should I redesign my current website or build a new one from scratch?',
      a: 'A redesign keeps your domain, the pages that already rank and the content that works, and replaces the look, speed and structure. A new build from scratch makes sense when the business has changed so much that little of the old site fits. Either way, redirects from old addresses protect the traffic you already have.',
    },
    send: 'Access to your current website and domain, your logo, and any new services, photos or text you want added. If you use Google Search Console or analytics, access to those shows which pages to protect.',
    update: 'If the new site is built on WordPress or another editable platform, yes: at launch you are shown how to change text and photos. Bigger changes are quoted on WhatsApp before any work starts.',
    whyExtra: { icon: 'ArrowsClockwise', title: 'Rankings carried over', text: 'Old addresses are matched to new pages and redirected, so the traffic you have built stays with you.' },
  },

  'fashion-website': {
    steps: steps('Four steps from your collection to a store that takes orders.', [
      ['Plan the store', 'We agree the categories, size and colour options, and whether buyers pay online, order on WhatsApp or both.'],
      ['Design', 'You approve the home page, a collection page and a product page before the build.'],
      ['Add your collection', 'Styles go in with photos, sizes, colours and prices, with size details shown on each product.'],
      ['Launch', 'We test checkout and WhatsApp orders on phones, launch, and show your team how to add new styles.'],
    ]),
    choose: 'Look at stores the company has built and add a product to the cart on your phone. Ask how sizes and colour variants are handled, whether WhatsApp ordering is included and who uploads new collections later. A quote that names the platform and the number of products set up is a good sign.',
    compare: {
      q: 'Should a fashion brand sell on its own website or only on marketplaces?',
      a: 'Marketplaces bring ready buyers, but they take a commission and decide how your brand looks. Your own website keeps the margin, the customer details and the brand story, though you need to bring visitors through Instagram, ads or search. Many labels use both: marketplaces for reach and their own store for repeat buyers.',
    },
    send: 'Your logo, product photos, and the sizes, colours and prices for each style (an Excel sheet is fine), plus your shipping and return rules.',
    update: 'Yes. At launch your team is shown how to add new styles, change prices and mark sizes out of stock. Bigger changes, such as a new feature, are quoted on WhatsApp first.',
    whyExtra: { icon: 'TShirt', title: 'Built for collections', text: 'Sizes, colours and new drops are quick to add, so the store keeps up with each season.' },
  },

  'e-commerce-website-design': {
    steps: steps('Four steps from your product list to a store that takes payments.', [
      ['Choose the platform', 'We compare Shopify, WooCommerce and a custom build for your products, budget and plans.'],
      ['Design', 'You approve the home, category, product and checkout pages before the build.'],
      ['Set up selling', 'Products, payments, shipping rates and taxes are set up and checked with a test order.'],
      ['Launch', 'We launch, check the store on phones and train your team on orders and stock.'],
    ]),
    choose: 'Place a test order on stores the company has built. Ask which platform it recommends for you and what that costs each month, who sets up payments, shipping and GST, and whose name the store account is in. A quote that lists the pages designed and the number of products set up is a good sign.',
    compare: {
      q: 'Shopify, WooCommerce or a custom store: which should I choose?',
      a: 'Shopify is the quickest to launch and looks after hosting and security for a monthly fee. WooCommerce runs on WordPress with no platform fee and full control, but needs more upkeep. A custom store suits special pricing, product builders or a link to your ERP. Coding Media builds all three, so the choice follows your products and budget.',
    },
    send: 'Your product list with photos, prices and variants (Excel is fine), your logo, your shipping rules and the payment methods you want to accept.',
    update: 'Yes. At launch you are shown how to add products, change prices, manage stock and process orders. New features are quoted on WhatsApp before any work starts.',
    whyExtra: { icon: 'ShoppingCart', title: 'Checkout tested on phones', text: 'Every store gets a test order on a phone before launch, from the product page to payment.' },
  },

  'custom-website': {
    steps: steps('Four steps from your requirements to a site built around them.', [
      ['Requirements', 'We write down every page and feature, such as calculators, logins or forms, so the quote has no surprises.'],
      ['Design', 'You approve each page design on screen before any code is written.'],
      ['Development', 'We code the site, connect the tools it needs and test it on phones, tablets and desktops.'],
      ['Handover', 'We launch, hand over access and agree in writing how support and later changes work.'],
    ]),
    choose: 'Ask for a written list of pages and features before you pay, and check who will own the source code. Ask where the site will be hosted, how updates are made after launch and what support costs. Custom work needs a careful plan, so a company that asks a lot of questions first is a good sign.',
    compare: {
      q: 'When do I need a custom website instead of WordPress?',
      a: 'WordPress handles most business sites well, with themes and plugins for common needs. A custom website makes sense when you need something plugins do badly: a price calculator, a dealer login, a booking flow tied to your own system, or very light pages with no plugin weight. If none of these apply, WordPress usually costs less.',
    },
    send: 'A list of the pages and features you need, any designs or sketches you have, your logo and content, and details of any tools the site must connect to.',
    update: 'It depends on how the site is built. It can include an editing panel for text and photos, or changes can be made for you on WhatsApp. This is agreed in the quote, along with the cost of later changes.',
    whyExtra: { icon: 'Code', title: 'Built for your features', text: 'Calculators, logins and links to your own tools are planned with you and built in, without a pile of plugins.' },
  },

  'wordpress-website': {
    steps: steps('Four steps to a WordPress site your team can run.', [
      ['Plan', 'We agree the pages, the blog and who on your team will edit what.'],
      ['Design', 'You approve the designs, which are then built as editable blocks.'],
      ['Build', 'We use a light theme and only the plugins the site needs, then set up speed and security.'],
      ['Training', 'At launch your team is shown how to edit pages and publish blog posts.'],
    ]),
    choose: 'Ask how many plugins the site will use and who keeps them updated, because outdated plugins are a common way WordPress sites get hacked. Check that you get your own admin login, that hosting is in your name and that training is included. Fast, clean live sites in their portfolio are a good sign.',
    compare: {
      q: 'WordPress or Wix: which is better for a business website?',
      a: 'Wix is quick to start with drag and drop, but you rent it monthly and moving away later is hard. WordPress is open source, runs on hosting you choose, and any developer can move, extend or edit it. For a business that plans to grow its site and blog over the years, WordPress gives more control.',
    },
    send: 'Your logo, the text and photos for each page, the names of the people who will edit the site, and any blog posts or pages from an old site you want moved across.',
    update: 'Yes, and that is the main reason to choose WordPress. At launch you are shown how to edit pages, add photos and publish blog posts. Plugin and security updates are covered by a maintenance plan, or your team can do them.',
    whyExtra: { icon: 'PencilSimple', title: 'Easy for your team', text: 'Pages are built as editable blocks, so your staff can change text and photos without breaking the layout.' },
  },

  'hospital-website': {
    steps: steps('Four steps from your departments to a site patients can use.', [
      ['Map your services', 'We list departments, doctors, timings and the details patients ask for most.'],
      ['Design', 'You approve the home, department and doctor pages before the build.'],
      ['Build', 'Appointment requests, click-to-call and maps are built in and tested on phones.'],
      ['Launch', 'We launch, link the site to your Google Business Profile and show staff how to update doctor timings.'],
    ]),
    choose: 'Ask to see healthcare sites the company has built and request an appointment on one from your phone. Check how doctor profiles and timings are updated, whether local SEO for your area is included, and that form details go only to your team. Be wary of any company that promises a top ranking on Google.',
    compare: {
      q: 'Does a clinic need its own website if it is already listed on Google or Practo?',
      a: 'Listings help patients find you, but you share the page with nearby competitors and cannot control the layout. Your own website explains each department and doctor in full, can rank for your services and takes appointment requests directly. Most clinics use both: the listing to be found and the website to be chosen.',
    },
    send: 'Your department and service lists, doctor names, qualifications, photos and timings, your logo, your address and the phone numbers patients should call.',
    update: 'Yes. Your staff are shown how to change doctor timings, add a new doctor and post health updates. Bigger changes, such as online payments, are quoted on WhatsApp first.',
    whyExtra: { icon: 'Heartbeat', title: 'Easy for patients', text: 'Doctors, timings and the appointment button are easy to reach on a phone.' },
  },

  'furniture-website': {
    steps: steps('Four steps from your range to a site that brings enquiries.', [
      ['Organise the range', 'We sort your products into categories by room, material or style, the way buyers look for them.'],
      ['Design', 'You approve the category and product pages, with room for large photos and specifications.'],
      ['Build', 'Products go in with dimensions, finishes and an enquiry or WhatsApp button on each one.'],
      ['Launch', 'We launch, test enquiries on phones and show your team how to add new designs.'],
    ]),
    choose: 'Ask to see furniture or product sites the company has built and check how the photos look on a phone. Ask how dimensions, finishes and custom sizes are shown, and whether a buyer can enquire about a single product on WhatsApp. A quote that lists how many products are set up is a good sign.',
    compare: {
      q: 'Should a furniture business sell online or take enquiries only?',
      a: 'Online checkout suits ready-made pieces with fixed prices and delivery. Enquiry-only suits made-to-order and bulk furniture, where size, finish and delivery change the price. Many furniture brands combine both: a cart for standard items and an enquiry button for custom work. Your site can be set up either way.',
    },
    send: 'Product photos, names, dimensions, materials and finishes (Excel is fine), your logo, your showroom address and the phone or WhatsApp number for enquiries.',
    update: 'Yes. Your team is shown how to add new designs, change photos and mark items out of stock. Bigger changes are quoted on WhatsApp before any work starts.',
    whyExtra: { icon: 'Armchair', title: 'Made for showing products', text: 'Large photos, finishes and dimensions sit together on each product, so buyers have what they need to enquire.' },
  },

  shopify: {
    steps: steps('Four steps from your products to a Shopify store that sells.', [
      ['Store plan', 'We choose a theme and the few apps you need, and agree the Shopify plan that fits your budget.'],
      ['Design', 'The theme is styled to your brand and you approve the key pages.'],
      ['Setup', 'Products, payments, shipping, taxes and store policies are set up and checked with a test order.'],
      ['Launch', 'We launch on your domain and show you how to manage orders, discounts and stock.'],
    ]),
    choose: 'Ask whether the store account will be in your name, since you pay Shopify for the plan. Check which paid apps they plan to add and what each costs a month, and who sets up payments, shipping and GST. A partner who keeps the app list short keeps your monthly bill down.',
    compare: {
      q: 'Shopify or WooCommerce: which is better for my store?',
      a: 'Shopify is hosted for you, so security and updates are taken care of and launch is quick, but you pay a monthly plan plus any paid apps. WooCommerce has no platform fee and gives full control, but you need hosting and regular updates. Shopify suits brands that want to focus on selling; WooCommerce suits those who want to own everything.',
    },
    send: 'Your product list with photos, prices and variants, your logo, shipping rules, return policy and the payment gateway you plan to use.',
    update: 'Yes, Shopify is easy to run day to day. At launch you are shown how to add products, run discounts and process orders. Theme changes or new features are quoted on WhatsApp first.',
    whyExtra: { icon: 'Storefront', title: 'A short app list', text: 'Only the apps your store needs are added, which keeps the monthly bill and the page weight down.' },
  },

  woocommerce: {
    steps: steps('Four steps to a WooCommerce store you fully own.', [
      ['Plan', 'We agree products, payment gateways, shipping zones and GST rules.'],
      ['Design', 'You approve the shop, product and checkout pages before the build.'],
      ['Build', 'WooCommerce is set up on WordPress with the plugins it needs, products are added and a full test order is placed.'],
      ['Launch', 'We launch and show your team how to manage orders, stock and coupons.'],
    ]),
    choose: 'Ask where the store will be hosted and who handles plugin and security updates after launch. Check that payment, shipping and GST plugins are set up and tested, and that the store stays fast with your full product list loaded. Live WooCommerce stores in their portfolio are the best proof.',
    compare: {
      q: 'Is WooCommerce really free to run?',
      a: 'The WooCommerce plugin is free, and WooCommerce charges no monthly platform fee or commission on sales. You still pay for hosting, your domain, payment gateway charges and any paid extensions you choose. For many stores this costs less than a hosted platform, and the gap grows as sales grow.',
    },
    send: 'Your product list with photos, prices, variants and stock (Excel or CSV), your logo, shipping rules and GST details. If you already have a WordPress site, its login.',
    update: 'Yes. Your team is shown how to add products, update stock, create coupons and process orders from the WordPress dashboard. Plugin updates are covered by a maintenance plan, or your team can do them.',
    whyExtra: { icon: 'Key', title: 'You own the store', text: 'The store runs on hosting in your name with no platform fee, so you are free to move or extend it.' },
  },

  'custom-ecommerce': {
    steps: steps('Four steps from your sales process to a store built for it.', [
      ['Map the process', 'We write down your pricing rules, product options, order flow and the systems the store must connect to.'],
      ['Design', 'You approve the store and admin screens before development.'],
      ['Build in stages', 'Core buying features come first, then the integrations, each tested with your team.'],
      ['Launch and support', 'We launch and agree ongoing support and later changes in writing.'],
    ]),
    choose: 'Ask for a written scope that lists every rule and integration, and check who owns the source code and the servers. Ask how the store will be tested before launch and what support costs each month. A company that suggests Shopify or WooCommerce when they would do the job is being honest with you.',
    compare: {
      q: 'When is a custom store better than Shopify or WooCommerce?',
      a: 'A custom store makes sense when your sales depend on rules those platforms handle badly: dealer-specific prices, product builders with many options, multi-vendor marketplaces or a live link to your ERP stock. It costs more to build, so if Shopify or WooCommerce can do the job with a few apps, start there.',
    },
    send: 'A description of how you sell today, your pricing rules, product data, any designs you have, and the documents or access details for systems the store must connect to.',
    update: 'Yes. You get an admin dashboard for products, prices, orders and customers. New features are planned and quoted before work starts, so changes stay under your control.',
    whyExtra: { icon: 'Gear', title: 'Built around your rules', text: 'Pricing, product options and integrations follow the way you already sell.' },
  },

  'catalog-website': {
    steps: steps('Four steps from your product list to an online catalog buyers can search.', [
      ['Organise', 'We sort your range into categories and agree the filters buyers need, such as size, material or model.'],
      ['Design', 'You approve the category and product page layouts before the build.'],
      ['Load products', 'Products go in with photos, codes and specifications, taken from your Excel sheet or price list.'],
      ['Launch', 'We launch, test the enquiry and WhatsApp buttons on phones and show your team how to update products.'],
    ]),
    choose: 'Ask how products will be loaded from your Excel sheet or price list, and how you will add new codes later. Check that buyers can search by model number and filter by specification, and that each product has its own enquiry or WhatsApp button. Try a catalog site the company has built on your phone.',
    compare: {
      q: 'Do I need a catalog website or a PDF catalog?',
      a: 'A PDF catalog is easy to send on WhatsApp and to print for trade fairs. A catalog website can be searched by product code, shows up on Google for your product names and is updated without reprinting. Many manufacturers use both: the website for search and enquiries, and a PDF for sales meetings.',
    },
    send: 'Your product list in Excel with codes, names, specifications and categories, product photos, your logo and the number buyers should contact.',
    update: 'Yes. Your team is shown how to add products, change specifications and swap photos. New features are quoted on WhatsApp before any work starts.',
    whyExtra: { icon: 'MagnifyingGlass', title: 'Searchable by code', text: 'Buyers can find a product by its model number or filter the range by specification.' },
  },
}
