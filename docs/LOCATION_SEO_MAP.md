# Location and Service SEO Map (draft for owner approval)

Prepared 13 Dec 2026 from the owner's two briefs ("Industry-Specific Local SEO, GEO and Service Page Optimisation" and "Advanced AI Search Visibility, GEO, AEO and SEO Strategy"). **Nothing in this file has been implemented yet.** Refreshed 13 Dec 2026 against the 11 and 12 Dec location-page commits (city hubs for Morbi and Kishangarh, location links on service pages, catalog portfolio, hero pictures). Each section says what is verified (checked in this repo or build), what is proposed, and what needs Google Search Console, an AI platform or the owner.

No search volumes, difficulty scores or rankings are given: none were measured. Keywords below are proposed from the trade terms buyers use, not from keyword-tool data.

---

## 1. Audit of what exists now (verified 13 Dec 2026)

| Check | Result |
|---|---|
| Location pages | 46 at `/locations/<slug>/`, data in `src/data/locations.js`, built 10 Dec 2026 |
| Build | `npm run build` passes (main `ec90eb6`); 147 pages prerendered to full HTML, 148 Markdown copies, `llms.txt` written |
| `npm run check:seo` | 148 pages, 0 issues (titles, descriptions, canonicals, H1s, duplicates) |
| Visible text per location page | 2,514 to 3,898 characters. **30 of 46 pass 3,000** (the 30 catalog and industrial pages, helped by the portfolio section). **16 are under**: Nashik, Namakkal, Guntur, Baddi, Kannauj, Sriperumbudur, Ratnagiri-Sindhudurg, Sivakasi, Rourkela, Kolhapur, Chennai, Belagavi, Hyderabad, Bharuch-Ankleshwar, Noida, Pune (all website, brochure and packaging pages) |
| FAQs per location page | **2 on 44 pages, 3 on the Morbi and Kishangarh hubs** (brief asks for 6 to 10) |
| JSON-LD on location pages | WebPage, BreadcrumbList, Service (with Place and BusinessAudience), FAQPage. Organization lives in `index.html` |
| Sections present | Hero (H1, intro, delivery time, Project Enquiry, WhatsApp), What you get, What to include, What we need to quote (with price box), local service links (Morbi, Kishangarh only), Catalog Design Portfolio (30 catalog and industrial pages, six real catalog covers and a WhatsApp box), FAQs, Working with us (related services, case study, more in state). Hero has a real-work picture beside the text above 900px on all 46 |
| Sections missing vs the brief | Industry overview, specialised services for that trade, business benefits, why choose Coding Media, project process, final CTA band. Portfolio is missing only on the 16 website, brochure and packaging pages |
| Hero image | Real-work picture on all 46 pages at desktop width (12 Dec); text only at 900px and below |
| Case study links | 9 pages link a case study (Surat, Panipat, Bhilwara, Bhadohi, Rajkot, Jamshedpur, Bhilai, Hyderabad, Baddi). Since 11 Dec, service pages list their location pages under Related services (`LocationLinks.jsx`), and every location page has at least 2 in-content links |
| Analytics | **No analytics is installed** (no GA4 or Tag Manager). Event tracking for WhatsApp, phone, form and enquiry clicks needs a GA4 measurement ID from the owner and a cookie-consent update |
| robots.txt | Search and retrieval crawlers allowed (Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Perplexity-User, Claude-SearchBot, Claude-User). **Training crawlers are also allowed** (GPTBot, ClaudeBot, Google-Extended, `ai-train=yes`), set 4 and 7 Dec 2026. The new brief says not to enable training crawlers without approval, so this needs the owner's confirmation |
| llms.txt and Markdown copies | Present, generated at build |
| Entity data | Organization in `index.html`: name, URL, founder, founding year 2017, Sanganer Jaipur address, phone, email, Google Business Profile link, sameAs YouTube, Instagram, LinkedIn |

### Services in the brief that have no page on the site

Magazine design, mobile application development (only Mobile App UI Design exists), PPT and pitch deck design. Logo design, video editing, SEO, AI agents and business automation have pages. I will not create these three without your go-ahead, because each needs real work samples and an owner price (or "Custom quote").

### Keyword overlap (cannibalisation) to manage

| Pair | Risk | Proposal |
|---|---|---|
| `/locations/morbi/` and `/catalog-designing-services-morbi/` | **Resolved 11 Dec 2026** | The location page is now a city hub ("Design, Website and Marketing Services in Morbi") linking the five Morbi service pages; the catalog service page owns the catalog keyword. Keep it that way |
| `/locations/kishangarh/` and `/catalog-designing-services-kishangarh/` | **Resolved 11 Dec 2026** | Same hub pattern as Morbi |
| `/locations/jodhpur/`, `/locations/saharanpur/` and `/furniture-catalog-design-service/` | Low: national vs city | Location pages link up to the national page with a descriptive anchor; the national page lists city pages in an "Industry clusters" block |
| `/locations/surat/`, `/locations/bhilwara/`, `/locations/panipat/` and `/textile-fabric-catalog-design-service/` | Low | Same up-and-down linking |
| `/locations/hyderabad/`, `/locations/baddi/` and `/pharmaceutical-brochure-design-service/` | Low | Same |

