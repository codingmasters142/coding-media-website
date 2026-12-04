// Per-page additions from the service page master prompt (3 Dec 2026), merged
// into each service in index.js:
// - title: meta title kept near 50 to 60 characters
// - intro: short hero paragraph (the owner asked for a lighter hero)
// - problem: the "customer problem and solution" section, unique per page
// - ogImage / ogAlt: page share image (default: the generated card in /brand/og/<id>.jpg)
// - portfolio: real work images, where the business has supplied them
// Written in plain buyer language and checked with the humanizer rules.
// No statistics or guarantees. Prices and delivery times live in pricing.js.

import { MOCKUPS as M } from '../mockups'
import { LIVE_SITES } from '../portfolio'

// Live client websites for every website service page (owner, 4 Dec 2026),
// most relevant first. Each card opens the live site in a new tab.
const SITE_ORDER = ['jaipurplotsdekho', 'astechnology', 'adityaaem', 'softcomfort', 'advanceengineers', 'taskriders']
const sites = (...first) =>
  [...first, ...SITE_ORDER.filter((k) => !first.includes(k))].map((k) => {
    const w = LIVE_SITES.find((x) => x.key === k)
    return { src: w.image.src, alt: w.image.alt, href: w.href, name: w.name, domain: w.domain }
  })
const SITES_SUB = 'Live websites we have built for clients in real estate, manufacturing, engineering and travel. Open any site to see it working.'
const web = (...first) => ({ portfolio: sites(...first), portfolioSub: SITES_SUB })

const P = (t, sub, paras, results) => ({ t, sub, paras, results })
const r = (icon, label) => ({ icon, label })

