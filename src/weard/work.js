// Case studies ("Selected work"). App.jsx shows the first six on the home page, all of them on
// /work, each on /work/<name>, on its creators' profiles and on any market page in `markets`.
// Smaller campaigns share one full story (STORIES, below): each keeps its card, and its link opens
// the story at that brand.
// Never show private insights (reach, impressions, saves, watch time, Story views, clicks, audience), sales or ad
// results, fees, usage terms, briefs, brand feedback or unreleased work. Public view and like counts only.
// `unlisted: true` keeps the page live for search and on the creator's profile, without a card anywhere.
const AS_OF = "Views as of 30 December 2026.";
const OTF = "the-olive-tree-family";
const SUMIN = "very-british-korean";
const ROB = "very-british-problems";
const JENNA = "imhungryinlondon";
const JNO = "jno-pwnr";
const SOPHIA = "sophia-price";
// A short loop for the card, with one of the saved posts as the main video.
const media = (n) => ({ image: `/media/work/${n}.jpg`, video: `/media/work/${n}.mp4`, loop: `/media/work/${n}-loop.mp4` });
// One post, however many platforms it went out on: [what it is, creator, date, saved clip, links].
// The card adds the platform views together. No clip = the hero video is already this post.
const ig = (views, code) => ({ platform: "Instagram", views, url: `https://www.instagram.com/reel/${code}/` });
const tt = (views, user, id) => ({ platform: "TikTok", views, url: `https://www.tiktok.com/@${user}/video/${id}` });
const count = (v) => parseFloat(v) * (/M$/.test(v) ? 1e6 : /K$/.test(v) ? 1e3 : 1);
const short = (n) => (n >= 1e6 ? `${+(n / 1e6).toFixed(1)}M` : n >= 1e5 ? `${Math.round(n / 1e3)}K` : n >= 1e3 ? `${+(n / 1e3).toFixed(1)}K` : `${n}`);
const post = (label, by, date, clip, ...links) => ({
  label, by, date, links,
  views: links.length > 1 ? short(links.reduce((t, l) => t + count(l.views), 0)) : links[0].views,
  ...(clip && { video: `/media/work/posts/${clip}.mp4`, image: `/media/work/posts/${clip}.jpg` }),
});

export const WORK_CATEGORIES = ["Food & drink", "Fashion", "Beauty", "Travel", "eSIMs", "Cars", "Film & TV", "Home & family", "Money & apps", "Gifts"];