---

## 2. Decisions needed from you before I build

1. **H1 wording.** Your 10 Dec rule is H1 = "<service> in <city>" (for example "Furniture Catalog Design in Jodhpur"). The new brief's table uses "...Services in <city>". I propose keeping the current H1s (already prerendered and indexed-ready; Morbi and Kishangarh keep their hub H1s) and putting "services" in the meta title and opening sentence instead.
2. **Mappings that differ from the new brief's table.** Section 3 lists 9 cities where the brief suggests a different primary service from your 10 Dec mapping. I recommend keeping your 10 Dec mapping except where noted.
3. **Six cities in the brief with no location page:** Delhi, Mumbai, Bengaluru, Faridabad, Gurugram, Ahmedabad. The brief says not to create extra pages, and CLAUDE.md bans pages that only swap the city name. Options: (a) no new pages, cover them on the national service pages; (b) build them as distinct industry pages (Faridabad industrial catalogs, Ahmedabad pharma and engineering catalogs, Bengaluru AI agents for startups) with the same honesty rules.
4. **AI training crawlers:** keep allowing GPTBot, ClaudeBot and Google-Extended (`ai-train=yes`), or switch to search-and-answer only (`ai-train=no`)?
5. **Analytics:** send a GA4 measurement ID if you want WhatsApp, call, form and Project Enquiry clicks tracked. Without it I can only add the event hooks.
6. **Portfolio on location pages:** done for the 30 catalog and industrial pages on 12 Dec (real catalog covers). For the 16 website, brochure and packaging pages I propose the same pattern with real work of that type only (live client websites, Helium Foils brochure, Cleome packaging), and no section where none fits.

---

## 3. Where the brief's table differs from the current mapping

| Location | Brief suggests | Current (owner, 10 Dec) | Recommendation |
|---|---|---|---|
| Jamshedpur | Industrial brochure design | Steel product catalog design | Keep catalog; add industrial brochure as a secondary section |
| Noida | Website and AI agent development | Electronics manufacturer website design | Keep; add AI agent development as a secondary section |
| Pune | Website development for manufacturers | Auto component website design | Keep auto component focus; add "manufacturer website" wording in title and copy |
| Hyderabad | Website development services | Pharma company website design | Keep pharma; generic "website development Hyderabad" is a different, very competitive intent |
| Bharuch / Ankleshwar | Website (Bharuch), company profile (Ankleshwar) | One shared page, chemical company website | Keep one page; add company profile design as a secondary section |
| Ludhiana | Product catalog design | Hosiery catalog design | Keep hosiery; add bicycle and parts catalogs as a secondary section |
| Meerut | Sports product catalog design | Cricket equipment catalog design | Keep cricket; add "sports goods" wording |
| Saharanpur | Furniture catalog design | Woodcraft catalog design | Keep woodcraft; add "wooden furniture" wording |
| Firozabad | Glass product catalog design | Glassware catalog design | Same meaning; add "glass product" in supporting keywords |

---

## 4. Master mapping (46 pages)

Priority: **P1** strong B2B catalog or website demand and the closest match to work you have shown; **P2** clear trade fit; **P3** narrower or seasonal buyers. Titles marked *keep* stay as they are.

