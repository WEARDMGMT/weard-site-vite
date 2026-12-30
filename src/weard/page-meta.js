// Page titles and descriptions for the English pages. The app and scripts/generate-seo-pages.mjs both read
// this list, so the title Google sees first never changes once the page loads.
export const PAGE_META = {
  home: { title: "WEARD | Influencer Talent Management Agency, UK & Asia", description: "WEARD Management represents diverse creators and delivers influencer marketing campaigns for brands across the UK and Asia." },
  about: { title: "About WEARD | Influencer Talent Management, UK & Asia", description: "Meet WEARD: a highly curated, culturally fluent talent company with exceptional knowledge of the UK–Asia corridor." },
  roster: { title: "WEARD Creator Roster | Influencer Management", description: "Meet WEARD’s boutique roster of distinctive creators with original perspectives, engaged communities, and stories worth following." },
  contact: { title: "Contact WEARD | Talent & Influencer Marketing Enquiries", description: "Contact WEARD about creator representation, brand partnerships, and culture-first influencer marketing across the UK and Asia." },
  privacy: { title: "Privacy Policy | WEARD Management", description: "Read how WEARD Management collects, uses, and protects personal information." },
  terms: { title: "Website Terms | WEARD Management", description: "Read the terms governing use of the WEARD Management website." },
  work: { title: "Influencer Marketing Case Studies | WEARD Management", description: "Explore influencer marketing campaigns and creator partnerships with Monzo, Disney, IKEA and more across the UK and Asia-Pacific." },
  articles: { title: "Articles on UK Trends and Creators | WEARD Management", description: "Short reads from WEARD on K-beauty, Asian food, money, cars and culture in the UK, and what creators have to do with it." },
  "not-found": { title: "Page Not Found | WEARD Management", description: "The requested page could not be found. Return to the WEARD Management homepage." },
};

// Says who books them, so brands spot it among fan pages. Yen is searched for as "Loch Yen", and Immi has a
// separate acting agent, so that title says influencer management.
const TITLE_START = { "Yen": "Yen (Loch Yen): Management", "Immi Faith": "Immi Faith: Influencer Management" };
export const creatorTitle = (name) => `${TITLE_START[name] || `${name}: Management`} & Brand Bookings | WEARD`;