export const ALL_WORK = [
  {
    key: "work-monzo", path: "/work/monzo", category: "Money & apps", brand: "Monzo",
    logo: "/media/logos/monzo.svg", ...media("monzo"),
    creators: [OTF], markets: [],
    title: "The Olives’ journey with Monzo",
    fact: ["14.2M", "views across seven videos"],
    metaTitle: "Monzo Family Influencer Campaign & Ambassadorship | WEARD",
    metaDescription: "Follow The Olive Tree Family’s journey as Monzo ambassadors, from pocket money and savings to a family trip, with WEARD Management.",
    intro: "The Olive Tree Family are Monzo ambassadors. Their videos show how Monzo fits into everyday family life, from pocket money to a big family trip.",
    headline: "A real family, saving for a real trip",
    did: [
      "The first video, on money skills for kids, reached 8.1M views. The second, on little savings habits, added 4.6M.",
      "Pocket money, savings goals and a day at the Big Feastival followed, then the trip they’d saved for: two weeks in Shenzhen and Hong Kong.",
    ],
    results: [["14.2M", "views across Instagram and TikTok"], ["7", "videos"], ["1.5x", "their usual Reel views on the ambassador announcement"]],
    posts: [
      { stage: "What each video touches on", items: [
        { ...post("Money skills for kids", OTF, "17 Feb 2026", "DU3WqO3DV6d", ig("6.4M", "DU3WqO3DV6d"), tt("1.7M", "theolivetreefamily", "7607866210595753238")),
          about: "Giving kids their own card and app, with parents able to see spending and set limits." },
        { ...post("Little savings habits", OTF, "19 Feb 2026", "DU7-WVtjciN", ig("1.4M", "DU7-WVtjciN"), tt("3.2M", "theolivetreefamily", "7608531408339897622")),
          about: "Getting kids interested in saving, and watching small amounts add up." },
        { ...post("Automatic pocket money", OTF, "24 Aug 2026", "Dca0PostrSI", ig("876K", "Dca0PostrSI")),
          about: "Setting pocket money to send itself, so nobody has to remember pocket money day." },
        { ...post("Saving towards a goal", OTF, "1 Sep 2026", "DcvZ-dDNtY0", ig("294K", "DcvZ-dDNtY0"), tt("353K", "theolivetreefamily", "7680507996295810307")),
          about: "Their eldest putting part of his pocket money towards his first smartwatch." },
        { ...post("A day at the Big Feastival", OTF, "17 Sep 2026", "DdY8M5WNr8K", ig("5.9K", "DdY8M5WNr8K")),
          about: "A family festival day, and a little more independence with a card of his own." },
        { ...post("The big announcement", OTF, "26 Oct 2026", "De9fzVdtMtT", ig("34.4K", "De9fzVdtMtT"), tt("5K", "theolivetreefamily", "7701408854319385878")),
          about: "Sharing the news that they’re Monzo ambassadors, and Ken’s launch lunch in London." },
        { ...post("The trip they saved for", OTF, "19 Dec 2026", "DhH9pc2toLR", ig("9.6K", "DhH9pc2toLR")),
          about: "Two weeks in Shenzhen and Hong Kong, from the holiday Pot to spending abroad." },
      ] },
    ],
  },
  {
    key: "work-klook", path: "/work/klook", category: "Travel", brand: "Klook",
    logo: "/media/logos/klook.svg", image: "/media/work/klook.jpg", video: "/media/work/posts/DgiMzy5xK3E.mp4", loop: "/media/work/klook-loop.mp4",
    creators: [JENNA, JNO], markets: ["apac-brands"],
    title: "Exploring Europe and Asia with Klook",
    fact: ["141K", "views across four adventures"],
    metaTitle: "Klook Travel Creator Campaigns in Asia & Europe | WEARD",
    metaDescription: "How UK creators Jenna Chan and JNO PWNR showed what you can book with Klook, from China and Japan to Disneyland Paris, with WEARD Management.",
    intro: "Jenna took Klook across China and Japan.\nJNO used it for a surprise trip to Disneyland Paris.",
    headline: "From sumo in Kyoto to a parade in Paris",
    did: [
      "Jenna’s trip to see sumo wrestling in Kyoto reached 113K views. She also watched Hangzhou’s show on the water and crossed China in business class, by high-speed train.",
      "JNO surprised his girlfriend with a day at Disneyland Paris, and filmed it from the first ride to the evening parade.",
    ],
    results: [["141K", "views across four videos"], ["3", "countries"], ["2", "creators"]],
    posts: [{ stage: "Watch the videos", items: [
      post("Sumo wrestling in Kyoto", JENNA, "5 Nov 2026", "DfX1JRTyalM", tt("108.5K", "imhungryinlondon", "7704779348183633174"), ig("4.3K", "DfX1JRTyalM")),
      post("Surprise trip to Disneyland Paris", JNO, "4 Dec 2026", "DgiMzy5xK3E", ig("9.9K", "DgiMzy5xK3E"), tt("1.5K", "jno_pwnr", "7715498216195689761")),
      post("Hangzhou’s show on the water", JENNA, "2 Nov 2026", "DfO-B26otH7", tt("6.2K", "imhungryinlondon", "7703591044637560096"), ig("4.3K", "DfO-B26otH7")),
      post("Business class by train in China", JENNA, "2 Nov 2026", "DfQAleVyYPE", ig("5.1K", "DfQAleVyYPE"), tt("1.5K", "imhungryinlondon", "7703859333095836960")),
    ] }],
  },
  {
    key: "work-disney", path: "/work/disney", category: "Film & TV", brand: "Disney",
    logo: "/media/logos/disney-wordmark.svg", image: "/media/work/disney.jpg", video: "/media/work/posts/7582266381387746582.mp4", loop: "/media/work/disney-loop.mp4",
    creators: [OTF], markets: [],
    title: "Bringing Disney storytelling into family life",
    fact: ["13.8M", "views across five videos"],
    metaTitle: "Disney UK Family Influencer Campaigns | WEARD",
    metaDescription: "How The Olive Tree Family brought The Fantastic Four, a Disney+ Christmas and Hoppers to families across three Disney campaigns, with WEARD Management.",
    intro: "A superhero film, a Disney+ Christmas and a cinema release. Each time, The Olive Tree Family made it part of family life.",
    headline: "It started with a question",
    did: [
      "What makes a hero? Do animals have best friends? Which animal would you be? The family opened up The Fantastic Four: First Steps and Disney and Pixar’s Hoppers with the things children really ask. The two Hoppers videos reached 6.5M views.",
      "At Christmas, Night at the Museum on Disney+ turned into a trip to a real one. Then the tree went up, the pyjamas went on and it was time for another film.",
    ],
    results: [["13.8M", "views across five videos"], ["3", "campaigns"], ["100K+", "likes"]],
    posts: [{ stage: "Five videos, three stories", items: [
      { ...post("From film night to the museum", OTF, "9 Dec 2025", "7581901907044683030", tt("4.6M", "theolivetreefamily", "7581901907044683030")), tag: "Disney+ Christmas" },
      { ...post("Tree, pyjamas and a Christmas film", OTF, "10 Dec 2025", "7582266381387746582", tt("2.4M", "theolivetreefamily", "7582266381387746582")), tag: "Disney+ Christmas" },
      { ...post("Do animals have best friends?", OTF, "24 Feb 2026", "7610481908308380950", tt("3.5M", "theolivetreefamily", "7610481908308380950")), tag: "Disney and Pixar’s Hoppers" },
      { ...post("Which animal would you be?", OTF, "25 Feb 2026", "7610833707548691734", tt("3M", "theolivetreefamily", "7610833707548691734")), tag: "Disney and Pixar’s Hoppers" },
      { ...post("What makes a hero?", OTF, "5 Nov 2025", "DQq6z5BDQYe", tt("279.5K", "theolivetreefamily", "7569179906974747926"), ig("11.9K", "DQq6z5BDQYe")), tag: "The Fantastic Four: First Steps" },
    ] }],
  },
  {
    key: "work-kitchen-joy", path: "/work/kitchen-joy", category: "Food & drink", brand: "Kitchen Joy",
    logo: "/media/logos/kitchen-joy.png", image: "/media/work/kitchen-joy.jpg", video: "/media/work/posts/De2ArjsItnX.mp4", loop: "/media/work/kitchen-joy-loop.mp4",
    creators: [JENNA, ROB], markets: [],
    title: "Bringing Asian street food home",
    fact: ["921K", "views across two creators"],
    metaTitle: "Kitchen Joy UK Food Influencer Campaign | WEARD",
    metaDescription: "How Jenna Chan and Very British Problems introduced Kitchen Joy’s Asian ready meals and noodles to UK shoppers, with WEARD Management.",
    intro: "Rob showed how a Brit really cooks Asian food.\nJenna came home from Asia and went straight to the noodles.",
    headline: "One kitchen disaster. One noodle obsession",
    did: [
      "Rob loses the wok, chops the chillies and rubs his eyes. Then he remembers Kitchen Joy is in the freezer.",
      "Jenna headed to the brand’s London noodle pop-up, tried the new range and told her followers where to buy it. Her TikTok reached 640K views.",
    ],
    results: [["921K", "views across Instagram and TikTok"], ["640K", "views on Jenna’s TikTok alone"], ["2", "creators"]],
    posts: [{ stage: "Watch the videos", items: [
      post("The noodle eating does not stop", JENNA, "23 Oct 2026", "De2ArjsItnX", tt("640.3K", "imhungryinlondon", "7699907678675471649"), ig("140K", "De2ArjsItnX")),
      post("How I cook Asian food as a Brit", ROB, "31 Jul 2026", "DbdFkOmtviC", ig("141K", "DbdFkOmtviC")),
    ] }],
  },
  {
    key: "work-haruharu-wonder", path: "/work/haruharu-wonder", category: "Beauty", brand: "Haruharu Wonder",
    logo: "/media/logos/haruharu-wonder.svg", ...media("haruharu"),
    creators: [SUMIN], markets: ["korean-brands"],
    title: "Introducing Korean skincare to a British audience",
    fact: ["894K", "views across three Reels"],
    metaTitle: "Haruharu Wonder UK K-Beauty Campaign | WEARD",
    metaDescription: "How Sumin of Very British Korean introduced Haruharu Wonder’s Korean skincare to her UK followers, with WEARD Management.",
    intro: "Sumin introduced Haruharu Wonder the way a friend shares a beauty secret, then came back for a new product launch.",
    headline: "It began with patchy winter skin",
    did: [
      "Sumin opened with a problem people know, then showed them the brand’s black rice serum mist. Next came a Valentine’s gift her husband Rob got right.",
      "She returned for the Rose PDRN serum, with Rob on hand for the jokes. That Reel did best of all, with 430K views.",
    ],
    results: [["894K", "views across three Reels"], ["3", "products introduced"], ["106", "comments"]],
    posts: [{ stage: "Watch the videos", items: [
      post("Her Korean beauty secret", SUMIN, "30 Jan 2026", "DUIOE-0jDen", ig("291K", "DUIOE-0jDen")),
      post("A Valentine’s gift he got right", SUMIN, "13 Feb 2026", "DUsRDFBDke8", ig("173K", "DUsRDFBDke8")),
      post("Rose PDRN serum", SUMIN, "16 Jun 2026", "DZpSxBuOUqq", ig("430K", "DZpSxBuOUqq")),
    ] }],
  },
  {
    key: "work-highland-titles", path: "/work/highland-titles", category: "Gifts", brand: "Highland Titles",
    logo: "/media/logos/highland-titles.svg", logoDark: true, ...media("highland-titles"),
    creators: [OTF, ROB], markets: [],
    title: "A little piece of the Scottish Highlands",
    fact: ["892K", "views across two creators"],
    metaTitle: "Highland Titles UK Gifting Campaign | WEARD",
    metaDescription: "How The Olive Tree Family and Very British Problems made a souvenir plot of Scottish land feel like a real gift for Highland Titles, with WEARD Management.",
    intro: "A family went to find their plot of Scottish land.\nRob from Very British Problems simply demanded that everyone bow.",
    headline: "“I am now a lord! Bow to me!”",
    did: [
      "Rob made his announcement in a party hat, just in time for Christmas shopping.",
      "The Olive Tree Family began with a title for Mum on Mother’s Day, which reached 591K views. Then they went to the Highlands to find their plot in person.",
    ],
    results: [["892K", "views across three videos"], ["2", "creators, each with their own idea"], ["2", "gifting moments: Mother’s Day and Christmas"]],
    posts: [{ stage: "Watch the videos", items: [
      post("Lady of the Glen for Mother’s Day", OTF, "10 Mar 2026", "DVtAZTziOOH", tt("567K", "theolivetreefamily", "7615597917033745686"), ig("24K", "DVtAZTziOOH")),
      post("Visiting the family’s plot", OTF, "18 Nov 2026", "Df4q9n2ujhM", tt("191K", "theolivetreefamily", "7709422021846895894"), ig("17.3K", "Df4q9n2ujhM")),
      post("“I am now a lord! Bow to me!”", ROB, "25 Nov 2026", "7712077600172051734", tt("93.2K", "verybritishproblems", "7712077600172051734")),
    ] }],
  },
  {
    key: "work-ikea", path: "/work/ikea", category: "Home & family", brand: "IKEA",
    logo: "/media/logos/ikea.png", ...media("ikea"),
    creators: [OTF], markets: [],
    title: "Inside IKEA’s Himalayan-inspired collection",
    fact: ["13x", "the family’s usual Reel views"],
    metaTitle: "IKEA ALPTALL Creator Campaign | WEARD",
    metaDescription: "How The Olive Tree Family helped IKEA introduce its ALPTALL children’s collection, from a set in Älmhult to their own home, with WEARD Management.",
    intro: "IKEA flew Ken to its home town in Sweden to step inside a miniature Himalayas, then the children brought the collection to life at home.",
    headline: "A trip to the Himalayas, via Sweden",
    did: [
      "Ken packs a bag, boards a plane and walks out into the mountains. They turn out to be an IKEA set in Älmhult, and his way into ALPTALL, the children’s collection inspired by the Himalayas.",
      "Back home, the soft toys moved into the children’s bedroom. The family also shared IKEA’s headquarters, hotel and museum.",
    ],
    results: [["309K", "views on the campaign Reel"], ["13x", "the family’s usual Reel views"], ["185", "shares of the Reel"]],
    posts: [{ stage: "Watch the videos", items: [
      { ...post("A ticket to the Himalayas", OTF, "1 Oct 2026", "Dd8-RJFtFzf", ig("309K", "Dd8-RJFtFzf"), tt("17K", "theolivetreefamily", "7692098871438363907")), tag: "The campaign" },
      { ...post("Inside IKEA’s headquarters", OTF, "7 May 2026", "DYDW6zLNFQm", ig("15.3K", "DYDW6zLNFQm")), tag: "From an IKEA trip" },
      { ...post("A night at the IKEA Hotel", OTF, "9 May 2026", "DYG-VlhtgvK", ig("32.2K", "DYG-VlhtgvK"), tt("37.2K", "theolivetreefamily", "7637788147522276630")), tag: "From an IKEA trip" },
      { ...post("The IKEA Museum", OTF, "3 Oct 2026", "7692363536344960259", tt("14.2K", "theolivetreefamily", "7692363536344960259")), tag: "From an IKEA trip" },
    ] }],
  },
  {
    // Results only: Sophia was 17 in all of these videos, so no clips, stills or links to them.
    // The picture is from November 2026.
    key: "work-fashion", path: "/work/fashion", category: "Fashion", brand: "Fashion",
    image: "/media/creators/sophia/sophia-poster-v2.jpg", video: "/media/creators/sophia/sophia-hover-v2.mp4", loop: "/media/creators/sophia/sophia-hover-v2.mp4",
    creators: [SOPHIA], markets: [],
    title: "Six fashion brands, one creator",
    fact: ["21.9M", "views across 13 videos"],
    metaTitle: "Fashion Influencer Campaigns | WEARD",
    metaDescription: "How Sophia Price reached 21.9M views for six fashion brands, including Tiger Mist and Showpo, with WEARD Management.",
    intro: "Six fashion brands have reached Sophia’s followers through her videos.",
    headline: "Picture it in your own wardrobe",
    did: [
      "Tiger Mist booked Sophia, then came back twice more. Those videos alone have reached 13.6M views.",
      "Showpo added 4.5M across three videos, and Darc Sport chose her for its Von Dutch collection.",
      "Every video was kept simple: one outfit, one song and a few seconds to see how it looks in real life.",
    ],
    results: [["21.9M", "views across TikTok and Instagram"], ["6", "fashion brands"], ["3", "campaigns with Tiger Mist"]],
    note: `${AS_OF} The video at the top is a more recent one.`,
    brands: [
      ["Tiger Mist", "/media/logos/tiger-mist.png", "13.6M", "Three campaigns."],
      ["Showpo", "/media/logos/showpo-wordmark.svg", "4.5M", "One dress, three videos."],
      ["Edikted", "/media/logos/edikted.png", "2.1M", "One outfit, two TikToks."],
      ["Motel Rocks", "/media/logos/motel-rocks.png", "719K", "One top, one TikTok."],
      ["Darc Sport x Von Dutch", "/media/logos/wolf-head.png", "565K", "One campaign."],
      ["I.AM.GIA", "/media/logos/iamgia-wordmark.svg", "408K", "One set, one TikTok."],
    ],
    posts: [],
  },
  {
    key: "work-simify", path: "/work/simify", story: "work-esims", category: "eSIMs", brand: "Simify",
    logo: "/media/logos/simify.png", image: "/media/work/simify.jpg", video: "/media/work/posts/DcJeZePNcPL.mp4", loop: "/media/work/simify-loop.mp4",
    creators: [OTF, SUMIN, JNO], markets: [],
    title: "Staying connected across continents",
    fact: ["864K", "views across three creators"],
    metaTitle: "Simify Travel eSIM Influencer Campaign | WEARD",
    metaDescription: "How The Olive Tree Family, Very British Korean and JNO PWNR showed Simify eSIMs in real trips, with WEARD Management.",
    intro: "A family in Poland, a Korean going home and a money-savvy traveller. Each needed data the moment they landed.",
    headline: "Lost in Gdańsk? Not this time",
    did: [
      "The Olive Tree Family used Simify to find their way around Gdańsk with two children.",
      "Sumin turned hers on in Korea, then used it for taxis, maps and a lot of food.",
      "JNO made it one of his three ways to save money while travelling.",
    ],
    results: [["864K", "views across three Reels"], ["3", "creators"], ["654K", "views on the family’s Poland trip"]],
    posts: [{ stage: "Watch all three", items: [
      post("Our travel essential for Poland", OTF, "17 Aug 2026", "DcJeZePNcPL", ig("654K", "DcJeZePNcPL")),
      post("How I get around Seoul", SUMIN, "15 May 2026", "DYXGYBdSi60", ig("133K", "DYXGYBdSi60")),
      post("3 ways I save money while travelling", JNO, "21 Oct 2026", "DexIT7tNNLW", ig("76.7K", "DexIT7tNNLW")),
    ] }],
  },
  {
    key: "work-autotrader", path: "/work/autotrader", story: "work-cars", category: "Cars", brand: "Autotrader",
    logo: "/media/logos/autorader.png", image: "/media/work/autotrader.jpg", video: "/media/work/posts/7670583277589155094.mp4", loop: "/media/work/autotrader-loop.mp4",
    creators: [OTF, JNO], markets: [],
    title: "Behind the wheel with Autotrader",
    fact: ["2.2M", "views on one TikTok"],
    metaTitle: "Autotrader Automotive Influencer Campaign | WEARD",
    metaDescription: "How The Olive Tree Family and JNO PWNR helped Autotrader talk about electric cars and family car shopping, with WEARD Management.",
    intro: "One electric car to give away, a day of test drives and a couple who cannot agree on what they need.",
    headline: "Win the car. Try the car. Disagree about the car",
    did: [
      "The Olive Tree Family gave their followers the chance to win a BYD Dolphin Surf. The TikTok reached 2.2M views.",
      "Then Ken and Lynsay set out to choose the next family car, his way and hers.",
      "JNO got behind the wheel at Autotrader’s electric car event and looked at the running costs.",
    ],
    results: [["2.2M", "views on the giveaway TikTok"], ["3", "videos"], ["2", "creators"]],
    posts: [{ stage: "Watch the videos", items: [
      post("Win a brand new electric car", OTF, "5 Aug 2026", "7670583277589155094", tt("2.2M", "theolivetreefamily", "7670583277589155094")),
      post("His vs her car shopping", OTF, "22 Dec 2026", "DhQgPcHtwh-", ig("19K", "DhQgPcHtwh-"), tt("5.4K", "theolivetreefamily", "7722170574750944534")),
      post("Trying out electric cars", JNO, "18 Sep 2026", "DdbarnstXk9", ig("10.7K", "DdbarnstXk9"), tt("3.1K", "jno_pwnr", "7686847822154517782")),
    ] }],
  },
  {
    key: "work-aliexpress", path: "/work/aliexpress", category: "Money & apps", brand: "AliExpress",
    logo: "/media/logos/aliexpress.svg", image: "/media/work/aliexpress.jpg", video: "/media/work/posts/7716947285128580391.mp4", loop: "/media/work/aliexpress-loop.mp4",
    creators: [JNO], markets: ["chinese-brands"],
    title: "Three ways to spend less online",
    fact: ["1M", "views across TikTok and Instagram"],
    metaTitle: "AliExpress Creator Campaign | WEARD",
    metaDescription: "How JNO PWNR shared three ways to save money online with AliExpress and reached 1M views, with WEARD Management.",
    intro: "JNO’s followers come for money tips. So this AliExpress video is one: three ways to save when you shop online.",
    headline: "Wait a day before you buy",
    did: [
      "The video is useful before it sells anything. JNO shares the habits that help him spend less, including his 24-hour rule.",
      "Then a power bank and a microphone show what a good buy can look like. The video reached 1M views across TikTok and Instagram.",
    ],
    results: [["1M", "views across TikTok and Instagram"], ["684K", "views on TikTok"], ["334K", "views on Instagram"]],
    posts: [{ stage: "See the post", items: [post("3 ways I save money shopping online", JNO, "8 Dec 2026", "", tt("683.8K", "jno_pwnr", "7716947285128580391"), ig("334K", "DgsSH3NqQr6"))] }],
  },
  {
    key: "work-byd", path: "/work/byd", story: "work-cars", category: "Cars", brand: "BYD",
    logo: "/media/logos/byd.png", image: "/media/work/byd.jpg", video: "/media/work/posts/DaKnL4mtIEL.mp4", loop: "/media/work/byd-loop.mp4",
    creators: [OTF], markets: ["chinese-brands"],
    title: "Switching to hybrid, as a family",
    fact: ["817K", "views on one car review"],
    metaTitle: "BYD Hybrid Car Influencer Campaign UK | WEARD",
    metaDescription: "How The Olive Tree Family put BYD’s Atto 2 DM-i hybrid to the test in everyday family life, with WEARD Management.",
    intro: "The Olive Tree Family took BYD’s new hybrid out on real roads, with real car seats and real questions.",
    headline: "Real roads, real car seats, real questions",
    did: [
      "Ken’s full review of the BYD Atto 2 DM-i covers the drive, the screen, the charging and how electric and petrol work together. It reached 817K views.",
    ],
    results: [["817K", "views across TikTok and Instagram"], ["805.7K", "views on TikTok alone"]],
    posts: [{ stage: "See the post", items: [
      post("BYD Atto 2 DM-i review", OTF, "29 Jun 2026", "DaKnL4mtIEL", tt("805.7K", "theolivetreefamily", "7656758684554415382"), ig("11K", "DaKnL4mtIEL")),
    ] }],
  },
  {
    key: "work-arnold-clark", path: "/work/arnold-clark", unlisted: true, story: "work-cars", category: "Cars", brand: "Arnold Clark",
    logo: "/media/logos/arnold-clark.png", image: "/media/work/posts/DVOIunwjS6G.jpg", video: "/media/work/posts/DVOIunwjS6G.mp4",
    creators: [OTF], markets: [],
    title: "Chinese New Year on the road",
    fact: ["28.3K", "views across Instagram and TikTok"],
    metaTitle: "Arnold Clark Electric Car Influencer Campaign | WEARD",
    metaDescription: "How The Olive Tree Family spent Chinese New Year with an electric car from Arnold Clark, with WEARD Management.",
    intro: "The Olive Tree Family picked up a BYD Sealion 7 from Arnold Clark and took it out for Chinese New Year.",
    headline: "One showroom, two child seats, one day out",
    did: [
      "Ken started in the showroom, then put the car through a real family day around Glasgow: child seats in, the big screen turned round for the map, and a stop to charge.",
    ],
    results: [["28.3K", "views across Instagram and TikTok"], ["1", "family day out"]],
    posts: [{ stage: "See the post", items: [
      post("Chinese New Year with the Sealion 7", OTF, "26 Feb 2026", "DVOIunwjS6G", ig("22.4K", "DVOIunwjS6G"), tt("5.9K", "theolivetreefamily", "7611702143338204438")),
    ] }],
  },
  {
    key: "work-singha", path: "/work/singha", category: "Food & drink", brand: "Singha",
    logo: "/media/logos/singha.png", ...media("singha"),
    creators: ["imhungryinlondon"], markets: ["thai-brands"],
    title: "Thai food, Thai beer and a table in London",
    fact: ["365K", "views on one Reel"],
    metaTitle: "Singha UK Food & Drink Creator Campaign | WEARD",
    metaDescription: "How London food creator Jenna Chan brought Thai beer brand Singha and London’s Thai restaurants together, with WEARD Management.",
    intro: "Singha had worked with Jenna before and wanted her back, this time to send Londoners to their nearest Thai restaurant.",
    headline: "First, find a good dinner",
    did: [
      "That’s what Jenna’s followers come to her for. At Khanoon Thai in Mansion House, she paired drunken noodles with a cold Singha.",
      "The Reel ran on both Jenna’s and Singha UK’s accounts and reached 365K views. Entering the prize draw was simple: visit a Thai restaurant, buy a Singha and scan the QR code.",
    ],
    results: [["365K", "views on one Reel"], ["2nd", "time Singha has chosen Jenna"], ["2", "accounts sharing the same Reel"]],
    posts: [{ stage: "See the post", items: [post("Drunken noodles and a cold Singha", JENNA, "27 Oct 2026", "", ig("365K", "DfASIfTofHN"))] }],
  },
  {
    key: "work-stena-line", path: "/work/stena-line", category: "Travel", brand: "Stena Line",
    logo: "/media/logos/stena-line.png", ...media("stena-line"), cardImage: "/media/work/stena-line-card.jpg",
    creators: [OTF], markets: [],
    title: "Christmas in Belfast, by sea",
    fact: ["2", "campaigns together"],
    metaTitle: "Stena Line Family Travel Campaign | WEARD",
    metaDescription: "How The Olive Tree Family turned a Stena Line ferry crossing into part of the Christmas adventure, with WEARD Management.",
    intro: "A Christmas market, a checklist and a ferry the children enjoyed as much as the destination.",
    headline: "The hunt for the Belfast Christmas chip",
    did: [
      "The family sailed with a checklist: find the chip, choose a tree decoration and track down the best festive hot chocolate. The Reel reached 616K views.",
      "They had already crossed from Scotland to Belfast once, and Stena Line invited them back. The food, games and cinema on board became part of the trip.",
    ],
    results: [["616K", "views on the Christmas Reel"], ["2", "campaigns together"], ["78", "shares of the Christmas Reel"]],
    posts: [{ stage: "Watch the videos", items: [
      post("Scotland to Belfast by ferry", OTF, "23 Jun 2026", "7654600946965646614", tt("9.6K", "theolivetreefamily", "7654600946965646614")),
      post("A Christmas checklist in Belfast", OTF, "2 Dec 2026", "Dgc84dlOcjV", ig("616K", "Dgc84dlOcjV")),
    ] }],
  },
  {
    key: "work-yepoda", path: "/work/yepoda", category: "Beauty", brand: "Yepoda",
    logo: "/media/logos/yepoda.png", ...media("yepoda"),
    creators: [SUMIN, "alissa-eady"], markets: [],
    title: "Korean skincare, from morning to night",
    fact: ["423K", "views across two creators"],
    metaTitle: "Yepoda Korean Skincare Influencer Campaign | WEARD",
    metaDescription: "How Sumin of Very British Korean and Alissa Eady shared Yepoda’s K-beauty routines with their followers, with WEARD Management.",
    intro: "Sumin grew up with Korean skincare.\nAlissa made it part of getting ready.\nTogether they showed Yepoda in two very different routines.",
    headline: "Sumin knows the steps. Rob is learning",
    did: [
      "Sumin showed the routine she does every morning and night, with her husband Rob following along. The Reel reached 251K views.",
      "Alissa gave Yepoda a Christmas moment on TikTok, which reached 167K views. Then she followed it with a Reel on girl maths and skincare.",
    ],
    results: [["423K", "views across three posts"], ["2", "creators"], ["2", "platforms"]],
    posts: [{ stage: "Watch the videos", items: [
      post("Her morning and night routine", SUMIN, "21 Oct 2026", "Dev8xsfOVEQ", ig("251K", "Dev8xsfOVEQ")),
      post("A Yepoda Christmas", "alissa-eady", "11 Dec 2026", "7718091741705882902", tt("167K", "justalissahere", "7718091741705882902")),
      post("Girl maths and skincare", "alissa-eady", "21 Dec 2026", "DhMvsoNS3Fz", ig("6.1K", "DhMvsoNS3Fz")),
    ] }],
  },
  {
    key: "work-heytea", path: "/work/heytea", category: "Food & drink", brand: "HEYTEA",
    logo: "/media/logos/heytea.png", image: "/media/work/heytea.jpg", video: "/media/work/posts/DcOiW2HoEhE.mp4", loop: "/media/work/heytea-loop.mp4",
    creators: [JENNA], markets: ["chinese-brands"],
    title: "Introducing HEYTEA’s latest UK launch",
    fact: ["197K", "views on one video"],
    metaTitle: "HEYTEA UK Product Launch Campaign | WEARD",
    metaDescription: "How London food creator Jenna Chan introduced Chinese tea brand HEYTEA’s new lemon iced tea to the UK, with WEARD Management.",
    intro: "Jenna was already a HEYTEA regular. So when a new iced tea arrived, she had plenty to say about it.",
    headline: "A HEYTEA regular tries the latest flavours",
    did: [
      "Jenna tasted the new lemon iced tea in store and showed how it is made.",
      "Then she gave her followers the launch date. The video reached 197K views.",
    ],
    results: [["197K", "views across TikTok and Instagram"], ["1,920", "likes"]],
    posts: [{ stage: "See the post", items: [
      post("How iced tea should be done", JENNA, "19 Aug 2026", "", tt("188.8K", "imhungryinlondon", "7675769731550367008"), ig("8K", "DcOiW2HoEhE")),
    ] }],
  },
  {
    key: "work-darry-ring", path: "/work/darry-ring", category: "Gifts", brand: "Darry Ring",
    logo: "/media/logos/darry-ring.svg", ...media("darry-ring"),
    creators: [SUMIN, ROB], markets: ["chinese-brands"],
    title: "Four years later, he proposed again",
    fact: ["386K", "views across two Reels"],
    metaTitle: "Darry Ring Jewellery Creator Partnership | WEARD",
    metaDescription: "How Sumin and Rob, of Very British Korean and Very British Problems, told their own re-proposal story for Darry Ring, with WEARD Management.",
    intro: "Rob and Sumin were already married. Darry Ring gave him a reason to ask again.",
    headline: "“When my husband proposes again”",
    did: [
      "Sumin and Rob were already married. So the second proposal happened at home, four years on, with plenty of teasing.",
      "Rob let his followers in on the plan first, hiding in the car so Sumin wouldn’t hear. His Reel reached 237K views, and Sumin’s added 149K.",
    ],
    results: [["386K", "views across two Reels"], ["2", "creators"], ["237K", "views on Rob’s Reel"]],
    posts: [{ stage: "Watch both", items: [
      post("Re-proposing to my wife", ROB, "28 Mar 2026", "DWbH8n_jeYT", ig("237K", "DWbH8n_jeYT")),
      { ...post("When my husband proposes again", SUMIN, "2 Apr 2026", "", ig("149K", "DWnopIIDFPn")), image: "/media/work/darry-ring.jpg", video: "/media/work/darry-ring.mp4" },
    ] }],
  },
  {
    key: "work-heypolo", path: "/work/heypolo", category: "Money & apps", brand: "HeyPolo",
    logo: "/media/logos/heypolo.png", ...media("heypolo"),
    creators: [ROB, SUMIN, OTF], markets: [],
    title: "How three creators stay connected",
    fact: ["3", "creators in one campaign"],
    metaTitle: "HeyPolo Family Influencer Campaign | WEARD",
    metaDescription: "How Very British Problems, Very British Korean and The Olive Tree Family introduced the HeyPolo family location app, with WEARD Management.",
    intro: "Three WEARD creators introduced HeyPolo, each with a reason their own followers would recognise.",
    headline: "Don’t forget my chocolate",
    did: [
      "Sumin, forever losing her phone, used the app to spot Rob in the shop and ask for chocolate. Rob was just glad not to be the person who rings every ten minutes.",
      "The Olive Tree Family spoke to parents about giving children more freedom.",
      "Together, the three Reels reached 146K views.",
    ],
    results: [["3", "creators"], ["146K", "views across three Reels"], ["88.2K", "views on Rob’s Reel"]],
    posts: [{ stage: "Watch all three", items: [
      post("More freedom for them, peace of mind for us", OTF, "20 Nov 2026", "Df-MC6utp1H", ig("12.3K", "Df-MC6utp1H")),
      post("Not ringing every ten minutes", ROB, "27 Nov 2026", "DgPmCdjNJbg", ig("88.2K", "DgPmCdjNJbg")),
      post("Don’t forget my chocolate", SUMIN, "27 Nov 2026", "DgP1oAKOTYa", ig("46K", "DgP1oAKOTYa")),
    ] }],
  },
  {
    key: "work-surfshark", path: "/work/surfshark", category: "Money & apps", brand: "Surfshark",
    logo: "/media/logos/surfshark.svg", image: "/media/work/surfshark.jpg", video: "/media/work/posts/DWgF-0ijSCF.mp4", loop: "/media/work/surfshark-loop.mp4",
    creators: [ROB, SUMIN], markets: [],
    title: "One couple, two very British flight searches",
    fact: ["215K", "views across two Reels"],
    metaTitle: "Surfshark VPN Influencer Campaign | WEARD",
    metaDescription: "How Very British Problems and Very British Korean turned booking a holiday into two funny Reels for Surfshark VPN, with WEARD Management.",
    intro: "Rob and Sumin both had flights to book. Surfshark came along for the search, and for the trip.",
    headline: "Whispering, so the phone doesn’t hear",
    did: [
      "On Very British Problems, Rob is wrapped in a scarf at the kitchen table, looking for some sun in Spain. His Reel reached 157K views.",
      "On Very British Korean, he’s trying not to let his phone know they’re flying to South Korea. That one added 58.1K.",
      "A VPN can be hard to make interesting. Here it’s part of a joke anyone who has booked a holiday will know.",
    ],
    results: [["215K", "views across two Reels"], ["2", "creators"], ["157K", "views on Rob’s Reel"]],
    posts: [{ stage: "Watch both", items: [
      post("Time for a cheap holiday", ROB, "30 Mar 2026", "DWgF-0ijSCF", ig("157K", "DWgF-0ijSCF")),
      post("How we trick our phone", SUMIN, "30 Mar 2026", "DWgBpFQjMZI", ig("58.1K", "DWgBpFQjMZI")),
    ] }],
  },
  {
    key: "work-amazon", path: "/work/amazon", unlisted: true, category: "Home & family", brand: "Amazon",
    logo: "/media/logos/amazon.png", image: "/media/work/amazon.jpg", video: "/media/work/posts/DR9Tto6jbGg.mp4", loop: "/media/work/amazon-loop.mp4",
    creators: [OTF], markets: [],
    title: "The best toy was the box it came in",
    fact: ["2", "Christmas Reels"],
    metaTitle: "Amazon Toys We Love Family Influencer Campaign | WEARD",
    metaDescription: "How The Olive Tree Family brought Amazon UK’s Toys We Love 2025 list to life at Christmas, with WEARD Management.",
    intro: "The Olive Tree Family picked their favourites from Amazon UK’s Toys We Love 2025 list. Then they kept the boxes.",
    headline: "Meet the Superblocks",
    did: [
      "First, the family opened two toys from the list: a LEGO party game and a set of wooden Numberblocks.",
      "Two weeks later they made their own giant version from cardboard boxes, with faces drawn on by the children.",
    ],
    results: [["2", "Reels"], ["19.3K", "views on Instagram"]],
    posts: [{ stage: "Watch both", items: [
      post("Our favourites from the list", OTF, "22 Nov 2025", "DRWsO3vjWvz", ig("11.5K", "DRWsO3vjWvz")),
      post("We made giant Superblocks", OTF, "7 Dec 2025", "DR9Tto6jbGg", ig("7.8K", "DR9Tto6jbGg")),
    ] }],
  },
  {
    key: "work-oral-b", path: "/work/oral-b", unlisted: true, category: "Home & family", brand: "Oral-B",
    logo: "/media/logos/oral-b.svg", image: "/media/work/oral-b.jpg", video: "/media/work/posts/DgKxwaqNs8R.mp4", loop: "/media/work/oral-b-loop.mp4",
    creators: [OTF], markets: [],
    title: "Brush your teeth to unlock your Christmas pyjamas",
    fact: ["2", "Christmas Reels"],
    metaTitle: "Oral-B Kids Family Influencer Campaign | WEARD",
    metaDescription: "How The Olive Tree Family turned toothbrushing into a Christmas mission with the Oral-B Kids iO Spider-Man toothbrush, with WEARD Management.",
    intro: "Every parent knows the nightly battle over brushing teeth. The Olive Tree Family turned it into a Christmas mission.",
    headline: "Two minutes, then a surprise",
    did: [
      "The first Reel introduced the Oral-B Kids iO Spider-Man toothbrush, with a superhero ready for bedtime.",
      "The second set a challenge: brush for the full two minutes to unlock a pair of Christmas pyjamas.",
    ],
    results: [["2", "Reels"], ["17.3K", "views on Instagram"]],
    posts: [{ stage: "Watch both", items: [
      post("A little help from Spider-Man", OTF, "25 Nov 2026", "DgKxwaqNs8R", ig("13K", "DgKxwaqNs8R")),
      post("Unlock your Christmas pyjamas", OTF, "7 Dec 2026", "DgprHiKubX8", ig("4.3K", "DgprHiKubX8")),
    ] }],
  },
  {
    key: "work-burger-and-beyond", path: "/work/burger-and-beyond", unlisted: true, category: "Food & drink", brand: "Burger & Beyond",
    logo: "/media/logos/burger-beyond.svg", image: "/media/work/burger-beyond.jpg", video: "/media/work/posts/DbBcgZ_onnB.mp4", loop: "/media/work/burger-beyond-loop.mp4",
    creators: [JENNA], markets: [],
    title: "Inside one of Soho’s most talked‑about burger spots",
    fact: ["116K", "views on one video"],
    metaTitle: "Burger & Beyond London Food Influencer Campaign | WEARD",
    metaDescription: "How London food creator Jenna Chan put Burger & Beyond in Soho on people’s must-try lists, with WEARD Management.",
    intro: "A burger titled number one in the UK is a big claim. Jenna went to Soho to find out.",
    headline: "Number one in the UK? She went to check",
    did: [
      "Jenna worked through the menu, from the wings to the burger itself, and gave her honest verdict on every plate.",
      "The video reached 116K views. On Instagram, the Reel reached six times her usual views.",
    ],
    results: [["116K", "views across TikTok and Instagram"], ["6x", "Jenna’s usual Reel views"]],
    posts: [{ stage: "See the post", items: [
      post("Is it worth the hype?", JENNA, "20 Jul 2026", "", tt("61.7K", "imhungryinlondon", "7664653739575217430"), ig("54.1K", "DbBcgZ_onnB")),
    ] }],
  },
  {
    key: "work-nomad", path: "/work/nomad", story: "work-esims", category: "eSIMs", brand: "Nomad",
    logo: "/media/logos/nomad.png", image: "/media/work/nomad.jpg", video: "/media/work/posts/DfSmTiuSF3E.mp4", loop: "/media/work/nomad-loop.mp4",
    creators: [JENNA], markets: [],
    title: "Travelling through China, Japan and South Korea",
    fact: ["42K", "views across three videos"],
    metaTitle: "Nomad eSIM Asia Travel Creator Campaign | WEARD",
    metaDescription: "How London creator Jenna Chan used Nomad eSIM across China, Japan and South Korea, with WEARD Management.",
    intro: "Jenna travelled through China, Japan and South Korea with Nomad, and shared the tips she wished she’d had.",
    headline: "Useful before you even land",
    did: [
      "Each video is useful on its own: nine apps to download before China, three places to eat in Japan and a day of solo eating in Seoul.",
      "Nomad appears where it helps, keeping Jenna online as she moves from one country to the next.",
    ],
    results: [["42K", "views across Instagram and TikTok"], ["3", "videos"], ["3", "countries"]],
    posts: [{ stage: "Watch all three", items: [
      post("My top 3 eats in Japan", JENNA, "3 Nov 2026", "DfSmTiuSF3E", ig("22.7K", "DfSmTiuSF3E"), tt("5.4K", "imhungryinlondon", "7704030253387189526")),
      post("9 apps to download before China", JENNA, "10 Oct 2026", "DeUSDTjy_eM", ig("5.3K", "DeUSDTjy_eM"), tt("2.8K", "imhungryinlondon", "7695045114179226902")),
      post("What I ate in a day in Seoul", JENNA, "11 Nov 2026", "DfnhDt3o6QI", ig("4.1K", "DfnhDt3o6QI"), tt("1.9K", "imhungryinlondon", "7707293930668182806")),
    ] }],
  },
  {
    key: "work-tresemme", path: "/work/tresemme", category: "Beauty", brand: "TRESemmé",
    logo: "/media/logos/tresemme.png", ...media("tresemme"),
    creators: ["josefine-uddman"], markets: [],
    title: "Smooth hair for a busy day out",
    fact: ["50.7K", "views on one TikTok"],
    metaTitle: "TRESemmé Thailand Beauty Influencer Campaign | WEARD",
    metaDescription: "How Josefine Uddman showed TRESemmé Thailand’s Keratin Smooth range on a busy day out, with WEARD Management.",
    intro: "Josefine took TRESemmé Thailand from the shower to the city, and let her hair do the talking.",
    headline: "Pool, wash, style, city",
    did: [
      "Josefine filmed the whole day, from the pool to a wash, styling and out into the city.",
      "You can see the result without a hard sell. The TikTok reached 50.7K views.",
    ],
    results: [["50.7K", "views on one TikTok"], ["910", "likes"]],
    posts: [{ stage: "See the post", items: [post("Busy outside, hair in place", "josefine-uddman", "6 May 2026", "", tt("50.7K", "josefine.ku.ud", "7636675730763500822"))] }],
  },
].map((w) => ({ note: AS_OF, ...w }));