| # | URL | Location | Industry | Primary service | Primary keyword | Proposed SEO title (≤60) | Pri |
|---|---|---|---|---|---|---|---|
| 1 | /locations/morbi/ | Morbi, GJ | Ceramic and vitrified tiles, sanitaryware | City hub (5 Morbi service pages) | design and website services Morbi | *keep* Design, Website and Marketing Services in Morbi \| Coding Media | P1 |
| 2 | /locations/kishangarh/ | Kishangarh, RJ | Marble and granite trading, processing | City hub (5 Kishangarh service pages) | design and website services Kishangarh | *keep* Design, Website and Marketing Services in Kishangarh | P1 |
| 3 | /locations/makrana/ | Makrana, RJ | White marble quarrying and supply | White marble catalog design | Makrana marble catalog design | White Marble Catalog Design in Makrana \| Coding Media | P2 |
| 4 | /locations/jalore/ | Jalore, RJ | Granite processing and export | Granite catalog design | granite catalog design Jalore | Granite Catalog Design Services in Jalore | P2 |
| 5 | /locations/jhalawar/ | Jhalawar, RJ | Kota stone | Kota stone catalog design | Kota stone catalog design | *keep* | P3 |
| 6 | /locations/khurja/ | Khurja, UP | Ceramic tableware and pottery | Ceramic tableware catalog | ceramic catalog design Khurja | *keep* | P2 |
| 7 | /locations/firozabad/ | Firozabad, UP | Glassware, bangles, decorative glass | Glassware catalog design | glass product catalog design Firozabad | Glassware Catalog Design Services in Firozabad | P2 |
| 8 | /locations/tiruppur/ | Tiruppur, TN | Knitwear and garment export | Knitwear catalog design | garment catalog design Tiruppur | Knitwear and Garment Catalog Design in Tiruppur | P1 |
| 9 | /locations/ludhiana/ | Ludhiana, PB | Hosiery, woollens, bicycles and parts | Hosiery catalog design | hosiery catalog design Ludhiana | Hosiery and Product Catalog Design in Ludhiana | P1 |
| 10 | /locations/panipat/ | Panipat, HR | Home furnishings, rugs, blankets | Home furnishing catalog | textile catalog design Panipat | Home Textile Catalog Design Services in Panipat | P1 |
| 11 | /locations/bhilwara/ | Bhilwara, RJ | Suiting and shirting fabric mills | Fabric catalog design | fabric catalog design Bhilwara | *keep* | P1 |
| 12 | /locations/varanasi/ | Varanasi, UP | Banarasi silk sarees | Saree catalog design | saree catalog design Varanasi | *keep* | P2 |
| 13 | /locations/bhadohi/ | Bhadohi, UP | Hand-knotted and tufted carpets | Carpet catalog design | carpet catalog design Bhadohi | *keep* | P1 |
| 14 | /locations/agra/ | Agra, UP | Leather footwear | Footwear catalog design | footwear catalog design Agra | Footwear Catalog Design Services in Agra | P1 |
| 15 | /locations/kanpur/ | Kanpur, UP | Leather goods, saddlery | Leather goods catalog | leather product catalog design Kanpur | *keep* | P2 |
| 16 | /locations/rajkot/ | Rajkot, GJ | Engineering, machine tools, castings | Machinery catalog design | industrial catalog design Rajkot | Machinery and Industrial Catalog Design in Rajkot | P1 |
| 17 | /locations/jamnagar/ | Jamnagar, GJ | Brass parts and fittings | Brass components catalog | brass parts catalog design Jamnagar | *keep* | P1 |
| 18 | /locations/coimbatore/ | Coimbatore, TN | Pumps, motors, textile machinery | Pump catalog design | pump catalog design Coimbatore | Pump and Machinery Catalog Design in Coimbatore | P1 |
| 19 | /locations/kolhapur/ | Kolhapur, MH | Foundries, castings | Foundry brochure design | foundry brochure design Kolhapur | *keep* | P2 |
| 20 | /locations/belagavi/ | Belagavi, KA | Foundries, precision engineering | Foundry company profile | company profile design Belagavi | *keep* | P2 |
| 21 | /locations/aligarh/ | Aligarh, UP | Locks and builders' hardware | Locks and hardware catalog | hardware catalog design Aligarh | *keep* | P1 |
| 22 | /locations/jalandhar/ | Jalandhar, PB | Sports goods, hand tools | Sports goods catalog | sports goods catalog design Jalandhar | *keep* | P2 |
| 23 | /locations/pune-pimpri-chinchwad/ | Pune, PCMC, MH | Auto components, engineering | Auto component website | manufacturer website development Pune | Auto Component Manufacturer Website Design, Pune | P1 |
| 24 | /locations/chennai/ | Chennai, TN | Automotive suppliers | Automotive supplier website | industrial website development Chennai | *keep* | P2 |
| 25 | /locations/jamshedpur/ | Jamshedpur, JH | Steel and engineering | Steel product catalog | steel catalog design Jamshedpur | *keep* | P2 |
| 26 | /locations/bhilai/ | Bhilai, CG | Steel, fabrication | Structural steel catalog | industrial catalog design Bhilai | *keep* | P2 |
| 27 | /locations/rourkela/ | Rourkela, OD | Steel products and processing | Steel products website | steel company website Rourkela | *keep* | P3 |
| 28 | /locations/jaipur/ | Jaipur, RJ | Jewellery, gemstones, handicrafts | Jewellery catalog design | jewellery catalog design Jaipur | Jewellery Catalog Design Services in Jaipur | P1 |
| 29 | /locations/jodhpur/ | Jodhpur, RJ | Furniture and handicraft export | Furniture catalog design | furniture catalog design Jodhpur | Furniture Catalog Design Services in Jodhpur | P1 |
| 30 | /locations/saharanpur/ | Saharanpur, UP | Wood carving, wooden furniture | Woodcraft catalog design | wooden furniture catalog Saharanpur | Woodcraft and Furniture Catalog Design, Saharanpur | P2 |
| 31 | /locations/moradabad/ | Moradabad, UP | Brass and metal handicraft export | Metal decor catalog | export catalog design Moradabad | *keep* | P1 |
| 32 | /locations/meerut/ | Meerut, UP | Cricket and sports goods | Cricket equipment catalog | sports product catalog design Meerut | *keep* | P2 |
| 33 | /locations/kannauj/ | Kannauj, UP | Attar and perfume | Attar packaging design | attar packaging design | *keep* | P2 |
| 34 | /locations/sivakasi/ | Sivakasi, TN | Printing, packaging printing | Printing company website | printing press website Sivakasi | *keep* | P3 |
| 35 | /locations/noida-greater-noida/ | Noida, UP | Electronics, mobile assembly | Electronics manufacturer website | website and AI agent development Noida | *keep* | P1 |
| 36 | /locations/sriperumbudur/ | Sriperumbudur, TN | Electronics and auto manufacturing | Electronics brochure design | manufacturing brochure design Chennai | *keep* | P3 |
| 37 | /locations/hyderabad/ | Hyderabad, TS | Pharma, bulk drugs | Pharma company website | pharma website development Hyderabad | *keep* | P1 |
| 38 | /locations/baddi/ | Baddi, HP | Pharma third-party manufacturing | Pharma brochure design | pharma brochure design Baddi | *keep* | P1 |
| 39 | /locations/bharuch-ankleshwar/ | Bharuch, Ankleshwar, GJ | Chemicals, dyes, pharma | Chemical company website | chemical company website Gujarat | *keep* | P2 |
| 40 | /locations/nashik/ | Nashik, MH | Grape and fresh produce export | Grape exporter website | grape exporter website Nashik | *keep* | P3 |
| 41 | /locations/guntur/ | Guntur, AP | Chilli and spices | Chilli packaging design | spice packaging design Guntur | *keep* | P3 |
| 42 | /locations/ratnagiri-sindhudurg/ | Ratnagiri, Sindhudurg, MH | Alphonso mango | Mango packaging design | mango box design Ratnagiri | *keep* | P3 |
| 43 | /locations/chittoor/ | Chittoor, AP | Mango pulp processing | Fruit pulp catalog | fruit pulp catalog design | *keep* | P3 |
| 44 | /locations/namakkal/ | Namakkal, TN | Poultry and eggs | Poultry supplier website | egg supplier website Namakkal | *keep* | P3 |
| 45 | /locations/surat/ | Surat, GJ | Textiles and diamonds | Textile and diamond catalog | textile catalog design Surat | *keep* | P1 |
| 46 | /locations/yamunanagar-jagadhri/ | Yamunanagar, Jagadhri, HR | Plywood, metalware | Plywood and metalware catalog | plywood catalog design Yamunanagar | *keep* | P2 |

