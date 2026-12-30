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
      ["Which agency helps Asian brands launch in the UK with influencers?", "WEARD Management does this through Asiancy, its UK–Asia service. It is based in London and books the best creators for each brief, from its own roster and beyond."],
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
    answer: "WEARD Management helps Thai food, drink, beauty, fashion and travel brands reach people in the UK and Thailand through creators. We represent Sophia Price and Josefine Uddman, creators with Thai heritage who are based in Thailand, alongside UK creators such as Alissa Eady. Our creators have worked with Singha and Central Department Store.",
    pointsTitle: ["What Thai brands", "should plan for."],
    points: [
      ["Go beyond the holiday", "Many people in the UK know Thailand through travel or their local restaurant. Creators can bring your brand into a normal week at home."],
      ["Use both sides of the story", "Creators in Thailand can show where a product comes from. UK creators can show how it fits in here. The two work well together."],
      ["Make food easy to try", "Show heat level, a quick recipe and where to buy it. A first-time cook needs to feel it will work."],
      ["Know the category rules", `Alcohol has extra UK advertising rules, including on the age of people shown and who sees the content, so creator choice matters. ${AD_RULE}`],
    ],
    experience: "Brands our creators have worked with include Singha and Central Department Store.",
    creators: [
      ["alissa-eady", "UK-based cooking and lifestyle, with followers in the UK and Thailand"],
      ["sophia-price", "Thai-British fashion and beauty, based in Thailand"],
      ["josefine-uddman", "Swedish-Thai beauty and skincare, based in Thailand"],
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

// A service page, not a home market. It uses the same layout, with its own labels.
export const UGC = {
  key: "asian-ugc-creators", path: "/asian-ugc-creators", name: "Asian UGC creators", short: "UGC creators", serviceType: "UGC content creation",
  metaTitle: "Asian UGC Creators in the UK and Abroad | WEARD",
  metaDescription: "Book Asian UGC creators in the UK and abroad. WEARD finds the creator, manages the brief and gets you videos for your ads, website and social pages.",
  title: ["Asian UGC creators", "in the UK and abroad."],
  answer: "WEARD Management is a London agency that finds and manages Asian creators who make UGC for brands. UGC means user-generated content: a creator films the video, and your brand uses it in its own ads, website or social pages. Our UK creators include JNO, Jenna and Alissa. Need something filmed abroad? We look for the right creator there too.",
  label: "UGC by WEARD", cta: "Tell us what you need", pointsLabel: "What we can make",
  pointsTitle: ["Videos that feel", "like a friend made them."],
  points: [
    ["Videos for your ads", "Short, upright videos made for paid social. Ask for a few different openings, then see which one stops people scrolling."],
    ["Content for your own pages", "Demos, recipes, first tries and quick how-tos for your TikTok, Instagram or website. The creator doesn’t need to post a thing."],
    ["Filmed in the UK", "Real kitchens, high streets and rainy commutes, so shoppers here can picture your product in their own week."],
    ["Filmed abroad", "Tell us the city and we’ll look for a creator who lives there and knows it well. No green screen required."],
  ],
  creatorsLabel: "UK creators", creatorsTitle: "Meet the people behind the camera.",
  experience: "Each has their own style, so start with the one whose everyday life suits your product.",
  creators: [
    ["jno-pwnr", "Money and value, for apps, shops and food deals"],
    ["imhungryinlondon", "Jenna films London food, days out and travel"],
    ["alissa-eady", "Cooking, beauty and fashion, with a modelling background"],
  ],
  workLabel: "See how they film", workTitle: "A few of their videos.",
  workNote: "These campaigns ran on the creators’ own pages. They’ll give you a feel for each person’s style.",
  work: ["work-aliexpress", "work-heytea", "work-yepoda"],
  workBy: { "work-yepoda": "alissa-eady" }, // shows Alissa’s own clip, as Sumin’s is the main one
  stepsTitle: "From brief to finished video.",
  steps: [
    ["Tell us what you need", "Your product, how many videos, where you’ll use them and your budget."],
    ["We suggest creators", "Who fits, what they could film and what it would cost."],
    ["We manage the making", "The brief, ideas, changes and approvals."],
    ["You get the videos", "Ready to use, with where and how long you can use them agreed in writing."],
  ],
  faq: [
    ["What is a UGC creator?", "Someone who films content for a brand to use itself. With an influencer campaign, you’re also paying to reach the creator’s followers. With UGC, you’re paying for the video and the right to use it."],
    ["Where can I find Asian UGC creators in the UK?", "WEARD Management represents Asian creators in the UK, including JNO, Jenna (I’m Hungry In London) and Alissa Eady. We also look beyond our own roster when a brief needs someone else."],
    ["Can you find Asian UGC creators outside the UK?", "Yes. Tell us the country or city, the language and what you’d like filmed, and we’ll look for creators based there."],
    ["How much does UGC cost?", "It depends on the creator, how many videos you need, and where and how long you’ll use them. Running a video as an ad usually costs more than sharing it on your own page. Send us a budget range and we’ll tell you what’s realistic."],
    ["Can the creator post the video too?", "Yes, if it suits them and their followers. We’d agree that separately, and a paid post must be clearly labelled as an ad in the UK."],
  ],
  closing: ["Got a product?", "Let’s film it."],
};

// Pages for what brands type into Google. Same layout as the pages above.
const AGENCY = {
  key: "influencer-agency-london", path: "/influencer-agency-london", name: "Influencer talent agency, London", short: "London agency", area: "United Kingdom",
  metaTitle: "Influencer Talent Agency in London | WEARD Management",
  metaDescription: "WEARD is a London influencer talent agency. We manage creators in food, family, comedy, money and beauty, and run campaigns for brands from brief to results.",
  title: ["An influencer talent agency", "in London."],
  answer: "WEARD Management is a London talent agency for creators and the brands that want to work with them. We manage a small roster across food, family, comedy, money and beauty, so you deal with people who know each creator well. Our creators have worked with Monzo, Disney and IKEA.",
  label: "WEARD Management", cta: "Tell us about your campaign", pointsLabel: "What we do",
  pointsTitle: ["One team, from first", "idea to final post."],
  points: [
    ["Find the right creator", "We look at who follows them, what they talk about and whether they’d use your product anyway. If someone outside our roster fits better, we’ll say so and book them."],
    ["Shape the idea", "You bring the message. The creator brings the way to say it that their followers will actually watch."],
    ["Look after the details", `Contracts, dates, approvals and usage rights. ${AD_RULE}`],
    ["Connect the UK and Asia", "Asiancy, our UK–Asia service, helps Asian brands launch here and UK brands reach audiences there."],
  ],
  creatorsLabel: "Some of our roster", creatorsTitle: "Meet a few of them.",
  experience: "Four very different creators, and four very different comment sections.",
  creators: [
    ["the-olive-tree-family", "Family life and travel, from Scotland"],
    ["imhungryinlondon", "Jenna covers London food and days out"],
    ["very-british-problems", "Rob finds the comedy in being British"],
    ["joshua-chima", "Money, careers and working life"],
  ],
  workTitle: "Campaigns we’re proud of.", work: ["work-monzo", "work-disney", "work-ikea"],
  steps: [
    ["Send a short brief", "Your product, who you want to reach, timing and budget range."],
    ["We suggest creators", "A shortlist with audience details and a clear reason for each person."],
    ["We manage the campaign", "Contracts, briefs, approvals, ad labels and posting dates."],
    ["You see what worked", "Views, clicks, codes and sales where they can be tracked, and what to do next."],
  ],
  faq: [
    ["What does an influencer talent agency do?", "It looks after creators’ careers and handles their work with brands. That covers finding campaigns, agreeing fees and contracts, planning content and making sure everyone does what they said they would."],
    ["Do you only work with London creators?", "No. We’re based in London, but our creators live across the UK, including Scotland and Wales, and in Thailand."],
    ["How do I book a WEARD creator?", "Send us a brief with your product, timing and budget range. We’ll reply with who fits and what they could do."],
    COST,
    ["Can creators apply to join WEARD?", "Yes. Send us your social links and a few lines about what you make through our contact page. We keep the roster small, so we take our time."],
  ],
  closing: ["Got a campaign", "in mind?"],
};

const FOOD = {
  key: "food-influencers-london", path: "/food-influencers-london", name: "Food influencers in London", short: "Food creators", area: "United Kingdom",
  metaTitle: "Food Influencers and Creators in London | WEARD",
  metaDescription: "Work with London food creators through WEARD, for restaurant openings, food and drink launches, and recipes. Meet Jenna of I’m Hungry In London and more.",
  title: ["Food creators in London,", "and beyond."],
  answer: "WEARD Management represents food creators in London and across the UK, and books them for restaurants, food brands and drinks. Jenna, known as I’m Hungry In London, is our go-to for the capital. We also have home cooks and family foodies, including creators in Cardiff.",
  label: "Food and drink by WEARD", cta: "Tell us what’s on the menu", pointsLabel: "What they can do",
  pointsTitle: ["Good food deserves", "an audience."],
  points: [
    ["Fill a restaurant", "Openings, new menus and quiet Tuesdays. A local creator shows what to order, what it’s like inside and how to get there."],
    ["Launch a product", "A first taste, an honest reaction and where to buy it, in time for the day it reaches the shelves."],
    ["Cook with it", "Quick recipes filmed in a real kitchen, so people can picture your sauce doing more than sitting in the cupboard."],
    ["Get the labels right", `Alcohol has extra UK advertising rules, and so do health claims about food. ${AD_RULE}`],
  ],
  creatorsLabel: "Food creators", creatorsTitle: "Come hungry.",
  experience: "Eating out or cooking in, there’s someone here for both.",
  creators: [
    ["imhungryinlondon", "Jenna’s guide to where to eat in London"],
    ["alissa-eady", "Home cooking and lifestyle"],
    ["skeatcardiff", "Food spots and family days out in South Wales"],
    ["sarah-trigg", "Cardiff mum and foodie"],
  ],
  workTitle: "Fresh from the kitchen.", work: ["work-kitchen-joy", "work-singha", "work-heytea"],
  steps: [
    ["Send a short brief", "What you’re serving, where people can get it, timing and budget range."],
    ["We suggest creators", "Who fits, where their followers are and what they could film."],
    ["We manage the campaign", "Visits, products, contracts, approvals and ad labels."],
    ["You see what worked", "Views, saves, codes and bookings where they can be tracked."],
  ],
  faq: [
    ["Who are good food influencers in London?", "It depends on what you’re serving. For London restaurants, drinks and food launches, WEARD represents Jenna of I’m Hungry In London. Around 81% of her audience is in the UK, with London the top city."],
    ["Can a food creator visit our restaurant?", "Yes. Tell us the location, the dates that suit you and what you’d like people to order, and we’ll suggest who to invite."],
    ["Do you work with food creators outside London?", "Yes. Our creators in Cardiff cover South Wales, and we can look for others when you need another city."],
    ["Can they help an Asian food brand launch in the UK?", "Yes. Our creators have worked with HEYTEA and Singha, and our Asiancy service helps Asian brands plan their UK launch."],
    COST,
  ],
  closing: ["Something good", "on the menu?"],
};

const HONG_KONG = {
  key: "influencer-marketing-hong-kong", path: "/influencer-marketing-hong-kong", name: "Influencer marketing in Hong Kong", short: "Hong Kong", area: ["Hong Kong", "United Kingdom"],
  metaTitle: "Influencer Marketing Between Hong Kong and the UK | WEARD",
  metaDescription: "WEARD helps UK brands reach Hong Kong and Hong Kong brands launch in the UK, with creators and KOLs who understand the people you want to talk to.",
  title: ["Influencer marketing in", "Hong Kong and the UK."],
  answer: "WEARD Management is a London creator agency working between the UK and Hong Kong. Through Asiancy, our UK–Asia service, we help UK brands reach people in Hong Kong, and Hong Kong brands launch in the UK. We plan the campaign, find the creators, or KOLs, and manage it from start to finish.",
  cta: "Tell us your plans", pointsLabel: "Before you start",
  pointsTitle: ["Two cities,", "two different plans."],
  points: [
    ["Write for Hong Kong", "Most people speak Cantonese and read Traditional Chinese. Copy written for mainland China will feel out of place, so we plan it separately."],
    ["Choose the right apps", "The mix of apps is different from both the UK and mainland China. We check where your customers spend their time before we suggest anyone."],
    ["Ask for KOLs", "That’s the everyday word for influencers in Hong Kong. It stands for key opinion leader, and it’s what a local team will expect to see in your brief."],
    ["Coming to the UK", `Hong Kongers in Britain may already know your brand, while most other shoppers won’t. We plan a message for each. ${AD_RULE}`],
  ],
  experience: "These creators suit brands coming to the UK. For work in Hong Kong itself, we look for and book creators who live there.",
  creators: [
    ["yen", "Hong Kong-Scottish actress and creator"],
    ["imhungryinlondon", "London food, drinks and travel"],
    ["the-olive-tree-family", "Scottish family life and trips abroad"],
    ["jno-pwnr", "Value for money, for apps, shops and travel"],
  ],
  workTitle: "Between here and there.", workNote: "UK creators on the road in Asia, and what they brought back.",
  work: ["work-klook", "work-monzo", "work-nomad"],
  steps: [
    ["Send a short brief", "Your product, which direction you’re heading, timing and budget range."],
    ["We suggest creators", "People based in the right place, with audience details and a reason for each."],
    ["We manage the campaign", "Contracts, briefs, approvals and posting dates, across both time zones."],
    ["You see what worked", "Views, clicks, codes and sales where they can be tracked, and what to do next."],
  ],
  faq: [
    ["Can a UK agency run influencer campaigns in Hong Kong?", "Yes. WEARD plans and manages the campaign from London and books creators based in Hong Kong for the brief."],
    ["Do you represent creators in Hong Kong?", "Nobody on our own roster lives there today. Yen, who is Hong Kong-Scottish, is based in the UK. When a campaign needs someone in Hong Kong, we look for and book the right person."],
    ["Can you help a Hong Kong brand launch in the UK?", "Yes. We choose UK creators, plan the message and manage the campaign. Decide first whether you want to reach Hong Kongers in Britain, everyone else, or both."],
    ["Is a Hong Kong campaign the same as a China campaign?", "No. The language, apps and shopping habits differ, so we plan and budget for them separately."],
    ["How much does a Hong Kong campaign cost?", "It depends on the creators, the platforms and how long you want to use the content. Send us a budget range and we’ll tell you what’s realistic before you commit."],
  ],
  closing: ["Heading east,", "or coming west?"],
};

// In the order the footer lists them.
export const SERVICES = [AGENCY, FOOD, UGC, HONG_KONG];

// Every page that uses the market layout.
export const LANDING = [...MARKETS, ...SERVICES];

export const marketFromPath = (path) => LANDING.find((m) => m.path === (path.replace(/\/+$/, "") || "/")) || null;