export const WORK = ALL_WORK;
export const LISTED = WORK.filter((w) => !w.unlisted);

// Totals are added up from the posts, so they always match the brands on show.
export const STORIES = [
  {
    key: "work-esims", path: "/work/esims", category: "eSIMs", name: "eSIM",
    title: "Online from the moment you land",
    metaTitle: "Travel eSIM Influencer Campaigns | WEARD",
    metaDescription: "How WEARD creators showed Simify and Nomad eSIMs working on real trips in Europe and Asia.",
    intro: "A family, a solo food lover and a Korean going home all need data when they land. Our creators showed it working on real trips.",
  },
  {
    key: "work-cars", path: "/work/cars", category: "Cars", name: "car",
    title: "Cars, put through real life",
    metaTitle: "Automotive Influencer Campaigns UK | WEARD",
    metaDescription: "How WEARD creators worked with Autotrader, BYD and Arnold Clark on electric and hybrid car campaigns in the UK.",
    intro: "A car to give away, a hybrid to review and a new electric car for Chinese New Year. Our creators tested them the way people really use them.",
  },
].map((s) => {
  const parts = WORK.filter((w) => w.story === s.key);
  const items = parts.flatMap((w) => w.posts.flatMap((p) => p.items));
  const views = items.flatMap((p) => p.links).reduce((t, l) => t + count(l.views), 0);
  return {
    ...s, parts, creators: [...new Set(parts.flatMap((w) => w.creators))], note: AS_OF,
    results: [[short(views), "views across Instagram and TikTok"], [`${parts.length}`, "brands"], [`${items.length}`, "videos"]],
  };
}).filter((s) => s.parts.length > 1);