H1: keep the current H1 on all 46 pages (decision 1). Meta descriptions: rewrite all 46 in the pattern "who it is for + what the catalog/site shows + delivery time + Jaipur studio working with <city> online", 140 to 160 characters, through the humanizer, at implementation. Prices stay out of hero but may stay in meta where they are now.

---

## 5. Supporting keywords, secondary services and links per page

Each line: 10 supporting keywords (the last two are conversational AI-style questions) · secondary services to add as a short section · links to add.

**Morbi** (catalog keywords below go to /catalog-designing-services-morbi/, not the hub). ceramic catalog designing company Morbi; GVT tile catalog design; PGVT tile catalog designer; porcelain tile catalog Gujarat; tile export catalog design; digital tile catalog PDF; tile brochure design Morbi; large format slab catalog; catalog design for tile manufacturers; "who designs tile catalogs for Morbi exporters?" · Secondary: tile manufacturer website, packaging boxes, brochure · Links: the 5 Morbi service pages, /tile-sanitaryware-catalog-design-service/, Kishangarh, Khurja.

**Kishangarh** (catalog keywords go to /catalog-designing-services-kishangarh/). marble catalog designer Rajasthan; imported marble catalog design; granite catalog design Kishangarh; stone slab catalog PDF; marble stock list design; marble brochure design; marble dealer website Kishangarh; catalog for marble processors; "which company makes marble catalogs in Kishangarh?"; "how should marble slabs be shown in a catalog?" · Secondary: the 5 Kishangarh service pages · Links: Makrana, Jalore, Jhalawar.

**Makrana.** Makrana white marble catalog; white marble supplier catalog; marble quality catalog design; marble inlay catalog design; temple marble catalog; marble handicraft catalog; marble slab catalog Rajasthan; marble brochure Makrana; "how to show marble grades in a catalog?"; "catalog designer for Makrana marble suppliers" · Secondary: handicraft export catalog · Links: Kishangarh, /handicraft-export-catalog-design-service/.

**Jalore.** granite catalog designer Rajasthan; granite export catalog; granite slab catalog design; granite colour catalog; monument granite catalog; granite tile catalog; granite brochure design; granite company website; "who designs granite catalogs for exporters?"; "what should a granite catalog include?" · Secondary: exporter website · Links: Kishangarh, Makrana.

**Jhalawar.** Kota stone supplier catalog; Kota stone brochure; natural stone catalog design; flooring stone catalog; stone cut size catalog; Kota stone website; stone catalog PDF for builders; sandstone and limestone catalog; "how to make a Kota stone catalog for builders?"; "catalog designer for stone suppliers in Rajasthan" · Secondary: brochure · Links: Kishangarh, Jalore.

**Khurja.** pottery catalog design; ceramic tableware catalog; crockery catalog designer; ceramic mug catalog; dinner set catalog design; hotel crockery catalog; ceramic export catalog; ceramic packaging design; "who designs crockery catalogs for Khurja makers?"; "what goes in a tableware catalog?" · Secondary: packaging, e-commerce website · Links: Firozabad, Morbi, /packaging-design-service/.

**Firozabad.** glass product catalog design Firozabad; glassware catalog designer; bangle catalog design; decorative glass catalog; glass lighting catalog; glass export catalog; glassware packaging design; glass product brochure; "catalog designer for Firozabad glass makers"; "how to photograph glassware for a catalog?" · Secondary: lighting catalog, packaging · Links: /lighting-catalog-design-service/, Khurja, Moradabad.

