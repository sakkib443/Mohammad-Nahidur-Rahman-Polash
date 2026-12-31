import type {
  AppItem,
  BookItem,
  LinkItem,
  NewsItem,
  Profile,
  ReelItem,
  VideoItem,
} from "./types";

/**
 * First-run content. Copied into `data/*.json` the first time the server boots,
 * after which the admin panel (or the JSON files themselves) is the source of truth.
 */

/** Google Play Books listing — where the book is sold. */
const BOOK_STORE_URL =
  "https://play.google.com/store/books/details/When_the_Fireflies_Remembered_Our_Names?id=tOf0EQAAQBAJ&hl=es";

/** Google Books listing — the destination for both the news card and the book entry. */
const BOOK_URL =
  "https://books.google.com.bd/books/about/When_the_Fireflies_Remembered_Our_Names.html?id=tOf0EQAAQBAJ&redir_esc=y";

export const seedProfile: Profile = {
  name: "Mohammad Nahidur Rahman Polash",
  nameBn: "",
  headline: "Safety Officer & Author",
  headlineBn: "",
  verified: true,
  birthDate: "1993-07-14",
  birthPlace: "Bangladesh",
  // Square headshot crop — used for Open Graph / Twitter share previews.
  avatar: "/avatar.jpg",
  // Client-selected opening slides, in the order they sent them.
  heroImages: [
    "/gallery/photo-05.jpg",
    "/gallery/photo-04.jpg",
    "/gallery/photo-02.jpg",
    "/gallery/photo-03.jpg",
    "/gallery/photo-07.jpg",
  ],
  overview:
    "Mohammad Nahidur Rahman Polash (born 14 July 1993) is a Bangladeshi safety officer and author known for his work in workplace health, hazard identification, risk assessment and occupational safety standards. Based in Chattogram, he has published informational material and guides on safety practices and preventive workplace measures, and runs a YouTube channel sharing practical occupational health and safety guidance for workers.",
  overviewBn: "",
  facts: [
    { id: "f1", label: "Profession", value: "Safety Officer", note: "Occupational Health & Safety" },
    { id: "f2", label: "Based in", value: "Chattogram", note: "Bangladesh" },
    { id: "f3", label: "Focus", value: "Workplace Safety", note: "Hazard identification & risk assessment" },
    { id: "f4", label: "Also", value: "Author", note: "Safety guides & fiction" },
    { id: "f5", label: "Featured in", value: "The Bengalee", note: "April 30, 2026" },
  ],
  about: [
    { id: "a1", label: "Full name", value: "Sheikh Mohammad Nahidur Rahman Polash" },
    { id: "a2", label: "Also known as", value: "Polash" },
    { id: "a3", label: "Profession", value: "Safety Officer, Author" },
    { id: "a4", label: "Location", value: "Chattogram, Bangladesh" },
    { id: "a5", label: "Education", value: "Qatar University" },
    { id: "a6", label: "Languages", value: "Bengali, English" },
    { id: "a7", label: "Website", value: "mohammadnahidurrahmanpolash.com" },
    { id: "a8", label: "Apple ID", value: "mohammadnahidur@icloud.com" },
  ],
  email: "mohammadnahidurrahmanpolash20@gmail.com",
  phone: "+8801622542238",
  emails: [
    "mohammadnahidurrahmanpolash20@gmail.com",
    "mohammadraman@icloud.com",
    "mohammadrahman409@yahoo.com",
    "muhammadnahidurrahmanpolash36@aol.com",
    "muhammadnahidurrahmanpolash@petalmail.com",
    "mohammadnahidurrahmanpolash1993@outlook.com",
    "mohammadnahidurrahmanpolashcop@gmail.com",
    "mohammadnahidurrahmanpolashcom@outlook.com",
    "mohammadnahidurrahmanpolashcom@yahoo.com",
    "mohammadnahidurrahmanpolashcom@aol.com",
    "mohammadnahidur@icloud.com",
  ],
  phones: ["+8801622542238", "+966502925991", "+966501672741", "+97450261901", "+97477296334"],
  location: "Chattogram, Bangladesh",
  website: "https://www.mohammadnahidurrahmanpolash.com/",
  seoKeywords: [
    "Mohammad Nahidur Rahman Polash",
    "Safety Officer Bangladesh",
    "Nahidur Rahman Polash",
    "Chattogram Safety Officer",
    "workplace safety Bangladesh",
    "Bangladeshi safety officer and author",
    "occupational safety standards",
    "hazard identification risk assessment",
  ],
};

