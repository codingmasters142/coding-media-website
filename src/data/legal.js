import { SITE, ROUTES } from './site'

// Privacy Policy, Terms and Conditions and Cookie Policy (added 4 Dec 2026).
// Written for an Indian business under the Information Technology Act, 2000
// and the Digital Personal Data Protection Act, 2023. The text only describes
// what the site really does (checked in the code on 23 Dec 2026):
// - Google Analytics 4 loads only after Accept (src/lib/analytics.js), with
//   Google signals and ad personalisation off; no advertising cookies;
// - the enquiry form opens WhatsApp and stores nothing on our side;
// - Google reviews load through the Google Maps JavaScript API and are cached
//   in sessionStorage for 6 hours (src/lib/googlePlace.js);
// - fonts are self-hosted;
// - the cookie choice is kept in localStorage (cm-cookie-choice) and asked
//   again after a year.
// If any of that changes (an ad tag, a backend form, a chat widget), update
// these pages in the same change. The owner should have a lawyer review the
// final wording before launch.
//
// Body items: a string is a paragraph, { list: [...] } is a bullet list.

// Each document has its own date: change it when that document changes.
const DEC_4 = { updated: '4 December 2026', updatedIso: '2026-12-04' }
const DEC_23 = { updated: '23 December 2026', updatedIso: '2026-12-23' }

const contactLine = `Email ${SITE.email} or call or WhatsApp ${SITE.phone}.`