**Tiruppur.** garment catalog design Tiruppur; knitwear export catalog; T-shirt catalog designer; apparel lookbook design; garment line sheet design; private label catalog; kidswear catalog design; garment exporter website; "who makes garment catalogs for Tiruppur exporters?"; "line sheet vs catalog for apparel buyers" · Secondary: exporter website, lookbook · Links: Ludhiana, /textile-fabric-catalog-design-service/, /fashion-website-designing-service/.

**Ludhiana.** product catalog design Ludhiana; hosiery catalog designer; woollen garment catalog; bicycle parts catalog design; bicycle catalog Ludhiana; knitwear catalog Punjab; hosiery distributor catalog; Ludhiana manufacturer brochure; "catalog designer for Ludhiana hosiery brands"; "how to make a bicycle parts catalog?" · Secondary: bicycle and parts catalog section, industrial catalog · Links: Tiruppur, Jalandhar, /industrial-catalogue-design-service/.

**Panipat.** home textile catalog design; home furnishing catalog Panipat; rug catalog designer; blanket catalog design; curtain and cushion catalog; textile export catalog; bath mat catalog design; handloom catalog; "who designs home textile catalogs for Panipat exporters?"; "what do importers want in a home furnishing catalog?" · Secondary: exporter website · Links: Bath Rug case study (exists), Bhadohi, /textile-fabric-catalog-design-service/.

**Bhilwara.** fabric catalog designer; suiting fabric catalog; shirting catalog design; textile mill catalog; fabric swatch catalog; shade card design; yarn catalog design; textile brochure Rajasthan; "who designs shade cards for fabric mills?"; "what should a fabric catalog include?" · Secondary: shade cards, mill website · Links: Textile Fabric case study (exists), Surat, Panipat.

**Varanasi.** Banarasi saree catalog design; silk saree catalog; saree lookbook design; bridal saree catalog; saree WhatsApp catalog; handloom saree brochure; saree e-commerce website; ethnic wear catalog; "how to make a saree catalog for wholesale buyers?"; "catalog designer for Banarasi saree sellers" · Secondary: e-commerce website · Links: Surat, /fashion-website-designing-service/.

**Bhadohi.** carpet catalog designer; rug catalog design; hand-knotted carpet catalog; carpet export catalog; rug collection lookbook; carpet exporter website; rug design catalog PDF; tufted rug catalog; "who designs rug catalogs for Bhadohi exporters?"; "what do carpet importers check in a catalog?" · Secondary: exporter website · Links: Bath Rug case study, Panipat, /handicraft-export-catalog-design-service/.

**Agra.** footwear catalog designer; shoe catalog design; leather shoe export catalog; footwear lookbook; shoe brand brochure; footwear e-commerce website; men's shoe catalog; footwear distributor catalog; "catalog designer for Agra shoe manufacturers"; "how many photos per shoe in a catalog?" · Secondary: e-commerce website, packaging · Links: Kanpur, /e-commerce-website-design/.

**Kanpur.** leather goods catalog designer; saddlery catalog design; leather bag catalog; leather export catalog; leather belt and wallet catalog; leather company brochure; leather exporter website; harness catalog design; "who designs leather product catalogs in Kanpur?"; "what goes in a saddlery catalog?" · Secondary: exporter website · Links: Agra, /handicraft-export-catalog-design-service/.

**Rajkot.** machinery catalog designer Rajkot; machine tool catalog; casting catalog design; diesel engine parts catalog; submersible pump catalog; engineering brochure Rajkot; industrial product catalog Gujarat; machinery website design; "who makes machinery catalogs in Rajkot?"; "what specs go in a machinery catalog?" · Secondary: manufacturer website, company profile · Links: Jewellery Machinery case study (exists), Jamnagar, Coimbatore, /industrial-catalogue-design-service/.

**Jamnagar.** brass parts catalog designer; brass fittings catalog; brass components catalog Gujarat; brass hardware catalog; part number catalog design; brass exporter catalog; precision turned parts catalog; brass company website; "how to organise hundreds of brass parts in a catalog?"; "catalog designer for Jamnagar brass manufacturers" · Secondary: exporter website · Links: Rajkot, Aligarh, /industrial-catalogue-design-service/.

**Coimbatore.** pump catalog designer; machinery catalog design Coimbatore; motor catalog design; agricultural pump catalog; borewell pump catalog; textile machinery brochure; wet grinder catalog; pump manufacturer website; "which company designs pump catalogs?"; "should a pump catalog show performance curves?" · Secondary: manufacturer website, electrical catalog · Links: Rajkot, /electrical-product-catalogue-design-service/.

**Kolhapur.** foundry brochure designer; casting company brochure; foundry company profile; engineering brochure Kolhapur; casting catalog design; foundry website design; auto casting brochure; supplier registration brochure; "what should a foundry brochure include?"; "brochure designer for Kolhapur foundries" · Secondary: company profile, website · Links: Belagavi, /company-profile-design-service/.