export const seedBooks: BookItem[] = [
  {
    id: "b1",
    title: "When the Fireflies Remembered Our Names",
    subtitle: "Novel · 128 pages",
    year: "2026",
    publisher: "Skillworldhub",
    url: BOOK_URL,
    storeUrl: BOOK_STORE_URL,
    storeLabel: "Get it on Google Play",
    cover: "",
    description:
      "A heartfelt novel about the unbreakable bond between a father and his daughter — a journey through love, loss, hope and the quiet moments that define a lifetime.",
  },
];

export const seedLinks: LinkItem[] = [
  { id: "l1", platform: "facebook", label: "Facebook", url: "https://www.facebook.com/share/1E9MXL4vZF/", featured: true },
  { id: "l2", platform: "youtube", label: "YouTube", url: "https://www.youtube.com/@mohammadnahidurrahman2269", featured: true },
  { id: "l3", platform: "instagram", label: "Instagram", url: "https://www.instagram.com/moha.mmadnahidurrahmanpolash", featured: true },
  { id: "l4", platform: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/mohammad-nahidur-rahman-polash-9790393b7", featured: true },
  { id: "l5", platform: "tiktok", label: "TikTok", url: "https://www.tiktok.com/@mohammadnahidurra03", featured: true },
  { id: "l6", platform: "x", label: "X (Twitter)", url: "https://x.com/polash92149", featured: true },
  { id: "l7", platform: "telegram", label: "Telegram", url: "https://t.me/MohammadNahidurRhamanPolash", featured: true },
  { id: "l8", platform: "threads", label: "Threads", url: "https://www.threads.com/@moham_madnahidurrahmanpolash", featured: false },
  { id: "l9", platform: "github", label: "GitHub", url: "https://github.com/MohammadNahidurRhamanPolash", featured: false },
  { id: "l10", platform: "reddit", label: "Reddit", url: "https://www.reddit.com/u/mohammadpolash1024", featured: false },
  { id: "l11", platform: "tumblr", label: "Tumblr", url: "https://www.tumblr.com/mohammadp", featured: false },
  { id: "l12", platform: "vimeo", label: "Vimeo", url: "https://vimeo.com/user255933032", featured: false },
  { id: "l13", platform: "snapchat", label: "Snapchat", url: "https://www.snapchat.com/add/mohammadnahidur", featured: false },
  { id: "l14", platform: "vk", label: "VK", url: "https://vk.ru/id1112130435", featured: false },
  { id: "l15", platform: "likee", label: "Likee", url: "https://l.likee.video/p/iWmSJD", featured: false },
  { id: "l16", platform: "blogger", label: "Blogspot", url: "https://mohammadnahidurrahmanpolash87.blogspot.com/2026/03/sheikh-mohammad-nahidur-rahman-polash.html", featured: false },
  { id: "l17", platform: "web", label: "Personal site", url: "https://www.mohammadnahidurrahmanpolash.com/", featured: true },
  { id: "l18", platform: "web", label: "Linkeei", url: "https://linkeei.com/MohammadNahidurRahmanPolash", featured: false },
  // Google share links: l19 resolves to his knowledge panel (kgmid /g/11zbbk_ry_),
  // l20 to his Google Business listing in Chattogram.
  { id: "l19", platform: "google", label: "Google Profile", url: "https://share.google/pcB7OEcIOa8XSGnw6", featured: true },
  { id: "l20", platform: "google", label: "Google Business", url: "https://share.google/sBEoMXQT52wUc2cQv", featured: true },
  { id: "l21", platform: "aboutme", label: "about.me", url: "https://about.me/mohammadnahidurrhaman", featured: false },
  { id: "l22", platform: "deezer", label: "Deezer", url: "https://www.deezer.com/artist/159796762", featured: false },
  { id: "l23", platform: "wordpress", label: "WordPress", url: "https://nahidurrahmanpolasgmail.wordpress.com/2018/06/22/mohamed-nahidur-rahman-polash/", featured: false },
  { id: "l24", platform: "spacehey", label: "SpaceHey", url: "https://spacehey.com/mohammadnahidurrahmanpolash", featured: false },
  { id: "l25", platform: "band", label: "BAND", url: "https://www.band.us/band/101355061", featured: false },
  { id: "l26", platform: "gettr", label: "GETTR", url: "https://gettr.com/user/206954213329752064", featured: false },
  { id: "l27", platform: "androidapp", label: "Android App", url: "https://appsgeyser.io/18969428/mohammadnahidurrahmanpolash", featured: false },
  // A second, separate Blogspot site — not the same blog as l16.
  { id: "l28", platform: "blogger", label: "Blogger", url: "https://mohammadnahidurrahmanp38.blogspot.com/", featured: false },
  { id: "l29", platform: "barterhub", label: "BarterHub", url: "https://barterhub.in/profile/mohammad-nahidur-rahman-polash", featured: false },
  { id: "l30", platform: "hobbyswap", label: "HobbySwap", url: "https://web.hobbyswap.net/learning/bible/69831312ed7dc55295fbfc39/get-to-know-mohammad-nahidur-rahman-polash", featured: false },
  { id: "l31", platform: "pinterest", label: "Pinterest", url: "https://www.pinterest.com/mohammadnahidurrahman9300/", featured: false },
  { id: "l32", platform: "palsome", label: "Palsome", url: "https://palsome.com/en/news_feed/post/eyJpdiI6Ikh4Y0dOVGQ3MEluMlMvOHg1UkVRREE9PSIsInZhbHVlIjoic0dNMFR2dzFZeDN4QkNXekxzelNUZz09IiwibWFjIjoiNjFjZThkM2UzODRiNmJiNjFiMmMyNTA5ZDk0NzVlY2ZhODVkZjQ1ZGQ0YmJiMmFiYzM4N2U3ODhiM2QzZGQyNiIsInRhZyI6IiJ9", featured: false },
  { id: "l33", platform: "instagram", label: "Instagram (2)", url: "https://www.instagram.com/moham_madnahidurrahmanpolash", featured: false },
  { id: "l34", platform: "web", label: "Business Site", url: "https://sheikhmohammadnahidurrahmanpolas.com.free/", featured: false },
  { id: "l35", platform: "web", label: "Online+", url: "https://app.online.io/43NL/x2rfb7cr", featured: false },
  { id: "l36", platform: "quora", label: "Quora", url: "https://www.quora.com/profile/Mohammad-Nahidur-Rahman-Polash-1", featured: false },
  { id: "l37", platform: "pinterest", label: "Pinterest (2)", url: "https://www.pinterest.com/mohammadnahidurrahmanpolash20/", featured: false },
  { id: "l38", platform: "googlemaps", label: "Google Maps", url: "https://maps.app.goo.gl/XDxzdwujXJrhdoG19", featured: false },
  { id: "l39", platform: "wikigence", label: "Wikigence", url: "https://wikigence.org/wiki/Mohammad_Nahidur_Rahman_Polash", featured: false },
  // A third Blogspot site (…polashs), separate from l16 (…polash87) and l28 (…p38).
  { id: "l40", platform: "blogger", label: "Blogspot (2)", url: "https://mohammadnahidurrahmanpolashs.blogspot.com/2026/03/sheikh-mohammad-nahidur-rahman-polash.html", featured: false },
  { id: "l41", platform: "viptap", label: "VIPTap Card", url: "https://viptap.club/mdnahidur", featured: false },
  { id: "l42", platform: "youthkiawaaz", label: "Youth Ki Awaaz", url: "https://www.youthkiawaaz.com/author/mohammadnahidurrahmanpolash41gmail-com/", featured: false },
  { id: "l43", platform: "soundcloud", label: "SoundCloud", url: "https://soundcloud.com/mohammad-rahman-polash-497989260", featured: false },
  { id: "l44", platform: "everybodywiki", label: "EverybodyWiki", url: "https://en.everybodywiki.com/Mohammad_Nahidur_Rahman_Polash", featured: false },
  { id: "l45", platform: "wikilegends", label: "WikiLegends", url: "https://wikilegends.org/wiki/mohammad-nahidur-rahman-polash", featured: false },
  // A second YouTube channel (…polas-p2x) — not the same as l2 (…rahman2269).
  { id: "l46", platform: "youtube", label: "YouTube (2)", url: "https://www.youtube.com/@mohammadnahidurrahmanpolas-p2x", featured: false },
  { id: "l47", platform: "facebook", label: "Facebook Post", url: "https://www.facebook.com/61552268352601/posts/122110417454075611/", featured: false },
  { id: "l48", platform: "google", label: "Google Search", url: "https://www.google.com/search?q=mohammadnahidurrahmanpolash", featured: false },
  { id: "l49", platform: "googlebooks", label: "Google Books", url: "https://books.google.com/books/about/Mohammad_Nahidur_Rahman_Polash.html?id=Qv3TEQAAQBAJ", featured: false },
  // Two separate Spotify accounts.
  { id: "l50", platform: "spotify", label: "Spotify", url: "https://open.spotify.com/user/31ejzgrkqywycfvjw6456obdn4um", featured: false },
  { id: "l51", platform: "spotify", label: "Spotify (2)", url: "https://open.spotify.com/user/31rzvhxb5l5atbuxarpvgyubwwzm", featured: false },
  // Both share.google shortlinks below currently resolve to Google's error page;
  // kept verbatim at the client's request. Replace with permalinks when they send them.
  // l52 is his novel on Google Books (l49 is a different title, about him).
  { id: "l52", platform: "googlebooks", label: "Google Books (2)", url: "https://share.google/Keeq6eqzdEdUqFHAQ", featured: false },
  { id: "l53", platform: "google", label: "Google Profile (2)", url: "https://share.google/qn91mEsAt0t9FZCyh", featured: false },
  { id: "l54", platform: "blogger", label: "Blogger (2)", url: "https://nahidurrahmahpolash1993.blogspot.com/2026/03/mohammad-nahidur-rahman-polash.html", featured: false },
  { id: "l55", platform: "blogger", label: "Blogger (3)", url: "https://mohammadnahidurrahmanpolash9300.blogspot.com/", featured: false },
  // A third knowledge panel (kgmid /g/11nj9xkzjc) — l19 and l20 point at the other two.
  { id: "l56", platform: "google", label: "Google Profile (3)", url: "https://share.google/c2PV2mceH0PEvyHpZ", featured: false },
  { id: "l57", platform: "facebook", label: "Facebook (2)", url: "https://www.facebook.com/share/1FFAbrgiCS/", featured: false },
  { id: "l58", platform: "x", label: "X (2)", url: "https://x.com/MohammaNahidur", featured: false },
  { id: "l59", platform: "bluesky", label: "Bluesky", url: "https://bsky.app/profile/mohammadnahidurra.bsky.social", featured: false },
  // A second Vimeo account (user261744793) — l12 is the other one (user255933032).
  { id: "l60", platform: "vimeo", label: "Vimeo (2)", url: "https://vimeo.com/user261744793", featured: false },
  { id: "l61", platform: "dailymotion", label: "Dailymotion", url: "https://www.dailymotion.com/user/dm_6aaeb4b8c4e35", featured: false },
  { id: "l62", platform: "truthsocial", label: "Truth Social", url: "https://truthsocial.com/@MohammadNahidurRahmanPolashh", featured: false },
  // share.google shortlink; the client's card showed a Vimeo source but it's kept
  // verbatim and grouped with the other Google share links. Relabel if needed.
  { id: "l63", platform: "google", label: "Google Profile (4)", url: "https://share.google/2Sl2jNUr6HLzhKaNh", featured: false },
  // WNSocial profile; the URL redirects to wnsocial.com/mohammadnahidurrahmanpolash33.
  { id: "l64", platform: "wnsocial", label: "WNSocial", url: "https://wnsocial.com/profile/502df9a6-e40b-431e-b25f-d7fc1393dcc9", featured: false },
  // Tango profile link with the client's ref_id, kept verbatim.
  { id: "l65", platform: "tango", label: "Tango", url: "https://www.tango.me/mafiapenguin-265784?ref_id=YuXYWSqr", featured: false },
  // Search-result links sent by the client, kept verbatim. The UK Yahoo URL ends mid-parameter ("yhs-aol_app_p") exactly as received.
  { id: "l66", platform: "bing", label: "Bing Search", url: "https://www.bing.com/search?q=Mohammad+Nahidur+Rahman+Polash&FORM=HDRSC1&PC=SANSAAND&ssp=1&safesearch=moderate&setlang=en-gb&cc=xl", featured: false },
  { id: "l67", platform: "yahoo", label: "Yahoo Search", url: "https://search.yahoo.com/search?p=Mohammad+Nahidur+Rahman+Polash&fr=uh3_entertainment_web&fr2=p%3Aent%2Cm%3Asb&.tsrc=uh3_entertainment_web", featured: false },
  { id: "l68", platform: "yahoo", label: "Yahoo UK Search", url: "https://uk.search.yahoo.com/yhs/search?p=Mohammad+Nahidur+Rahman+Polash&hspart=aol&hsimp=yhs-aol_app_p", featured: false },
  // share.google shortlink to a post on Samsung Community (Samsung Pay board), kept verbatim.
  { id: "l69", platform: "samsung", label: "Samsung Community", url: "https://share.google/fXm4ObZnm0Sl9fhjv", featured: false },
  // A second LinkedIn account (7a9801452); l4 is the other one (9790393b7). Kept verbatim.
  { id: "l70", platform: "linkedin", label: "LinkedIn (2)", url: "https://www.linkedin.com/in/mohammad-nahidur-rahman-polash-7a9801452?utm_source=share_via&utm_content=profile&utm_medium=member_android", featured: false },
  // Opens a new mail to his Apple ID address; it is not a web profile, so the
  // JSON-LD sameAs list in app/page.tsx skips anything that is not http(s).
  { id: "l71", platform: "appleid", label: "Apple ID", url: "mailto:mohammadnahidur@icloud.com", featured: false },
  { id: "l72", platform: "apkpure", label: "Android App on APKPure", url: "https://apkpure.com/mohammad-nahidur-service/com.mohammadnahidurrahmanpolash.app", featured: true },
  { id: "l73", platform: "googleplaybooks", label: "Book on Google Play", url: BOOK_STORE_URL, featured: true },
  { id: "l74", platform: "blogger", label: "Blogspot (3)", url: "https://mohammadnahidurrahmanpolashpp.blogspot.com", featured: false },
  { id: "l75", platform: "web", label: "Personal site (2)", url: "https://mohammadnahidurrahmanpolash.online", featured: false },
  { id: "l76", platform: "blogger", label: "Blogspot (4)", url: "https://mohammadnahidurrahmanpolashcom.blogspot.com/2026/12/sheikh-mohammad-nahidur-rahman-polash.html", featured: false },
  { id: "l77", platform: "web", label: "Lovable site", url: "https://mohammadnahidurrahmanpolash.lovable.app/", featured: false },
  { id: "l78", platform: "youtube", label: "YouTube (3)", url: "https://youtube.com/@mohammadnahidurrahmanpolas-h4o?si=GnBSk3NnTr8xLGkU", featured: false },
];

/**
 * The live server keeps `data/` across deploys, so a link added only to the repo
 * never shows up there. List the id of every new link here as well: the server
 * appends it to its own list once (see getLinks in store.ts).
 */
export const linkAdditions = ["l69", "l70", "l71", "l72", "l73", "l74", "l75", "l76", "l77", "l78"];

/** Same for e-mail addresses added to seedProfile after the first deploy. */
export const emailAdditions = ["mohammadnahidur@icloud.com"];

/** Same for rows added to seedProfile.about. */
export const aboutAdditions = ["a8"];

export const seedApps: AppItem[] = [
  {
    id: "app1",
    slug: "mohammad-nahidur-service",
    name: "Mohammad Nahidur Service",
    tagline: "Islamic wallpapers, Kalima and Surahs in Arabic",
    description:
      "The official Android app of Mohammad Nahidur Rahman Polash. It brings his photos, Islamic reading and updates together in one place, and everything is stored inside the app, so it keeps working without an internet connection.\n\nWallpapers — browse his photos as phone-shaped wallpapers, each with Arabic calligraphy such as Allah, SubhanAllah, Alhamdulillah, Allahu Akbar, Bismillah and MashaAllah. Tap one to see it full screen and swipe through the collection.\n\nKalima and Surahs — read the Kalima Tayyiba, Surah Al-Fatiha, Surah Al-Ikhlas and Ayat al-Kursi in clear Arabic script, using the Tanzil Quran Text (Uthmani).\n\nProfile, videos, reels and news — his background and work in occupational health and safety, the introduction video, short reels and the press coverage, all in one app.\n\nNo account, no forms, no advertising and no tracking. The app collects no personal information.",
    icon: "/app-assets/mohammad-nahidur-service.png",
    platform: "Android",
    version: "1.0.11",
    size: "43 MB",
    updated: "2026-12-12",
    requires: "Android 7.0 and up",
    packageName: "com.mohammadnahidurrahmanpolash.app",
    file: "/downloads/mohammad-nahidur-service-1.0.11.apk",
    storeUrl:
      "https://apkpure.com/mohammad-nahidur-service/com.mohammadnahidurrahmanpolash.app",
    storeLabel: "Get it on APKPure",
    screenshots: [
      "/app-assets/shots/01.webp",
      "/app-assets/shots/02.webp",
      "/app-assets/shots/03.webp",
      "/app-assets/shots/04.webp",
      "/app-assets/shots/05.webp",
      "/app-assets/shots/06.webp",
      "/app-assets/shots/07.webp",
      "/app-assets/shots/08.webp",
    ],
    hidden: false,
  },
];

/** Same for apps added to seedApps after the first deploy. */
export const appAdditions = ["app1"];

/**
 * Same for a store link added to an app that is already on the live server:
 * the id is listed here, and the server copies storeUrl/storeLabel over once.
 */
export const appStoreAdditions = ["app1"];

/** Same for a store link added to a book that is already on the live server. */
export const bookStoreAdditions = ["b1"];

export const seedVideos: VideoItem[] = [
  {
    id: "v1",
    title: "Mohammad Nahidur Rahman Polash — Intro",
    youtubeId: "",
    file: "/media/intro.mp4",
    poster: "/gallery/photo-19.jpg",
    date: "2026-07-30",
  },
];

export const seedReels: ReelItem[] = [
  {
    id: "r1",
    title: "TikTok — @mohammadnahidurra03",
    platform: "tiktok",
    url: "https://www.tiktok.com/@mohammadnahidurra03",
    thumb: "/gallery/photo-05.jpg",
    file: "",
  },
  {
    id: "r2",
    title: "TikTok — short clips",
    platform: "tiktok",
    url: "https://vm.tiktok.com/ZS9N44cRDJ8ew-PjGdT/",
    thumb: "/gallery/photo-03.jpg",
    file: "",
  },
  {
    id: "r3",
    title: "Likee video",
    platform: "likee",
    url: "https://l.likee.video/p/iWmSJD",
    thumb: "/gallery/photo-07.jpg",
    file: "",
  },
  {
    id: "r4",
    title: "Instagram profile",
    platform: "instagram",
    url: "https://www.instagram.com/moha.mmadnahidurrahmanpolash",
    thumb: "/gallery/photo-02.jpg",
    file: "",
  },
];

export const seedNews: NewsItem[] = [
  {
    id: "n1",
    title:
      "Bangladeshi Safety Officer Mohammad Nahidur Rahman Polash Promotes Workplace Safety Through YouTube",
    source: "The Bengalee",
    date: "2026-04-30",
    url: BOOK_URL,
    image: "/gallery/photo-47.jpg",
    excerpt:
      "The Bengalee features Chattogram-based Safety Officer Mohammad Nahidur Rahman Polash and the workplace-safety awareness content he publishes on YouTube.",
  },
];
