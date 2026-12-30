// Case studies ("Selected work"). App.jsx shows the first six on the home page, all of them on
// /work, each on /work/<name>, on its creators' profiles and on any market page in `markets`.
// Smaller campaigns share one full story (STORIES, below): each keeps its card, and its link opens
// the story at that brand.
const AS_OF = "Views as of 30 December 2026.";
const OTF = "the-olive-tree-family";
const SUMIN = "very-british-korean";
const ROB = "very-british-problems";
const JENNA = "imhungryinlondon";
const JNO = "jno-pwnr";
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

export const WORK_CATEGORIES = ["Food & drink", "Travel", "eSIMs", "Gifts"];

export const WORK = [
  {
    key: "work-klook", path: "/work/klook", category: "Travel", brand: "Klook",
    logo: "/media/logos/klook.svg", image: "/media/work/klook.jpg", video: "/media/work/posts/DgiMzy5xK3E.mp4", loop: "/media/work/klook-loop.mp4",
    creators: [JENNA, JNO], markets: ["apac-brands"],
    title: "Exploring Europe and Asia with Klook",
    fact: ["141K", "views across four adventures"],
    metaTitle: "Klook Travel Creator Campaigns in Asia & Europe | WEARD",
    metaDescription: "How UK creators Jenna Chan and JNO PWNR showed what you can book with Klook, from China and Japan to Disneyland Paris, with WEARD Management.",
    intro: "Jenna took Klook across China and Japan. JNO used it for a surprise trip to Disneyland Paris.",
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
    key: "work-kitchen-joy", path: "/work/kitchen-joy", category: "Food & drink", brand: "Kitchen Joy",
    logo: "/media/logos/kitchen-joy.png", image: "/media/work/kitchen-joy.jpg", video: "/media/work/posts/De2ArjsItnX.mp4", loop: "/media/work/kitchen-joy-loop.mp4",
    creators: [JENNA, ROB], markets: [],
    title: "Bringing Asian street food home",
    fact: ["921K", "views across two creators"],
    metaTitle: "Kitchen Joy UK Food Influencer Campaign | WEARD",
    metaDescription: "How Jenna Chan and Very British Problems introduced Kitchen Joy’s Asian ready meals and noodles to UK shoppers, with WEARD Management.",
    intro: "Rob showed how a Brit really cooks Asian food. Jenna came home from Asia and went straight to the noodles.",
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
    key: "work-highland-titles", path: "/work/highland-titles", category: "Gifts", brand: "Highland Titles",
    logo: "/media/logos/highland-titles.svg", logoDark: true, ...media("highland-titles"),
    creators: [OTF, ROB], markets: [],
    title: "A little piece of the Scottish Highlands",
    fact: ["892K", "views across two creators"],
    metaTitle: "Highland Titles UK Gifting Campaign | WEARD",
    metaDescription: "How The Olive Tree Family and Very British Problems made a souvenir plot of Scottish land feel like a real gift for Highland Titles, with WEARD Management.",
    intro: "A family went to find their plot of Scottish land. Rob from Very British Problems simply demanded that everyone bow.",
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
      "The Olive Tree Family used Simify to find their way around Gdańsk with two children. Sumin turned hers on in Korea, then used it for taxis, maps and a lot of food.",
      "JNO made it one of his three ways to save money while travelling.",
    ],
    results: [["864K", "views across three Reels"], ["3", "creators"], ["654K", "views on the family’s Poland trip"]],
    posts: [{ stage: "Watch all three", items: [
      post("Our travel essential for Poland", OTF, "17 Aug 2026", "DcJeZePNcPL", ig("654K", "DcJeZePNcPL")),
      post("How I get around Seoul", SUMIN, "15 May 2026", "DYXGYBdSi60", ig("133K", "DYXGYBdSi60")),
      post("3 ways I save money while travelling", JNO, "21 Oct 2026", "DexIT7tNNLW", ig("76.7K", "DexIT7tNNLW")),
    ] }],
  },
].map((w) => ({ note: AS_OF, ...w }));

export const STORIES = [];

export const storyFor = (work) => STORIES.find((s) => s.key === work.key || s.key === work.story);
export const workFromPath = (path) => {
  const p = path.replace(/\/+$/, "") || "/";
  return [...WORK, ...STORIES].find((w) => w.path === p) || (p === "/work" && WORK[0]) || null;
};

// A creator's brand deals, for their profile. Views are that creator's own, not the whole campaign's;
// small numbers are left out and the category shown instead.
export const dealsFor = (slug) => WORK.filter((w) => w.creators.includes(slug)).flatMap((w) => {
  if (w.brands) return w.brands.map(([brand, logo, views]) => ({ brand, logo, result: `${views} views`, to: w.key }));
  const own = w.posts.flatMap((p) => p.items).filter((p) => p.by === slug).flatMap((p) => p.links).reduce((t, l) => t + count(l.views), 0);
  return [{ brand: w.brand, logo: w.logo, logoDark: w.logoDark, result: own >= 5e4 ? `${short(own >= 1e6 ? Math.floor(own / 1e5) * 1e5 : own)} views` : w.category, to: w.key }];
});