export const storyFor = (work) => STORIES.find((s) => s.key === work.key || s.key === work.story);
export const workFromPath = (path) => {
  const p = path.replace(/\/+$/, "") || "/";
  return [...WORK, ...STORIES].find((w) => w.path === p) || (p === "/work" && WORK[0]) || null;
};

// A creator's brand deals, for their profile. Views are that creator's own, not the whole campaign's;
// small numbers are left out and the category shown instead.
export const dealsFor = (slug) => WORK.filter((w) => w.creators.includes(slug)).flatMap((w) => {
  if (w.brands) return w.brands.map(([brand, logo, views]) => ({ brand, logo, result: `${views} views`, to: w.key, views: count(views) }));
  const own = w.posts.flatMap((p) => p.items).filter((p) => p.by === slug).flatMap((p) => p.links).reduce((t, l) => t + count(l.views), 0);
  return [{ brand: w.brand, logo: w.logo, logoDark: w.logoDark, result: own >= 5e4 ? `${short(own >= 1e6 ? Math.floor(own / 1e5) * 1e5 : own)} views` : w.category, to: w.key, views: own }];
}).sort((a, b) => b.views - a.views);

// Homepage: Monzo always leads. The other two change on each visit, from different creators,
// and leave out whatever the visitor saw last time (`seen` = keys).
export const homePicks = (seen = [], random = Math.random) => {
  const lead = LISTED.find((w) => w.key === "work-monzo") || LISTED[0];
  const rest = LISTED.filter((w) => w !== lead && !seen.includes(w.key))
    .map((w) => [random(), w]).sort((a, b) => a[0] - b[0]).map(([, w]) => w);
  const second = rest[0];
  const third = rest.find((w) => w !== second && !w.creators.some((c) => second.creators.includes(c))) || rest[1];
  return [lead, second, third].filter(Boolean);
};

// On a creator's own profile, a campaign shared by several creators shows that
// creator's clip. Files: public/media/work/own/<campaign>-<creator>.mp4 and .jpg
const OWN_CLIPS = {
  "work-autotrader": ["jno-pwnr"],
  "work-darry-ring": ["very-british-problems"],
  "work-heypolo": ["very-british-korean", "the-olive-tree-family"],
  "work-highland-titles": ["the-olive-tree-family"],
  "work-kitchen-joy": ["very-british-problems"],
  "work-klook": ["imhungryinlondon"],
  "work-simify": ["very-british-korean", "jno-pwnr"],
  "work-yepoda": ["alissa-eady"],
};
export const ownClip = (work, creator) =>
  (OWN_CLIPS[work.key]?.includes(creator) ? `/media/work/own/${work.key.slice(5)}-${creator}` : null);