**Belagavi.** foundry company profile; company profile design Karnataka; precision engineering brochure; casting supplier profile; aerospace supplier brochure; engineering company profile; foundry website; capability brochure design; "company profile vs brochure for a foundry"; "who designs company profiles for manufacturers?" · Secondary: brochure, website · Links: Kolhapur, /company-profile-design-service/.

**Aligarh.** lock catalog design; hardware catalog designer; padlock catalog; door hardware catalog; builders' hardware catalog; hardware distributor catalog; lock company brochure; hardware manufacturer website; "catalog designer for Aligarh lock makers"; "how should locks be grouped in a catalog?" · Secondary: website, packaging · Links: Jamnagar, /industrial-catalogue-design-service/.

**Jalandhar.** sports goods catalog designer; sports equipment catalog; hand tools catalog design; sports export catalog; sportswear catalog; sports dealer catalog; sports company website; team kit catalog; "who designs sports goods catalogs in Jalandhar?"; "catalog for sports goods exporters" · Secondary: hand tools catalog section · Links: Meerut, Ludhiana.

**Pune / PCMC.** website for manufacturers Pune; auto component website design; engineering company website Pune; industrial website development; OEM supplier website; RFQ form website; manufacturing company website Maharashtra; auto parts catalog design; "recommend a website company for manufacturers in Pune"; "what should an auto parts supplier website show?" · Secondary: industrial catalog, company profile · Links: Chennai, Kolhapur, /custom-website-development-service/.

**Chennai.** industrial website development Chennai; automotive supplier website; engineering website design Tamil Nadu; component manufacturer website; B2B website design Chennai; multi-language industrial website; supplier website for OEMs; industrial catalog Chennai; "who builds websites for automotive suppliers in Chennai?"; "what pages does an auto supplier website need?" · Secondary: industrial catalog · Links: Pune, Sriperumbudur, Coimbatore.