export const PRIVACY = {
  id: 'privacy',
  ...DEC_23,
  path: ROUTES.privacy,
  name: 'Privacy Policy',
  h1: ['Privacy', 'Policy', ''],
  title: 'Privacy Policy | Coding Media Jaipur',
  description:
    'How Coding Media collects, uses and protects your personal data when you visit codingmedia.in or hire us, and your rights under the DPDP Act, 2023.',
  intro:
    'This policy explains what personal data Coding Media collects when you use codingmedia.in or work with us, why we need it and what you can ask us to do with it.',
  sections: [
    {
      id: 'who-we-are',
      h: 'Who we are',
      body: [
        `Coding Media is a website development, design and digital marketing business based in ${SITE.locality}, ${SITE.region}, ${SITE.countryName}. For this policy, Coding Media is the "Data Fiduciary" under the Digital Personal Data Protection Act, 2023 (DPDP Act). "We" and "us" mean Coding Media. "You" means a visitor to this website or a client or enquirer.`,
      ],
    },
    {
      id: 'what-we-collect',
      h: 'What data we collect',
      body: [
        'We collect only what you give us or what is needed to run the website:',
        {
          list: [
            'Contact details you share when you enquire: your name, phone number, email address, company name and the message you write.',
            'Project material you send us as a client, such as logos, product photos, text, price lists and login details for your website, hosting or ad accounts.',
            'Payment details such as your billing name, GST number and payment reference. We do not collect card or UPI PINs on this website.',
            'Basic technical data that any web server records when a page loads: IP address, browser type, the page you asked for and the time. Our hosting provider may keep these logs for security.',
            'If you accept analytics cookies: the pages you visit, how you reached the site, your device and browser type, and your approximate location (city or region). Google Analytics collects this for us.',
          ],
        },
        'We do not ask for sensitive data such as health, financial account passwords, caste, religion or biometric data, and we ask you not to send it.',
      ],
    },
    {
      id: 'enquiry-form',
      h: 'How the enquiry form works',
      body: [
        'The form on our contact page does not save anything on our servers. When you press the button, it opens WhatsApp with your message filled in, and you choose whether to send it. Once you send it, the message is handled by WhatsApp (Meta) under its own privacy policy, and we receive it on our business WhatsApp number.',
      ],
    },
    {
      id: 'how-we-use',
      h: 'How we use your data',
      body: [
        {
          list: [
            'To reply to your enquiry and send you a quote.',
            'To plan, build and deliver the work you hire us for, and to support you after delivery.',
            'To send invoices, keep accounts and meet tax and legal duties.',
            'To keep the website secure and find technical problems.',
            'To see which pages people visit and improve them, if you accept analytics cookies.',
          ],
        },
        'We do not sell or rent your personal data, and we do not use it for advertising profiles. We only message you about your enquiry or project unless you ask for more.',
      ],
    },
    {
      id: 'legal-basis',
      h: 'Consent and lawful use',
      body: [
        'Under the DPDP Act we use your data with your consent, which you give when you contact us or sign a quote, or for legitimate uses the Act allows, such as following the law or keeping records you asked us to keep. You can withdraw your consent at any time by writing to us. For analytics cookies, use the Cookie settings link at the bottom of any page. Withdrawing consent does not affect work already done, and we may need to stop a project that cannot continue without the data.',
      ],
    },
    {
      id: 'sharing',
      h: 'Who we share data with',
      body: [
        'We share data only when the work needs it:',
        {
          list: [
            'Service providers that run our tools, such as WhatsApp, email, cloud storage and our web hosting company.',
            'Google, which runs Google Analytics for us, if you accept analytics cookies.',
            'Platforms you ask us to set up for you, such as domain registrars, hosting, Shopify, WordPress plugins, Google Business Profile, Google Ads or Meta ads.',
            'Our accountant, and government or legal authorities when the law requires it.',
          ],
        },
        'Some of these providers store data outside India. We use well-known providers and share only what the task needs.',
      ],
    },
    {
      id: 'google-reviews',
      h: 'Google reviews on this website',
      body: [
        'Some pages show our rating and reviews from Google. To load them, your browser connects to Google Maps, which receives your IP address and browser details under the Google Privacy Policy. We do not get any personal data from that connection. See our Cookie Policy for how the review data is cached in your browser.',
      ],
    },
    {
      id: 'retention',
      h: 'How long we keep data',
      body: [
        'Enquiries that do not become projects are deleted from our working tools within 12 months. Client project files are kept while the project is active and for up to 3 years after, so we can help with updates and reprints, unless you ask us to delete them sooner. Invoices and accounting records are kept for as long as Indian tax law requires, which is usually 8 years.',
      ],
    },
    {
      id: 'security',
      h: 'How we protect your data',
      body: [
        'We limit access to the people working on your project, use accounts protected with strong passwords and two-step login where the tool allows it, and change or return website and hosting logins when a project ends. No system is completely safe. If a personal data breach affects you, we will inform you and the Data Protection Board of India as the DPDP Act requires.',
      ],
    },
    {
      id: 'your-rights',
      h: 'Your rights',
      body: [
        'Under the DPDP Act you can ask us to:',
        {
          list: [
            'Tell you what personal data we hold about you and who we have shared it with.',
            'Correct, complete or update your data.',
            'Delete your data when it is no longer needed for the purpose you gave it for, or when you withdraw consent.',
            'Name another person to use these rights for you if you die or cannot act.',
          ],
        },
        `To use any of these rights, ${contactLine} We will reply within 30 days.`,
      ],
    },
    {
      id: 'children',
      h: 'Children',
      body: [
        'Our services are for businesses and adults. We do not knowingly collect data from anyone under 18. If you think a child has sent us personal data, contact us and we will delete it.',
      ],
    },
    {
      id: 'grievance',
      h: 'Questions and complaints',
      body: [
        `For any privacy question or complaint, contact Coding Media, ${SITE.locality}, ${SITE.region}. ${contactLine} If you are not satisfied with our answer, you can complain to the Data Protection Board of India.`,
      ],
    },
    {
      id: 'changes',
      h: 'Changes to this policy',
      body: [
        'We will update this page when our tools or the law change. The date at the top shows the latest version.',
      ],
    },
  ],
}