export const SERVICE_EXTRAS = {
  'logo-design': {
    title: 'Logo Design Service in Jaipur, India | Coding Media',
    intro: 'Coding Media designs custom logos for shops, startups and companies, with colour versions, an icon and files for signboards, print, websites and social media.',
    ogImage: '/brand/og/logo-design.jpg',
    ogAlt: 'Cut & Gloww salon logo designed by Coding Media, shown on a shop signboard',
    problem: P(['Does Your Logo', 'Work Everywhere You Use It', '?'], 'Many logos look fine on screen and fall apart on a board, a stamp or a profile picture. Here is why, and how to fix it.', [
      'Many businesses start with a logo made in a hurry: a name typed in a fancy font, or a free template with a few changes.',
      'Problems show up later. The logo turns blurry when the sign maker enlarges it, fine details disappear on a visiting card, the colours print differently each time and there is no version that works on a dark background or as a small Instagram profile picture. Some template logos also look like other businesses in the same trade.',
      'A logo designed for your business is planned for every place it will appear. You get a version for light and dark backgrounds, an icon for small spaces, exact colour codes and vector files that print sharp at any size.',
    ], [r('PenNib', 'A logo made only for your business'), r('MagnifyingGlass', 'Clear at small and large sizes'), r('SquaresFour', 'Versions for light and dark backgrounds'), r('FolderOpen', 'Vector files for print and signboards')]),
  },
  'website-development': {
    ...web(),
    title: 'Website Development Service in Jaipur, India | Coding Media',
    intro: 'Coding Media builds business websites that load fast, work well on phones and turn visitors into enquiries, for companies in Jaipur, across India and abroad.',
    problem: P(['Is Your Website', 'Bringing In Enquiries', '?'], 'Many business websites get visits but no calls. Here is why, and what a rebuilt site changes.', [
      'Plenty of business websites look fine but stay quiet. Visitors land, scroll for a few seconds and leave without calling or filling in a form.',
      'The causes are usually simple. Pages are slow on mobile data, services are buried in long paragraphs and there is no clear next step. Many sites were built once and never updated, so prices, photos and contact details are out of date.',
      'A website planned around enquiries fixes this. Each page answers what buyers ask, loads quickly on a phone and puts WhatsApp, call and form buttons where people look for them.',
    ], [r('Lightning', 'Pages that load quickly on mobile data'), r('ListChecks', 'Services explained in plain words'), r('WhatsappLogo', 'WhatsApp, call and form on every page'), r('ArrowsClockwise', 'A site you can keep up to date')]),
  },
  'static-website': {
    ...web('advanceengineers'),
    title: 'Static Website Designing Service | Coding Media',
    intro: 'Coding Media designs static websites: small, fast sites of a few pages for businesses that want a clean online presence without heavy upkeep.',
    problem: P(['Paying for a Website', 'You Barely Use', '?'], 'Not every business needs a big website. Here is when a simple static site is the better fit.', [
      'Many small businesses pay for large website packages, plugins and monthly plans, then use only three or four pages.',
      'The extra parts still need updates and hosting, and an unpatched plugin can slow the site down or leave it open to attacks. Owners pay for complexity that brings no extra enquiries.',
      'A static website keeps only what visitors need: who you are, what you offer, proof of your work and how to contact you. With fewer moving parts, it loads fast and needs very little upkeep.',
    ], [r('Lightning', 'Fast loading pages'), r('CheckCircle', 'Fewer parts that can break'), r('Clock', 'Low upkeep after launch'), r('Phone', 'Clear contact buttons on every page')]),
  },
  'website-redesign': {
    ...web('adityaaem'),
    title: 'Website Redesigning Service in India | Coding Media',
    intro: 'Coding Media redesigns old, slow or hard-to-use websites so they look current and work on phones, while keeping the page addresses Google already knows.',
    problem: P(['Is Your Old Website', 'Turning Buyers Away', '?'], 'An outdated site costs trust before anyone reads a word. Here is how a redesign fixes it.', [
      'A website built years ago often still works, but it looks dated, breaks on phones and is hard to update.',
      'Buyers judge a business by its site in seconds. If the text is tiny on mobile, images stretch or the last update was years ago, they assume the business is out of date too and try the next result.',
      'A redesign rebuilds the look and the page structure while keeping your existing URLs and the content that already ranks. Visitors get a clean mobile site and you keep your search history.',
    ], [r('DeviceMobile', 'A modern design that works on phones'), r('Link', 'Existing page addresses kept'), r('Lightning', 'Faster pages'), r('ArrowsClockwise', 'Easy updates from now on')]),
  },
  'fashion-website': {
    ...web('softcomfort'),
    title: 'Fashion Website Designing Service | Coding Media',
    intro: 'Coding Media designs fashion websites and online stores for clothing, saree and accessory brands, with large photos, size guides and a quick checkout on phones.',
    problem: P(['Are Shoppers Leaving', 'Before They Buy', '?'], 'Fashion buyers decide on looks and fit. Here is why many fashion sites lose them.', [
      'Fashion shoppers browse on their phones, often from an Instagram link. If photos are small, sizes are unclear or checkout takes too many steps, they close the tab.',
      'Many fashion sites use a general template made for any product. Size charts get hidden, colour options are hard to see and the store does not look like the brand customers followed.',
      'A fashion website designed around how people shop for clothes puts big photos, colour swatches, size guides and a quick checkout first, with the brand’s own look on every page.',
    ], [r('Image', 'Large, zoomable product photos'), r('TShirt', 'Clear size guides and colour options'), r('ShoppingCart', 'A short checkout on mobile'), r('Sparkle', 'A store that matches your brand')]),
  },
  'e-commerce-website-design': {
    ...web('softcomfort', 'astechnology'),
    title: 'E Commerce Website Design Service | Coding Media',
    intro: 'Coding Media designs e-commerce websites that make it easy to find a product, trust the store and pay, for retailers, brands and wholesalers.',
    problem: P(['Visitors Add to Cart but', 'Do Not Buy', '?'], 'Abandoned carts usually have a design cause. Here is what goes wrong and how store design helps.', [
      'Many online stores get traffic and even add-to-carts, but few orders. Buyers leave on the product page or at checkout.',
      'Common causes are unclear prices and delivery charges, long forms, no visible return policy and slow pages on mobile. Each one gives a buyer a reason to stop and think twice.',
      'Store design that follows the buyer’s path fixes these points: clear product pages, shipping and return details shown early, and a short checkout with the payment options Indian buyers use.',
    ], [r('ListChecks', 'Product pages that answer buyer questions'), r('Package', 'Delivery and return details shown early'), r('ShoppingCart', 'A short mobile checkout'), r('Lightning', 'Pages that load quickly')]),
  },
  'graphic-design': {
    title: 'Graphic Design Service in Jaipur, India | Coding Media',
    portfolio: [M.roadrock, M.nakhtalLiving, M.robotek, M.microtek, M.agLight, M.intellibyte],
    intro: 'Coding Media designs logos, social posts, brochures, banners and print material that keep your brand looking the same everywhere it appears.',
    problem: P(['Does Your Brand Look', 'Different Everywhere', '?'], 'Mixed designs make a business look smaller than it is. Here is how consistent graphic design helps.', [
      'Many businesses get their visiting card from one printer, their social posts from a freelancer and their banners from whoever is free that week.',
      'Each designer uses different colours, fonts and logo versions. Over time customers see a brand that looks different on Instagram, on the shop board and on the invoice, and it gets harder to recognise or trust.',
      'Working with one design team fixes this. Your colours, fonts and logo files are set once and used in every design, so print and digital work look like they came from the same company.',
    ], [r('PaintBrush', 'One set of brand colours and fonts'), r('SquaresFour', 'Print and social designs that match'), r('FolderOpen', 'Logo files in every format you need'), r('ArrowsClockwise', 'New designs that start from your brand files')]),
  },
  'label-design': {
    title: 'Label Design Service for Products | Coding Media',
    portfolio: [
      { src: '/portfolio/packaging/one-mint-mouth-freshener-sachets.webp', alt: 'One Mint Punjabi Mint mouth freshener sachet label design, printed sachets with mint leaves' },
      { src: '/portfolio/packaging/one-mint-sachet-label-artwork.webp', alt: 'One Mint sachet label artwork laid flat: front panel and back panel' },
      { src: '/portfolio/packaging/one-mint-label-back-panel-ingredients-fssai.webp', alt: 'One Mint label back panel with ingredients in English and Hindi, MRP, net weight, batch details and FSSAI number' },
      { src: '/portfolio/packaging/earth-shine-nano-plastia-bottles-on-podium.webp', alt: 'Earth Shine Nano Plastia hair treatment bottle labels on a stone podium' },
      { src: '/portfolio/packaging/earth-shine-hair-treatment-bottle-labels.webp', alt: 'Earth Shine Nanoplastia hair treatment bottle label design in three colour versions' },
      { src: '/portfolio/packaging/cleome-skincare-gift-box-packaging.webp', alt: 'Cleome skincare labels and gift box: sunscreen bottle, face wash tube and anti-ageing cream jar' },
    ],
    intro: 'Coding Media designs product labels and stickers for bottles, jars, boxes and pouches, with room for MRP, barcodes and legal text, ready to print.',
    problem: P(['Is Your Label Getting', 'Lost on the Shelf', '?'], 'A label has a second or two to get noticed. Here is why many labels fail and how better design helps.', [
      'On a crowded shelf or an online listing, buyers glance at a label for a second or two. If the product name is small and the label is packed with text, they pick up the next one.',
      'This often happens when the legal details are added last and squeezed in, or when one label design is stretched across every bottle and jar size.',
      'Good label design plans the space first: product name and key benefit where the eye lands, mandatory details laid out neatly, and a version sized for each pack.',
    ], [r('MagnifyingGlass', 'Product name readable at a glance'), r('ListChecks', 'Legal text laid out neatly'), r('SquaresFour', 'A version for each pack size'), r('Printer', 'Print-ready files with bleed')]),
  },
  'video-editing': {
    title: 'Digital Video Editing Company in India | Coding Media',
    intro: 'Coding Media edits reels, ads, product videos and YouTube videos from your raw footage, with captions, music and cuts sized for each platform.',
    problem: P(['Are People Scrolling', 'Past Your Videos', '?'], 'Most viewers decide in the first seconds. Here is why videos get skipped and how editing changes that.', [
      'Businesses shoot plenty of video on phones, but many clips get a few views and no enquiries. People scroll past in the first two or three seconds.',
      'Raw footage starts slowly, has no captions for people watching on mute and is often the wrong shape for Reels or Shorts. A long, unedited clip asks too much of a busy viewer.',
      'Editing gets to the point quickly, adds captions and clear on-screen text, and exports a version for each platform, so one shoot works on Instagram, YouTube and WhatsApp.',
    ], [r('Lightning', 'A strong opening in the first seconds'), r('Article', 'Captions for viewers on mute'), r('DeviceMobile', 'The right size for Reels, Shorts and YouTube'), r('ArrowsClockwise', 'One shoot, several videos')]),
  },
  'ui-ux-design': {
    title: 'UI and UX Design Services in India | Coding Media',
    intro: 'Coding Media designs websites and apps that are simple to use, so visitors find what they need, trust what they see and finish the enquiry or order.',
    problem: P(['Do Users Get', 'Stuck or Confused', '?'], 'If people cannot find the next step, they leave. Here is how UI and UX design fixes that.', [
      'Many websites and apps are built feature first. Menus grow, buttons multiply and important actions end up three screens deep.',
      'Users do not read instructions. If they cannot see where to tap, or a form asks for too much, they give up. The business only sees it as lost sign-ups or more calls to support.',
      'UI and UX design starts from what users are trying to do. Screens are planned as simple layouts first, then designed in your brand style, so the main actions are always easy to find.',
    ], [r('Target', 'Main actions easy to find'), r('ListChecks', 'Shorter forms and fewer steps'), r('Eye', 'Layouts checked before development'), r('Layout', 'Design files developers can build from')]),
  },
  'brochure-design': {
    title: 'Brochure Design Company in India | Coding Media',
    portfolio: [M.heliumFoils, M.intellibyte, M.microtek, M.roadrock, M.robotek, M.adarshUdyog],
    intro: 'Coding Media is a brochure design company for businesses across India. We design corporate brochures, company profiles and product brochures for print and WhatsApp PDF.',
    ogImage: '/brand/og/brochure-design.jpg',
    ogAlt: 'Helium Foils product brochure designed by Coding Media: cover page between two inside pages',
    problem: P(['Does Your Brochure', 'Explain Your Business', '?'], 'A brochure should do the explaining for you. Here is why many do not, and how to fix it.', [
      'Many company brochures are made in a rush before a trade fair or a big meeting. They list everything the business does in long paragraphs, with photos picked at the last minute.',
      'Buyers skim. If they cannot tell in a minute what you make, who you supply and why they should choose you, the brochure goes in a drawer and your sales team repeats the same pitch in every meeting.',
      'A planned brochure gives each page one job: who you are, what you offer, proof such as certifications, and how to order. It works as a print piece and as a PDF on WhatsApp.',
    ], [r('Clock', 'Your business explained in a minute'), r('FileText', 'One clear job for each page'), r('FilePdf', 'Print and WhatsApp PDF versions'), r('CheckCircle', 'Proof such as certifications up front')]),
  },
  'packaging-design': {
    title: 'Packaging Design Service for Brands | Coding Media',
    intro: 'Coding Media designs boxes, labels, pouches and cartons that stand out on the shelf and fit your printer’s dieline, ready to print.',
    ogImage: '/brand/og/packaging-design.jpg',
    ogAlt: 'Cleome skincare gift box and product packaging designed by Coding Media',
    portfolio: [
      { src: '/portfolio/packaging/cleome-skincare-gift-box-packaging.webp', alt: 'Cleome skincare packaging design: green gift box with matching sunscreen bottle, face wash tube and anti-ageing cream jar' },
      { src: '/portfolio/packaging/earth-shine-hair-treatment-bottle-labels.webp', alt: 'Earth Shine Nanoplastia hair treatment bottle label design in three colour versions' },
      { src: '/portfolio/packaging/one-mint-mouth-freshener-sachets.webp', alt: 'One Mint Punjabi Mint mouth freshener sachet packaging design' },
      { src: '/portfolio/packaging/earth-shine-nano-plastia-bottles-on-podium.webp', alt: 'Earth Shine Nano Plastia hair treatment bottles on a stone podium' },
    ],
    problem: P(['Does Your Packaging', 'Stand Out', '?'], 'Packaging sells before anyone reads it. Here is why some packs get ignored and how design changes that.', [
      'In a shop or on Amazon, a buyer compares several products in a few seconds. Packaging that looks like everyone else’s, or looks homemade, gets passed over even when the product is better.',
      'Problems often start when artwork is made without the dieline, so text lands on folds, or when each variant is designed separately, so the range never looks like one brand.',
      'Packaging designed on the printer’s dieline, with one look across sizes and flavours, makes the product easy to spot and gives the printer files that work the first time.',
    ], [r('Eye', 'A pack that is easy to spot'), r('SquaresFour', 'One look across the whole range'), r('Package', 'Artwork that fits folds and cuts'), r('Image', 'Mockups to approve before printing')]),
  },
  'book-cover-design': {
    title: 'Book Cover Design Service | Coding Media',
    intro: 'Coding Media designs book covers for authors and publishers, front, spine and back, set up for print and for Amazon Kindle and other ebook stores.',
    problem: P(['Is Your Cover', 'Selling Your Book', '?'], 'Readers do judge a book by its cover. Here is why some covers get scrolled past.', [
      'On Amazon and in bookshops, readers see a small thumbnail first. A cover that is busy, hard to read at that size or wrong for the genre gets scrolled past.',
      'Self-published covers often use stock templates or fonts that do not match what readers of that genre expect. Spines and back covers get sized wrongly for the printer, which delays the launch.',
      'A cover designed for the genre and checked at thumbnail size makes the title readable and the book easy to place. Files are set up to the printer’s and the store’s exact sizes.',
    ], [r('MagnifyingGlass', 'Title readable at thumbnail size'), r('BookOpen', 'A look that fits your genre'), r('Printer', 'Spine and back cover sized correctly'), r('FilePdf', 'Files for print and ebook stores')]),
  },
  'custom-website': {
    ...web('jaipurplotsdekho', 'taskriders'),
    title: 'Custom Website Development Service | Coding Media',
    intro: 'Coding Media builds custom websites around your business process, with the pages, forms and features a ready-made template cannot handle.',
    problem: P(['Has Your Business', 'Outgrown Its Template', '?'], 'Templates are fine until your business needs something they cannot do.', [
      'Many businesses start with a theme or a website builder. It works until they need a custom quote form, a dealer login, a product configurator or a link to their own software.',
      'Then the workarounds start: extra plugins, manual copying between systems and pages that slow down with every add-on. The website starts to shape the business instead of the other way round.',
      'A custom website is planned around how your business works. Features are built for your process, the code stays lean and the site can grow as new needs come up.',
    ], [r('Gear', 'Features built for your process'), r('CheckCircle', 'Fewer plugins and workarounds'), r('Lightning', 'Lean, fast pages'), r('Plus', 'Room to add features later')]),
  },
  'wordpress-website': {
    ...web(),
    title: 'WordPress Website Development Service | Coding Media',
    intro: 'Coding Media builds WordPress websites you can update yourself, with fast pages, mobile layouts and security basics set up from day one.',
    problem: P(['Is Your WordPress Site', 'Slow or Hard to Update', '?'], 'WordPress is easy to start with and easy to overload. Here is how to keep it fast and simple.', [
      'Many WordPress sites start fast and get slower every year. Each new need gets another plugin, and a heavy theme loads code on pages that do not use it.',
      'The result is a site that is slow on phones, breaks after updates and feels risky to edit. Owners stop updating it, and outdated plugins become a security risk.',
      'A WordPress site built on a light theme, with only the plugins it needs and a simple editing setup, stays fast and safe, and your team can change text and photos without calling a developer.',
    ], [r('Lightning', 'A light theme and fewer plugins'), r('PencilSimple', 'Easy editing for your team'), r('CheckCircle', 'Security basics set up'), r('ArrowsClockwise', 'A clear routine for updates')]),
  },
  'hospital-website': {
    ...web('advanceengineers'),
    title: 'Hospital Website Development Service | Coding Media',
    intro: 'Coding Media builds hospital and clinic websites where patients can find doctors, departments, timings and appointment details quickly on a phone.',
    problem: P(['Can Patients Find', 'What They Need', '?'], 'Patients often open a hospital website in a hurry. Here is why many leave without the answer.', [
      'People open a hospital website to find a doctor, check OPD timings, book an appointment or get directions, usually on a phone and often worried.',
      'Many hospital sites bury this under long About pages, outdated doctor lists and phone numbers that are hard to tap. Patients call the front desk instead, or choose a hospital that made it easier.',
      'A hospital website planned around patient tasks puts doctors, departments, timings, appointment requests and emergency numbers one tap away, and is easy for your staff to keep current.',
    ], [r('MagnifyingGlass', 'Doctors and departments easy to find'), r('Phone', 'Tap-to-call and emergency numbers'), r('CalendarCheck', 'Appointment requests online'), r('ArrowsClockwise', 'Easy updates for your staff')]),
  },
  'furniture-website': {
    ...web('softcomfort'),
    title: 'Furniture Website Development Service | Coding Media',
    intro: 'Coding Media builds furniture websites with large photos, finishes and dimensions for every piece, so buyers can shortlist online and enquire or order.',
    problem: P(['Can Buyers Picture', 'Your Furniture', '?'], 'Furniture is a big purchase. Buyers need detail before they visit or order.', [
      'Furniture buyers want to see a piece from several angles, know its exact size and check the finish before they visit a showroom or place an order.',
      'Many furniture websites show one small photo per product and no dimensions. Buyers message to ask for basic details, or decide the piece will not fit and move on.',
      'A furniture website built around products shows large photos, dimensions, materials and finish options on every page, with WhatsApp or enquiry buttons for quotes and custom sizes.',
    ], [r('Image', 'Large photos from several angles'), r('ListChecks', 'Dimensions and finishes on every product'), r('WhatsappLogo', 'Quick WhatsApp enquiries'), r('SquaresFour', 'Collections that are easy to browse')]),
  },
  shopify: {
    ...web('softcomfort', 'astechnology'),
    title: 'Shopify Website Development Services | Coding Media',
    intro: 'Coding Media sets up and designs Shopify stores with your products, payments and shipping ready, so you can start selling and manage orders yourself.',
    problem: P(['Is Your Shopify Store', 'Getting Visits but Few Sales', '?'], 'Shopify makes a store easy to launch. Making it sell takes setup and design.', [
      'Many Shopify stores launch on a free theme with the default settings. They look like hundreds of other stores and miss details buyers check before they pay.',
      'Common gaps are thin product pages, no clear shipping or return information, too many apps slowing the store down and checkout settings that do not suit Indian buyers.',
      'A properly set up Shopify store uses a theme fitted to your products, complete product pages, the right payment and shipping settings, and only the apps you need.',
    ], [r('Storefront', 'A store design that fits your brand'), r('ListChecks', 'Complete product pages'), r('ShoppingCart', 'Payments and shipping set up'), r('Lightning', 'Fewer apps, a faster store')]),
  },
  woocommerce: {
    ...web('softcomfort', 'astechnology'),
    title: 'WooCommerce Website Development | Coding Media',
    intro: 'Coding Media builds WooCommerce stores on WordPress, so you own your store and its data and can grow it with your own content and plugins.',
    problem: P(['Is Your WooCommerce Store', 'Slowing Down Sales', '?'], 'WooCommerce is flexible, which also makes it easy to overload.', [
      'WooCommerce stores often begin quick and get slower as products, plugins and orders grow. Pages take longer to load and checkout starts to lag.',
      'Slow hosting, too many plugins and heavy images are the usual causes. Shoppers on mobile data wait, give up and buy elsewhere, and admin work takes longer for your team too.',
      'A WooCommerce build with suitable hosting, a light theme, compressed images and only the plugins you need keeps the store fast and easy to manage as it grows.',
    ], [r('Lightning', 'Faster product and checkout pages'), r('CheckCircle', 'Fewer, well-chosen plugins'), r('ListChecks', 'Easy product and order management'), r('TrendUp', 'A store that grows with your range')]),
  },
  'custom-ecommerce': {
    ...web('astechnology', 'softcomfort'),
    title: 'Custom E-commerce Website Development | Coding Media',
    intro: 'Coding Media builds custom e-commerce websites for businesses whose pricing, catalog or order flow does not fit Shopify or WooCommerce.',
    problem: P(['Does Your Store Platform', 'Fight Your Business', '?'], 'Some businesses need ordering rules no ready-made platform supports.', [
      'Wholesale price tiers, dealer logins, made-to-order products and custom quotes are hard to run on a standard store platform.',
      'Businesses end up taking orders on the website and then fixing them by hand on WhatsApp or in Excel. Mistakes creep in, and the store never shows real prices or stock.',
      'A custom e-commerce site is built around your own rules: who sees which price, how orders are approved and how they reach your billing or stock system.',
    ], [r('Receipt', 'Pricing rules built in'), r('UsersThree', 'Dealer and customer logins'), r('CheckCircle', 'Fewer manual order fixes'), r('Link', 'Links to your other systems')]),
  },
  'catalog-website': {
    ...web('astechnology', 'adityaaem', 'softcomfort'),
    title: 'Catalog Website Development Service | Coding Media',
    intro: 'Coding Media builds catalog websites that show your full product range online with search, filters and enquiry buttons, without needing online payments.',
    problem: P(['Are Buyers Asking for', 'the Latest Catalog', '?'], 'A PDF catalog goes out of date the day you send it. A catalog website stays current.', [
      'Manufacturers and wholesalers send PDF catalogs again and again on WhatsApp. Each new product or price change means a new file, and buyers often work from an old one.',
      'Large PDFs are hard to search on a phone, and there is no way to see which products buyers looked at. Sales teams spend their day answering "Do you have this?" messages.',
      'A catalog website puts the full range online with search and filters. You update a product once, buyers always see the latest version and every page has an enquiry or WhatsApp button.',
    ], [r('ArrowsClockwise', 'An always-current product range'), r('MagnifyingGlass', 'Search and filters on any phone'), r('WhatsappLogo', 'An enquiry button on every product'), r('Storefront', 'One place to update products')]),
  },
  seo: {
    title: 'SEO Services in Jaipur, India | Coding Media',
    intro: 'Coding Media’s SEO service helps your business show up on Google for the searches your buyers make, with technical fixes, useful content and local SEO.',
    problem: P(['Are Buyers Finding', 'Your Competitors Instead', '?'], 'If you are not near the top of Google, most buyers never see you.', [
      'Most people click one of the first few results on Google. If your website sits on page two or three for your main services, those buyers go to a competitor.',
      'This usually comes down to a few things: pages that do not match what people search for, slow or broken pages, a weak Google Business Profile and few other sites linking to yours.',
      'SEO works on each of these in turn: fixing technical problems, writing pages around real searches and building your local presence. You see what changed in a regular report. Rankings take time and nobody can guarantee them.',
    ], [r('MagnifyingGlass', 'Pages built around real searches'), r('Wrench', 'Technical issues fixed'), r('MapPin', 'A stronger local presence'), r('TrendUp', 'Regular progress reports')]),
  },
  'social-media': {
    title: 'Social Media Marketing Service | Coding Media',
    intro: 'Coding Media plans, designs and posts content for your Instagram, Facebook and LinkedIn pages, and runs ads aimed at enquiries.',
    problem: P(['Posting Every Day but', 'Getting No Enquiries', '?'], 'Activity on social media does not always turn into business.', [
      'Many businesses post regularly, collect some likes and still get few messages or calls from social media.',
      'The posts are often random: festival greetings, product photos with no price or next step, and no plan for who should see them. Ads get boosted without a clear audience or goal.',
      'A planned social media calendar mixes useful posts, product posts and proof of your work, with a clear next step in each. Ads are aimed at the people most likely to buy.',
    ], [r('CalendarCheck', 'A monthly content plan'), r('ChatCircleDots', 'Posts with a clear next step'), r('Target', 'Ads aimed at likely buyers'), r('TrendUp', 'Reports that track enquiries')]),
  },
  'google-ads': {
    title: 'Google Ads Management Service | Coding Media',
    intro: 'Coding Media sets up and manages Google Ads campaigns that show your business to people searching for it, with spend tracked against calls and enquiries.',
    problem: P(['Spending on Ads but', 'Not Getting Leads', '?'], 'Google Ads can waste money fast when the setup is wrong.', [
      'Many businesses try Google Ads, spend for a month or two and stop because the calls never came.',
      'The usual reasons are broad keywords that attract the wrong searches, ads that send people to the home page and no conversion tracking, so nobody can tell which clicks became leads.',
      'A managed campaign uses focused keywords, blocks irrelevant searches, sends clicks to matching landing pages and tracks calls and forms, so the budget moves to what brings enquiries.',
    ], [r('Funnel', 'Focused keywords, bad searches blocked'), r('Browser', 'Landing pages that match the ad'), r('Phone', 'Call and form tracking set up'), r('TrendUp', 'Budget moved to what works')]),
  },
  'content-marketing': {
    title: 'Content Marketing Service | Coding Media',
    intro: 'Coding Media writes blog posts, guides and service pages that answer your buyers’ questions, so people find you on Google and AI search before they call.',
    problem: P(['Is Your Website', 'Answering Buyer Questions', '?'], 'Buyers research before they enquire. If your site has no answers, a competitor’s does.', [
      'Before they contact anyone, buyers search for prices, comparisons and how-to questions on Google and in AI tools like ChatGPT.',
      'If your website only lists services, those searches land on competitors’ blogs and guides. You lose the buyer at the research stage, long before they are ready to call.',
      'Content marketing plans articles and pages around the real questions your buyers ask, written in plain language with direct answers that search engines and AI tools can use.',
    ], [r('MagnifyingGlass', 'Topics from real buyer questions'), r('Article', 'Clear, direct answers'), r('Link', 'Content that links to your services'), r('CalendarCheck', 'A steady publishing plan')]),
  },
  'ai-chatbot': {
    title: 'AI Chatbot Development Service | Coding Media',
    intro: 'Coding Media builds AI chatbots for your website that answer customer questions from your own information at any hour and pass serious leads to your team.',
    problem: P(['Losing Visitors', 'After Office Hours', '?'], 'Buyers ask questions at any hour. Many websites cannot answer them.', [
      'A lot of website visitors arrive in the evening or at the weekend. They have a quick question about price, delivery or availability, and nobody is there to answer.',
      'Contact forms feel slow, so many visitors leave without asking. The ones who do write in get a reply hours later, by which time they may have contacted someone else.',
      'An AI chatbot trained on your products, prices and policies answers common questions straight away, collects contact details and hands over to your team when a person is needed.',
    ], [r('Clock', 'Instant answers at any hour'), r('Robot', 'Answers from your own information'), r('UsersThree', 'Contact details collected'), r('Handshake', 'Hand-over to your team')]),
  },
  'whatsapp-ai-agent': {
    title: 'WhatsApp AI Agent Service | Coding Media',
    intro: 'Coding Media builds WhatsApp AI agents that reply to customer messages, share product details and take bookings or orders on your business number.',
    problem: P(['Is Your Team Buried in', 'WhatsApp Messages', '?'], 'WhatsApp is where many buyers ask first. Replying to every message by hand does not scale.', [
      'For many businesses, WhatsApp brings in more enquiries than the website. Staff spend hours each day answering the same questions about price, stock and timings.',
      'Replies slow down at busy times and stop after hours. Some messages are missed completely, and every missed chat can be a lost order.',
      'A WhatsApp AI agent answers routine questions straight away, shares catalogs and prices, takes simple orders or bookings and passes the chat to your team when a person is needed.',
    ], [r('ChatCircleDots', 'Instant replies to routine questions'), r('FilePdf', 'Catalogs and prices shared on request'), r('CalendarCheck', 'Orders and bookings captured'), r('Handshake', 'Hand-over to your team')]),
  },
  'business-automation': {
    title: 'AI Business Automation Service | Coding Media',
    intro: 'Coding Media automates repetitive tasks such as data entry, follow-ups, reports and order updates, connecting the tools you already use and adding AI where it helps.',
    problem: P(['Is Your Team Stuck on', 'Repetitive Work', '?'], 'Copying data between apps takes hours that could go to customers.', [
      'In many businesses, staff copy leads from forms into sheets, send the same follow-up messages and build the same reports by hand every week.',
      'This work is slow and easy to get wrong. Leads get missed, follow-ups go out late and owners make decisions on numbers that are days old.',
      'Automation connects your tools so data moves on its own. AI handles tasks such as sorting enquiries or drafting replies, and your team checks the results instead of doing every step.',
    ], [r('ArrowsClockwise', 'Less copying between apps'), r('Clock', 'Follow-ups sent on time'), r('FileText', 'Reports that build themselves'), r('CheckCircle', 'Fewer manual errors')]),
  },
  'lead-generation-agent': {
    title: 'Lead Generation AI Agent Service | Coding Media',
    intro: 'Coding Media builds AI agents that chat with website and WhatsApp visitors, ask the right questions and send qualified leads to your sales team.',
    problem: P(['Is Your Sales Team Chasing', 'Unqualified Leads', '?'], 'Not every enquiry is a buyer. Sorting them by hand wastes sales time.', [
      'Sales teams often spend much of their day calling enquiries that were never serious: the wrong location, no budget or just browsing.',
      'Meanwhile the good leads wait. By the time someone calls them back, they may have already spoken to a competitor.',
      'A lead generation AI agent asks each visitor a few qualifying questions, scores the answers and sends the strong leads to your team straight away, with the details already filled in.',
    ], [r('ChatCircleDots', 'Qualifying questions asked for you'), r('Target', 'Strong leads sent first'), r('ListChecks', 'Details captured before the call'), r('Lightning', 'Faster follow-up on good leads')]),
  },
  'website-ui': {
    title: 'Website UI Design Service | Coding Media',
    intro: 'Coding Media designs every page of your website as a finished screen before development, so developers build a site that looks right on every screen size.',
    problem: P(['Does Your Website Look', 'Different on Every Page', '?'], 'Sites built without a UI design tend to drift. Here is the fix.', [
      'When developers build a website without finished designs, each page gets decided on the fly. Buttons, spacing and fonts change from page to page.',
      'Visitors notice the mismatch even if they cannot name it. The site feels less trustworthy, and later changes take longer because nothing follows a system.',
      'Website UI design sets the layout of every page, plus a small set of colours, fonts and components, before coding starts. Developers build from it and the site stays consistent as it grows.',
    ], [r('Layout', 'Every page designed before coding'), r('SquaresFour', 'One set of buttons, fonts and colours'), r('DeviceMobile', 'Layouts for phone, tablet and desktop'), r('FolderOpen', 'A clear handover for developers')]),
  },
  'app-ui': {
    title: 'Mobile App UI Design Service | Coding Media',
    intro: 'Coding Media designs mobile app screens for Android and iOS, from sign-up to checkout, so users understand your app quickly and keep using it.',
    problem: P(['Are Users Deleting', 'Your App', '?'], 'Most users decide about an app in the first few uses.', [
      'People download an app, open it once or twice and decide whether to keep it. If sign-up is long or the main feature is hard to find, the app gets deleted.',
      'Many apps are designed screen by screen as features are added, without a plan for the whole journey. Navigation gets crowded and simple tasks take too many taps.',
      'App UI design maps the main user journeys first, then designs clear screens for each step, so new users reach the core feature quickly and regular users get things done in fewer taps.',
    ], [r('UsersThree', 'A short, simple sign-up'), r('Target', 'The main feature easy to reach'), r('DeviceMobile', 'Fewer taps for common tasks'), r('Layout', 'Screens ready for developers')]),
  },
  'ux-audit': {
    title: 'UX Audit Service for Websites and Apps | Coding Media',
    intro: 'Coding Media reviews your website or app to find what confuses users or stops them buying or enquiring, and gives you a prioritised list of fixes.',
    problem: P(['Losing Users but', 'Not Sure Why', '?'], 'Analytics show where people leave. A UX audit shows why.', [
      'Your analytics may show that visitors leave on the pricing page or abandon a form halfway. The numbers say where, but not what went wrong.',
      'Teams then guess, redesigning whole pages or adding features, while the real problem stays: a confusing label, a hidden button or a step that asks too much.',
      'A UX audit goes through each key page and journey the way a user does, finds the specific problems and ranks the fixes by impact, so you change the right things first.',
    ], [r('Eye', 'Problems shown with screenshots'), r('ListChecks', 'Fixes ranked by impact'), r('FileText', 'Clear notes for your team'), r('CheckCircle', 'Fewer wasted redesigns')]),
  },
  'landing-page': {
    title: 'Landing Page Design Service | Coding Media',
    intro: 'Coding Media designs landing pages for ads and campaigns, with one clear offer and one clear action, so more of the clicks you pay for become leads.',
    problem: P(['Sending Ad Traffic', 'to Your Home Page', '?'], 'Paid clicks need a page made for them.', [
      'Many businesses run Google or Meta ads that send people to the home page. Visitors arrive expecting the offer from the ad and find a general page instead.',
      'They have to hunt for the right service, the form is far down the page and there are links everywhere. Most leave, and the ad budget pays for clicks that never become leads.',
      'A landing page matches the ad: the same offer, the same words, one form or WhatsApp button and nothing to distract. It loads fast on phones and can be tested and improved.',
    ], [r('Target', 'A page that matches the ad'), r('CheckCircle', 'One clear action'), r('Lightning', 'Fast loading on phones'), r('TrendUp', 'Easy to test and improve')]),
  },
}
