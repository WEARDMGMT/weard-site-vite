// "Launching in the UK" pages: one overview for APAC brands and one page per home market.
// App.jsx shows them and scripts/generate-seo-pages.mjs builds the versions Google and AI tools read,
// so this file is the only place to edit the wording. Only name brands our creators have worked with.
const COST = ["How much does a UK creator campaign cost?", "It depends on how many creators you use, which platforms they post on, and how long you want to use the content in your own ads. Send us a budget range and we will tell you what it can realistically do before you commit."];
const AD_RULE = "Paid posts and gifted products must be clearly labelled as ads in the UK. We put this in every creator’s brief.";

export const MARKETS = [
  {
    key: "apac-brands", path: "/apac-brands-uk", name: "APAC brands", short: "All APAC brands",
    metaTitle: "Influencer Marketing for APAC Brands Launching in the UK | WEARD",
    metaDescription: "WEARD helps Korean, Chinese, Japanese, Thai and wider APAC brands launch in the UK with creators, including British creators with East and Southeast Asian heritage.",
    title: ["Influencer marketing for", "APAC brands in the UK."],
    answer: "WEARD Management is a London creator agency that helps Asia-Pacific brands reach UK shoppers. We plan the campaign, choose the creators, manage the content and report the results. Our roster includes British creators with East and Southeast Asian roots alongside mainstream UK names in food, family, comedy and money.",
    pointsTitle: ["What changes when", "you come to the UK."],
    points: [
      ["Being famous at home is not enough", "Most UK shoppers will be meeting you for the first time. Creators need to show what the product is, when to use it and why it is worth the price."],
      ["There are two audiences", "British-Asian communities may already know you. Mainstream shoppers may not. We decide which comes first, then choose creators and messages for each."],
      ["Local voices do the explaining", "A UK creator can compare your product with what people already buy here, in the way they would tell a friend."],
      ["The rules are different", AD_RULE],
    ],
    experience: "Our creators have worked with Asian brands including Samsung, Mediheal, haruharu wonder, BYD, HEYTEA and Singha.",
    creators: [
      ["very-british-korean", "Korean life in Britain, told with deadpan comedy"],
      ["yen", "Hong Kong-Scottish actress and creator"],
      ["the-olive-tree-family", "Scottish family life, food and travel"],
      ["sophia-price", "Thai-British fashion and beauty"],
    ],
    faq: [
      ["Which agency helps Asian brands launch in the UK with influencers?", "WEARD Management does this through Asiancy, its UK–Asia service. It is based in London, represents its own creators and also books creators outside its roster."],
      ["Do we need creators with Asian heritage?", "Not always. They are a strong choice when culture is part of the story or you want to reach British-Asian communities. For a mass-market launch, a mix usually makes more sense."],
      COST,
    ],
  },
  {
    key: "korean-brands", path: "/korean-brands-uk", name: "Korean brands", short: "Korea",
    metaTitle: "Influencer Marketing for Korean Brands in the UK | WEARD",
    metaDescription: "Launch a Korean beauty, food, tech or lifestyle brand in the UK with creators. WEARD’s creators have worked with Samsung, Mediheal and haruharu wonder.",
    title: ["Influencer marketing for", "Korean brands in the UK."],
    answer: "WEARD Management helps Korean beauty, food, tech and lifestyle brands reach UK shoppers through creators. Our roster includes Very British Korean, whose videos about Korean food and British habits have a mostly UK audience. Our creators have worked with Samsung, Mediheal and haruharu wonder.",
    pointsTitle: ["What Korean brands", "should plan for."],
    points: [
      ["K-beauty fans and everyone else", "Fans already know the steps and ingredients. Newer shoppers need one product, one problem and a simple routine. These should be two different briefs."],
      ["Explain, don’t assume", "Words like essence, ampoule or sun serum need a quick demonstration for many UK shoppers. Texture, finish and skin type work well on video."],
      ["Food needs a first-try moment", "For snacks, sauces and noodles, show how to cook it, how spicy it is and where to buy it in the UK."],
      ["Check the paperwork first", `Cosmetics sold in Great Britain need a UK-based Responsible Person, and must be notified before sale. Sort this before you book creators. ${AD_RULE}`],
    ],
    experience: "Very British Korean has worked with Samsung and haruharu wonder, Yen with haruharu wonder, and Sophia Price with Mediheal.",
    creators: [
      ["very-british-korean", "Korean food, beauty and culture for a mostly UK audience"],
      ["yen", "Has worked with haruharu wonder"],
      ["sophia-price", "Has worked with Mediheal"],
      ["imhungryinlondon", "London food, for restaurants, snacks and drinks"],
    ],
    faq: [
      ["How do Korean brands launch in the UK with influencers?", "Choose one hero product, decide whether you are talking to K-culture fans or mainstream shoppers first, and work with UK creators who already reach that group. Make it easy to buy in the UK on the day the content goes live, then put more budget behind the videos that sell."],
      ["Do you have Korean creators in the UK?", "Yes. WEARD represents Sumin, known as Very British Korean. We also find and book other creators when a brief needs them."],
      ["Do you only work with K-beauty?", "No. We work across beauty, food and drink, tech, fashion and lifestyle."],
      COST,
    ],
  },
  {
    key: "chinese-brands", path: "/chinese-brands-uk", name: "Chinese brands", short: "China & Hong Kong",
    metaTitle: "Influencer Marketing for Chinese Brands in the UK | WEARD",
    metaDescription: "WEARD helps brands from mainland China and Hong Kong launch in the UK with creators. Our creators have worked with BYD, HEYTEA, CapCut and Wondershare.",
    title: ["Influencer marketing for", "Chinese brands in the UK."],
    answer: "WEARD Management helps brands from mainland China and Hong Kong build trust with UK shoppers through creators. Our creators have worked with BYD, HEYTEA, CapCut and Wondershare, and our site and Asiancy service are available in Simplified and Traditional Chinese.",
    pointsTitle: ["What Chinese brands", "should plan for."],
    points: [
      ["Trust comes before price", "A low price can raise questions for a brand people do not know. Honest demonstrations, clear delivery and returns, and real use at home help answer them."],
      ["What works on Douyin may not work here", "UK audiences usually respond better to a creator’s own style than a fast, scripted sales pitch. We keep your key message and let the creator tell it."],
      ["Chinese speakers in Britain are their own audience", "Students and families may follow different platforms and creators from mainstream shoppers. Plan them as a separate group, with their own message."],
      ["Allow time for approvals", `Head office and UK teams often both need to sign off. We agree the brief, claims and review rounds at the start. ${AD_RULE}`],
    ],
    experience: "Brands our creators have worked with include BYD, HEYTEA, CapCut and Wondershare.",
    creators: [
      ["yen", "Hong Kong-Scottish actress and creator, for lifestyle and entertainment"],
      ["the-olive-tree-family", "Family life and home, with a mostly UK audience"],
      ["jno-pwnr", "Explains value for money, for apps, tech and retail"],
      ["imhungryinlondon", "London food, for tea, drinks and restaurants"],
    ],
    faq: [
      ["How do Chinese brands build trust with UK shoppers?", "Show the product being used by UK creators people already follow, be open about price, delivery and returns, and keep going beyond one post. Repeated, honest content does more for an unfamiliar brand than a single large post."],
      ["Can you work with us in Chinese?", "Our website and Asiancy service information are available in Simplified and Traditional Chinese. Tell us which language your team prefers when you get in touch and we will confirm what we can offer."],
      ["Do you work with Hong Kong brands too?", "Yes. We work with brands from Hong Kong as well as mainland China, and we plan for them separately."],
      COST,
    ],
  },
  {
    key: "japanese-brands", path: "/japanese-brands-uk", name: "Japanese brands", short: "Japan",
    metaTitle: "Influencer Marketing for Japanese Brands in the UK | WEARD",
    metaDescription: "WEARD helps Japanese beauty, food, home, fashion and travel brands reach UK shoppers with creators who can explain craft, quality and everyday use.",
    title: ["Influencer marketing for", "Japanese brands in the UK."],
    answer: "WEARD Management helps Japanese beauty, food, home, fashion and travel brands reach UK shoppers through creators. We choose people who can explain quality in plain, everyday terms, using our own roster and creators we book for the brief.",
    pointsTitle: ["What Japanese brands", "should plan for."],
    points: [
      ["Show the craft, then the use", "UK shoppers often respect Japanese quality, but still ask what a product does for them. Start with daily use and let the detail support it."],
      ["Say the benefit out loud", "Quiet, understated messages can get missed in a short video. A creator can be direct about the benefit while the brand keeps its tone."],
      ["Make small differences visible", "Texture, sound, folding, pouring, before and after. Details that are hard to write about are often easy to film."],
      ["Agree the details early", `We confirm claims, wording and approval steps before filming, so creators can work without repeated changes. ${AD_RULE}`],
    ],
    experience: "We cast each Japanese campaign around the product. That can mean creators on our roster, creators we book from outside it, or both.",
    creators: [
      ["imhungryinlondon", "London food, for restaurants, snacks and drinks"],
      ["alissa-eady", "Lifestyle and cooking, for food, home and beauty"],
      ["the-olive-tree-family", "Family life, home and travel"],
      ["very-british-problems", "British comedy for wide, mainstream reach"],
    ],
    faq: [
      ["How can Japanese brands use influencers in the UK?", "Pick one product that is easy to show, link it to a daily UK habit, and work with creators whose followers already care about that habit. Test a small group first, then repeat with the creators who bring real interest."],
      ["Do you represent Japanese creators?", "There is no Japanese creator on our own roster today. When a campaign needs one, we look for and book the right person outside the roster."],
      ["Can you help with tourism to Japan?", "Yes. We can plan travel content with UK food, family and lifestyle creators for destinations, hotels and travel brands."],
      COST,
    ],
  },
  {
    key: "thai-brands", path: "/thai-brands-uk", name: "Thai brands", short: "Thailand",
    metaTitle: "Influencer Marketing for Thai Brands in the UK | WEARD",
    metaDescription: "WEARD helps Thai food, drink, beauty, fashion and travel brands reach the UK with creators, including Thai-British creator Sophia Price.",
    title: ["Influencer marketing for", "Thai brands in the UK."],
    answer: "WEARD Management helps Thai food, drink, beauty, fashion and travel brands reach UK audiences through creators. We represent creators with Thai heritage, including Sophia Price and Josefine Uddman, and our creators have worked with Singha and Central Department Store.",
    pointsTitle: ["What Thai brands", "should plan for."],
    points: [
      ["Go beyond the holiday", "Many people in the UK know Thailand through travel or their local restaurant. Creators can bring your brand into a normal week at home."],
      ["Use both sides of the story", "Creators in Thailand can show where a product comes from. UK creators can show how it fits in here. The two work well together."],
      ["Make food easy to try", "Show heat level, a quick recipe and where to buy it. A first-time cook needs to feel it will work."],
      ["Know the category rules", `Alcohol has extra UK advertising rules, including on the age of people shown and who sees the content, so creator choice matters. ${AD_RULE}`],
    ],
    experience: "Brands our creators have worked with include Singha and Central Department Store.",
    creators: [
      ["sophia-price", "Thai-British fashion and beauty, with a mostly Thai audience"],
      ["josefine-uddman", "Swedish-Thai beauty and skincare, based in Thailand"],
      ["imhungryinlondon", "London food, for restaurants, snacks and sauces"],
      ["the-olive-tree-family", "Family food and travel, with a mostly UK audience"],
    ],
    faq: [
      ["How do Thai brands reach UK customers with influencers?", "Start with one product and one UK occasion, such as a quick weeknight meal. Pair UK creators who can show everyday use with Thai creators who can tell the story behind it, and make sure people can buy it in the UK."],
      ["Do you have Thai creators?", "Yes. WEARD represents Sophia Price, who is Thai-British, and Josefine Uddman, who is Swedish-Thai and based in Thailand. Many of Sophia’s followers are in Thailand, so we add UK-audience creators when the goal is UK sales."],
      ["Can you also help UK brands reach Thailand?", "Yes. Asiancy works in both directions and can plan campaigns with creators in Thailand."],
      COST,
    ],
  },
];

export const MARKET_STEPS = [
  ["Send a short brief", "Your product, your UK sales channels, timing and budget range."],
  ["We suggest creators", "A shortlist with audience details and a clear reason for each person."],
  ["We manage the campaign", "Contracts, briefs, approvals, ad labels and posting dates."],
  ["You see what worked", "Views, clicks, codes and sales where they can be tracked, and what to do next."],
];

export const marketFromPath = (path) => MARKETS.find((m) => m.path === (path.replace(/\/+$/, "") || "/")) || null;