export const TERMS = {
  id: 'terms',
  ...DEC_4,
  path: ROUTES.terms,
  name: 'Terms and Conditions',
  h1: ['Terms and', 'Conditions', ''],
  title: 'Terms and Conditions | Coding Media Jaipur',
  description:
    'Terms for using codingmedia.in and hiring Coding Media for websites, design, SEO and AI work: quotes, payments, revisions, ownership and liability.',
  intro:
    'These terms apply when you use codingmedia.in and when you hire Coding Media for a project. Your written quote can add to or change them for that project.',
  sections: [
    {
      id: 'agreement',
      h: 'Using this website',
      body: [
        'By using this website you agree to these terms. The content is general information about our services. Prices and delivery times on service pages are starting points for simple projects; your quote is what we agree to.',
        'You may not copy our designs, text or portfolio images for your own use, try to break or overload the website, or use it for anything unlawful.',
      ],
    },
    {
      id: 'quotes',
      h: 'Quotes and scope of work',
      body: [
        'Every project starts with a written quote sent on WhatsApp or email. It lists what we will deliver, the price, the timeline, the payment schedule and how many rounds of changes are included. The project starts when you accept the quote and make the first payment it asks for.',
        'Work that is not in the quote, such as extra pages, new features or design changes after approval, is charged separately. We will tell you the cost before we start it.',
      ],
    },
    {
      id: 'payments',
      h: 'Payments',
      body: [
        'Prices are in Indian Rupees and GST is added where it applies. Payment is due as set out in your quote. We may pause work, or hold back final files and website access, while a payment is overdue.',
        'Third-party costs are paid by you unless the quote includes them. These include domain names, hosting, paid themes and plugins, stock images, printing, ad spend on Google or Meta, and API or AI usage fees.',
      ],
    },
    {
      id: 'your-part',
      h: 'Your part of the project',
      body: [
        'Timelines depend on getting your content, feedback and approvals on time. If these are delayed, the delivery date moves by the same time. If a project stays on hold for more than 60 days because we are waiting on you, we may close it and bill for the work done.',
        'You confirm that you have the right to use the logos, photos, text and other material you send us, and that it does not break the rights of others or Indian law. You are responsible for the accuracy of product details, prices, medical claims and other facts in your content.',
      ],
    },
    {
      id: 'revisions',
      h: 'Approvals and revisions',
      body: [
        'Your quote says how many rounds of changes are included. Once you approve a design, a print file or a live website, later changes count as new work. For print work, please check the final proof carefully; we are not responsible for printing costs after you approve a file.',
      ],
    },
    {
      id: 'ownership',
      h: 'Who owns the work',
      body: [
        'When the project is fully paid, you own the final designs, text and website files we made for you. Until then, they stay with us.',
        'Fonts, stock images, themes, plugins and software that belong to other companies stay under their own licences. Our working files, internal tools and reusable code are not part of the handover unless the quote says so.',
        'We may show the finished work in our portfolio and on social media. If you want the project kept private, tell us in writing before it starts.',
      ],
    },
    {
      id: 'results',
      h: 'Marketing and SEO results',
      body: [
        'We do the work that is listed in your plan, such as SEO, GEO, content, ads and social media. Search engines, AI tools and ad platforms decide rankings, citations and costs themselves, so we cannot promise a set position, traffic or number of leads. We will report what we did and what changed.',
      ],
    },
    {
      id: 'hosting',
      h: 'Hosting, accounts and support',
      body: [
        'Domains, hosting and other accounts should be registered in your name. After launch, support is what your quote includes. Updates, backups and fixes after that period are charged unless you have a maintenance plan with us. We are not responsible for problems caused by changes made by you, another developer, a hosting company or a plugin update after handover.',
      ],
    },
    {
      id: 'cancellation',
      h: 'Cancellation and refunds',
      body: [
        'You can cancel a project in writing at any time. You pay for the work done up to that date. Advance payments for work already started are not refunded. Monthly services such as SEO or social media can be stopped with written notice before the next billing month.',
      ],
    },
    {
      id: 'liability',
      h: 'Limits of our liability',
      body: [
        'We do our work with reasonable care. We are not liable for indirect losses such as lost profit, lost data or business interruption. Our total liability for any project is limited to the amount you paid us for that project. Nothing in these terms limits a liability that cannot be limited under Indian law.',
      ],
    },
    {
      id: 'confidentiality',
      h: 'Confidentiality',
      body: [
        'We keep your business information, logins and unpublished material private and use them only for your project. Our Privacy Policy explains how we handle personal data.',
      ],
    },
    {
      id: 'law',
      h: 'Governing law',
      body: [
        `These terms follow the laws of India. If a dispute cannot be settled by talking it through, the courts in ${SITE.locality}, ${SITE.region} will have jurisdiction.`,
      ],
    },
    {
      id: 'credits',
      h: 'Icon credits',
      body: [
        'The icons on this website are Uicons by Flaticon (www.flaticon.com/uicons), used under the free Flaticon licence.',
      ],
    },
    {
      id: 'contact',
      h: 'Contact',
      body: [`Questions about these terms? ${contactLine}`],
    },
  ],
}