**Jamshedpur.** steel catalog designer; steel product catalog; industrial brochure design Jamshedpur; fabrication catalog; engineering company brochure; steel weight table catalog; steel trader catalog; steel company website; "who designs catalogs for steel companies?"; "should a steel catalog include weight tables?" · Secondary: industrial brochure (brief's keyword) · Links: Steel Fabrication case study (exists), Bhilai, Rourkela.

**Bhilai.** industrial catalog design Bhilai; structural steel catalog; steel section catalog; fabrication company brochure; steel profile drawing catalog; steel supplier catalog; engineering catalog Chhattisgarh; fabrication website; "how to show steel sections in a catalog?"; "catalog designer for fabrication companies" · Secondary: brochure · Links: Steel Fabrication case study, Jamshedpur.

**Rourkela.** steel company website design; steel supplier website; steel trader website; steel processing company website; industrial website Odisha; steel catalog design; plate and sheet supplier website; steel enquiry form website; "what should a steel supplier website show?"; "website company for steel businesses" · Secondary: steel catalog · Links: Jamshedpur, Bhilai.

**Jaipur.** jewellery catalog designer Jaipur; gemstone catalog design; jewellery export catalog; silver jewellery catalog; jewellery lookbook Jaipur; kundan jewellery catalog; handicraft catalog Jaipur; jewellery e-commerce website Jaipur; "best jewellery catalog designer in Jaipur" (answer honestly, no "best" claim); "jewellery lookbook vs wholesale catalog" · Secondary: jewellery e-commerce website, handicraft catalog · Links: /jewellery-ecommerce-website-development-service/, /handicraft-export-catalog-design-service/, Jodhpur.

**Jodhpur.** furniture catalog designer; furniture export catalog; handicraft catalog Jodhpur; wooden furniture catalog; furniture CBM catalog; furniture trade fair catalog; furniture exporter website; home decor catalog; "who designs furniture export catalogs in Jodhpur?"; "what do furniture importers want in a catalog?" · Secondary: furniture website · Links: /furniture-catalog-design-service/, /furniture-websites-development/, Saharanpur.

**Saharanpur.** wooden furniture catalog design; wood carving catalog; woodcraft export catalog; handicraft catalog Saharanpur; carved furniture catalog; wooden decor catalog; furniture exporter brochure; woodcraft website; "how to show hand carving in a catalog?"; "catalog designer for wooden handicraft exporters" · Secondary: exporter website · Links: Jodhpur, /furniture-catalog-design-service/.

**Moradabad.** metal handicraft catalog; brass decor catalog design; export catalog designer Moradabad; home decor catalog; metal lighting catalog; handicraft exporter website; packing detail catalog; trade fair catalog; "who designs export catalogs in Moradabad?"; "what packing details go in a handicraft catalog?" · Secondary: exporter website, lighting catalog · Links: /handicraft-export-catalog-design-service/, /lighting-catalog-design-service/, Firozabad.

**Meerut.** sports product catalog design; cricket bat catalog; cricket equipment catalog; sports goods catalog Meerut; cricket ball catalog; sports dealer catalog; sports brand packaging; sports goods website; "how to list cricket bats in a catalog?"; "catalog designer for sports goods makers" · Secondary: packaging, website · Links: Jalandhar.

**Kannauj.** attar packaging design; perfume label design; attar bottle label; fragrance box design; perfume packaging designer; attar brand design; attar e-commerce website; perfume catalog design; "how to design labels for small attar bottles?"; "packaging designer for attar brands" · Secondary: label design, catalog · Links: /packaging-design-service/, /label-design-service/, /cosmetics-packaging-design-service/.

**Sivakasi.** printing press website; printing company website design; packaging printer website; offset printing website; print quote form website; printing company catalog; label printer website; diary and calendar printer website; "what pages does a printing company website need?"; "website company for printers" · Secondary: product catalog · Links: /website-development-services/.

**Noida / Greater Noida.** website and AI agent development Noida; electronics manufacturer website; electronics company website design; datasheet website; AI chatbot for manufacturers; WhatsApp AI agent Noida; B2B website Noida; OEM enquiry website; "website and AI agent company for Noida manufacturers"; "can an AI agent qualify B2B leads?" · Secondary: AI agent development (brief's keyword) · Links: /whatsapp-ai-agent-service/, /lead-generation-ai-agent-service/, Sriperumbudur.

**Sriperumbudur.** electronics manufacturing brochure; EMS company brochure; manufacturing brochure Chennai; SMT capability brochure; company profile electronics; supplier evaluation brochure; electronics company website; auto parts brochure; "what goes in an EMS company brochure?"; "brochure designer for electronics manufacturers" · Secondary: company profile · Links: Chennai, Noida, /company-profile-design-service/.

**Hyderabad.** pharma website development Hyderabad; pharmaceutical company website; bulk drug company website; API manufacturer website; pharma brochure design Hyderabad; pharma product catalog; pharma company profile; life sciences website; "who builds websites for pharma companies in Hyderabad?"; "what can a pharma company publish on its website?" · Secondary: pharma brochure · Links: Helium Foils case study (exists), Baddi, /pharmaceutical-brochure-design-service/.

**Baddi.** pharma brochure design Baddi; third-party manufacturing brochure; pharma company profile; pharma product list design; PCD pharma brochure; pharma visual aid design; pharma website Himachal; contract manufacturing brochure; "what should a third-party pharma brochure show?"; "brochure designer for pharma manufacturers" · Secondary: company profile, website · Links: Helium Foils case study, Hyderabad, /pharmaceutical-brochure-design-service/.

**Bharuch / Ankleshwar.** chemical company website; company profile design Ankleshwar; industrial website development Bharuch; chemical product catalog; dye company website; TDS download website; chemical exporter website; CAS number product pages; "what should a chemical product page show?"; "website company for chemical manufacturers in Gujarat" · Secondary: company profile (brief's keyword), AI quotation assistant · Links: /ai-quotation-assistant-for-chemical-distributors/, /company-profile-design-service/.

**Nashik.** grape exporter website; fresh produce export website; agri export website design; grape packhouse website; onion exporter website; winery website; export brochure design; agri company profile; "what do grape importers look for on a website?"; "website company for agri exporters" · Secondary: export brochure · Links: Ratnagiri, Guntur.

**Guntur.** chilli packaging design; spice packaging designer; chilli powder pouch design; spice brand label; spice export packaging; masala packaging design; spice company website; FMCG pouch design; "how to design chilli pouches for different varieties?"; "packaging designer for spice brands" · Secondary: label design, website · Links: /packaging-design-service/, /label-design-service/.

**Ratnagiri / Sindhudurg.** mango box design; Alphonso mango packaging; mango carton design; fruit gift box design; mango brand label; mango e-commerce website; corporate gift box design; agri packaging design; "what should a mango carton show?"; "who designs mango boxes for farmers?" · Secondary: e-commerce website · Links: Nashik, Chittoor.

**Chittoor.** fruit pulp catalog design; mango pulp catalog; food product catalog; aseptic pulp brochure; food processing company profile; food exporter website; spec sheet design; pulp packaging label; "what specs go in a fruit pulp catalog?"; "catalog designer for food processors" · Secondary: company profile, label · Links: Ratnagiri, Guntur.

**Namakkal.** egg supplier website; poultry company website; poultry farm website design; egg wholesale enquiry website; poultry feed website; egg packaging design; poultry company brochure; agri business website; "what should an egg supplier website show?"; "website company for poultry businesses" · Secondary: packaging · Links: Nashik.

**Surat.** textile catalog design Surat; diamond catalog design; saree catalog Surat; fabric catalog designer Gujarat; polyester fabric catalog; jewellery and diamond lookbook; textile exporter website; trade-only diamond PDF; "who designs textile catalogs in Surat?"; "can a diamond catalog be kept private?" · Secondary: website · Links: Textile Fabric case study, Bhilwara, Varanasi.

**Yamunanagar / Jagadhri.** plywood catalog design; plywood brand brochure; laminate catalog design; metalware catalog; utensil catalog design; plywood dealer catalog; plywood company website; hardware and metalware brochure; "what should a plywood catalog show?"; "catalog designer for plywood brands" · Secondary: website · Links: Panipat, Aligarh.

---

## 6. Content plan for every location page (to reach 3,000+ characters of useful text)

New sections, in this order, reusing the existing location page layout (no redesign):

| Section | Content | Unique per page? |
|---|---|---|
| Hero | Keep H1, intro (20 to 28 words), delivery time, Project Enquiry, WhatsApp. Hero picture already added 12 Dec; keep it | Yes |
| **Industry overview (new)** | 2 short paragraphs: what the cluster makes and sells, who buys, and what those buyers check before they enquire. No statistics unless sourced; sources listed in `docs/LOCATION_SOURCES.md` | Yes |
| What you get | Existing family cards | Shared by family |
| **Specialised services (new)** | 2 or 3 cards for that trade (for example Morbi: series catalogs, export edition, tile maker website) with links | Yes |
| What to include | Existing | Yes |
| **Business benefits (new)** | 4 points: dealer presentations, export buyers, product presentation, fewer back-and-forth calls, written for that trade | Yes |
| **Related work** | Catalog portfolio exists on 30 pages; add real website, brochure or packaging work to the other 16 where it matches, else none | Where real |
| What we need to quote | Existing, with price box | Yes |
| **Process (new)** | Enquiry, requirements, design, revisions, approval, delivery; shared component, one city-specific line | Mostly shared |
| **Why Coding Media (new)** | Verified facts only: Jaipur studio since 2017, owner-supplied ratings strip already in footer, real case studies, WhatsApp updates. No "best" claims | Shared |
| FAQs | Raise from 2 to 6 to 8 per page; new questions on cost, time, export versions, language, print vs PDF, revisions. FAQPage schema from the same list | Yes |
| **Final CTA (new)** | Trade-specific line, Project Enquiry and WhatsApp | Yes |

Estimated new copy: about 46 overviews, 46 benefit lists, 46 service blocks, about 230 new FAQs. All of it goes through the humanizer and the CLAUDE.md fact rules (no invented clients, offices, results or numbers).

## 7. Service page additions (national pages)

Add an "Industries we design for" section with links to the matching location pages, without rewriting existing copy (protects current rankings):

| Service page | Industry links to add |
|---|---|
| /online-catalog-designing-service/ | Morbi tiles, Kishangarh marble, Jodhpur furniture, Rajkot machinery, Tiruppur garments, Panipat textiles |
| /industrial-catalogue-design-service/ | Rajkot, Coimbatore, Jamnagar, Aligarh, Jamshedpur, Bhilai |
| /brochure-design-service/ | Kolhapur, Baddi, Sriperumbudur, Jamshedpur |
| /company-profile-design-service/ | Belagavi, Bharuch-Ankleshwar |
| /packaging-design-service/ | Kannauj, Guntur, Ratnagiri |
| /website-development-services/ | Pune, Chennai, Noida, Hyderabad, Rourkela |
| /whatsapp-ai-agent-service/, /lead-generation-ai-agent-service/ | Noida |
| /furniture-catalog-design-service/, /textile-fabric-catalog-design-service/, /tile-sanitaryware-catalog-design-service/, /handicraft-export-catalog-design-service/ | Their matching clusters |

Since 11 Dec every service page already lists its location pages under Related services, so no location page is orphaned. This block adds trade context (one line per industry) rather than links alone; lower priority than the location content.

## 8. Technical and GEO work

| Item | Status | Action |
|---|---|---|
| Unique titles, descriptions, canonical, one H1 | Verified by `check:seo` | Keep |
| Prerendered HTML, sitemap, Markdown copies, llms.txt | Verified in build | Add new sections to the prerender so AI crawlers read them |
| Service JSON-LD | Present | Add `areaServed` Place for the city plus "India"; keep provider as the Jaipur Organization |
| FAQPage | Present (2) | Grows with the FAQ list |
| Hero and work images | Real-work hero picture on all 46 (desktop); catalog portfolio on 30 | Same rules for any new picture: real work or licensed, WebP, descriptive names and alt text |
| Analytics events | Not installed | Needs GA4 ID (decision 5) |
| AI visibility testing | **Not tested** | I cannot sign in to ChatGPT, Gemini or Copilot. Perplexity and Google can be checked in the browser if you want; results would be logged with date in `docs/AI_VISIBILITY_LOG.md`, nothing assumed |
| Search Console, rankings, traffic | **Not available** | Needs your Search Console access or an export before any ranking claims |

## 9. Off-page (owner actions, not code)

Keep Google Business Profile, IndiaMART, JustDial and LinkedIn details identical to the site (name, Sanganer address, phone, email). Ask clients whose work is shown for a "Designed by Coding Media" footer credit and a genuine Google review. List the company in relevant exporter and manufacturer directories by hand (no automated submissions). Publish the real case studies on LinkedIn.

## 10. Proposed order of work

1. The 16 pages under 3,000 characters first (website, brochure, packaging), then the other P1 pages (20): new sections, 6 to 8 FAQs, meta rewrite, service-page links.
2. P2 pages (17), then P3 (9).
3. National service page "Industries" blocks.
4. Rebuild, `check:seo`, measure text length per page (target 3,000+), validate JSON-LD, check phones.
5. Update CHANGELOG, FILE_MAPPING, AI_SEARCH_QUERIES and CLAUDE.md.