export const COOKIES = {
  id: 'cookies',
  ...DEC_23,
  path: ROUTES.cookies,
  name: 'Cookie Policy',
  h1: ['Cookie', 'Policy', ''],
  title: 'Cookie Policy | Coding Media',
  description:
    'Which cookies codingmedia.in uses, including Google Analytics cookies that load only if you accept them. How to change your choice or clear stored data.',
  intro:
    'This page lists the cookies and browser storage codingmedia.in uses and how your browser caches the site. Google Analytics cookies are set only if you accept them. We do not use advertising cookies.',
  sections: [
    {
      id: 'what-are-cookies',
      h: 'What cookies and browser storage are',
      body: [
        'Cookies are small text files a website saves in your browser. Local storage and session storage work in a similar way, but the data stays in your browser and is not sent to the server with each request. Session storage is cleared when you close the tab.',
      ],
    },
    {
      id: 'what-we-use',
      h: 'What this website stores',
      body: [
        'The two Google Analytics cookies are set only after you press Accept in the cookie notice. The other two items are kept in your browser storage and are not cookies.',
        {
          table: {
            head: ['Name', 'Type', 'What it does', 'How long'],
            rows: [
              ['_ga', 'Analytics cookie', 'Google Analytics uses it to tell one visitor from another, with a random number.', 'Up to 2 years'],
              ['_ga_PWTN1SKZPH', 'Analytics cookie', 'Google Analytics uses it to keep track of one visit.', 'Up to 2 years'],
              ['cm-cookie-choice', 'Local storage', 'Remembers whether you pressed Accept or Reject.', 'We ask again after 1 year'],
              ['cm-google-place-v2', 'Session storage', 'Keeps our Google rating and reviews so they load faster as you move between pages.', '6 hours, or until you close the tab'],
            ],
          },
        },
        'None of these holds your name, phone number or email address.',
      ],
    },
    {
      id: 'analytics',
      h: 'Google Analytics and your choice',
      body: [
        'If you press Accept, Google Analytics tells us which pages people visit, how they found the site, what kind of device they use and roughly where they are. We use this to improve our pages. Google signals and ad personalisation are switched off in our setup.',
        'If you press Reject, or make no choice, Google Analytics does not load and its cookies are not set. The website works the same either way.',
        'To change your mind, press Cookie settings at the bottom of any page. If you switch to Reject, we stop Google Analytics and delete its cookies from your browser.',
      ],
    },
    {
      id: 'third-party',
      h: 'Third-party services',
      body: [
        'To show our Google reviews, the site loads the Google Maps JavaScript API. Google may set or read its own cookies and receives your IP address when this happens. How Google uses that data is covered by the Google Privacy Policy.',
        'Links to WhatsApp, email and social media open those services, which use their own cookies under their own policies.',
        'We do not use Meta Pixel or any other advertising tags. If we add one later, we will update this page and ask for your consent first.',
      ],
    },
    {
      id: 'cache',
      h: 'How the site is cached',
      body: [
        'To load quickly, your browser saves copies of our images, fonts, styles and scripts. This is the browser cache. On your next visit, the browser reuses these files instead of downloading them again. The cache holds no personal data. When we update the site, file names change, so you get the new version automatically.',
        'If a page looks out of date or broken, a hard refresh (Ctrl + F5 on Windows, Cmd + Shift + R on Mac) loads it fresh.',
      ],
    },
    {
      id: 'control',
      h: 'How to clear or block cookies and cache',
      body: [
        'You can delete cookies, site data and cached files at any time from your browser settings:',
        {
          list: [
            'Chrome: Settings, Privacy and security, Delete browsing data.',
            'Safari on iPhone: Settings, Apps, Safari, Clear History and Website Data.',
            'Firefox: Settings, Privacy and Security, Cookies and Site Data, Clear Data.',
            'Edge: Settings, Privacy, search and services, Clear browsing data.',
          ],
        },
        'Blocking cookies will not stop this website from working. If you block third-party cookies, Google reviews may not appear.',
      ],
    },
    {
      id: 'contact',
      h: 'Questions',
      body: [`For questions about cookies or your data, ${contactLine} Our Privacy Policy has more detail.`],
    },
  ],
}

export const LEGAL_PAGES = [PRIVACY, TERMS, COOKIES]

// Plain text of one section body, for noscript HTML and search.
export const bodyText = (item) =>
  typeof item === 'string'
    ? [item]
    : item.list
      ? item.list
      : item.table.rows.map((r) => `${r[0]} (${r[1]}): ${r[2]} ${r[3]}.`)

// Breadcrumb and WebPage JSON-LD for a legal page (page and prerender).
export function legalSchema(doc) {
  const url = `${SITE.url}${doc.path}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: doc.name, item: url },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: doc.name,
        description: doc.description,
        dateModified: doc.updatedIso,
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${SITE.url}/#website` },
        publisher: { '@id': `${SITE.url}/#organization` },
      },
    ],
  }
}
