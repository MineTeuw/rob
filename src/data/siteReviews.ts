// Real customer reviews captured from the public reviews page of the reference site.
export type SiteReview = {
  id: number;
  name: string;
  verified: boolean;
  datetime: string;
  when: string;
  stars: number;
  product: string;
  text: string;
  color: string;
};

export const siteReviewSummary = {
  average: "4.8",
  total: 343,
  breakdown: [
    { stars: 5, count: 296, width: "86%" },
    { stars: 4, count: 24, width: "7%" },
    { stars: 3, count: 19, width: "6%" },
    { stars: 2, count: 0, width: "0%" },
    { stars: 1, count: 4, width: "1%" },
  ],
  recommend: 93,
  verifiedText: "Only people who bought the product can review it",
};

/** Product variants offered in the "Filter by product" select (name + review count). */
export const reviewProductOptions: { value: string; label: string; count: number }[] = [
  { value: "p1", label: "ROB RUN External 1 Day", count: 108 },
  { value: "p2", label: "ROB RUN External 3 Day", count: 102 },
  { value: "p3", label: "ROB RUN External 1 Week", count: 79 },
  { value: "p4", label: "ROB RUN External 1 Month", count: 44 },
  { value: "p5", label: "ROB RUN External Lifetime", count: 10 },
];

export const siteReviews: SiteReview[] = [
  {
    "id": 1,
    "name": "UGAboy",
    "verified": true,
    "datetime": "2026-12-23T20:11:01Z",
    "when": "59 minutes ago",
    "stars": 5,
    "product": "ROB RUN External 3 Day",
    "text": "W cheat. only time i got banned is when i decided to full rage out. i had 400+ hours no ban until i went full rage. just use recommended settings and you will be fine.",
    "color": "#6283c4"
  },
  {
    "id": 2,
    "name": "goatturtlz",
    "verified": true,
    "datetime": "2026-12-23T19:18:53Z",
    "when": "1 hour ago",
    "stars": 5,
    "product": "ROB RUN External 1 Day",
    "text": "Using 0.27 smoothing for 3.7hrs so far and no ban yet",
    "color": "#626fc4"
  },
  {
    "id": 5,
    "name": "asher312",
    "verified": true,
    "datetime": "2026-12-23T06:13:39Z",
    "when": "14 hours ago",
    "stars": 5,
    "product": "ROB RUN External 1 Week",
    "text": "nice cheat",
    "color": "#c47362"
  },
  {
    "id": 6,
    "name": "pelegro122",
    "verified": true,
    "datetime": "2026-12-23T04:57:50Z",
    "when": "16 hours ago",
    "stars": 5,
    "product": "ROB RUN External 1 Month",
    "text": "BEST CHEAT",
    "color": "#c4b662"
  },
  {
    "id": 7,
    "name": "sxftyxx",
    "verified": true,
    "datetime": "2026-12-23T02:03:24Z",
    "when": "19 hours ago",
    "stars": 5,
    "product": "ROB RUN External 3 Day",
    "text": "10/10 Cheat u wont get hdwi banned so just make new steam acc u can also just put aimbot on 0.70 so u wont get banned at all :)",
    "color": "#62c481"
  },
  {
    "id": 8,
    "name": "Edison Baba",
    "verified": true,
    "datetime": "2026-12-23T01:51:00Z",
    "when": "19 hours ago",
    "stars": 5,
    "product": "ROB RUN External 1 Week",
    "text": "nice cheat",
    "color": "#6277c4"
  },
  {
    "id": 9,
    "name": "naukaaa",
    "verified": true,
    "datetime": "2026-12-22T20:35:34Z",
    "when": "Yesterday at 20:35",
    "stars": 5,
    "product": "ROB RUN External 1 Day",
    "text": "the best in the world",
    "color": "#62c47f"
  },
  {
    "id": 10,
    "name": "derkkkk",
    "verified": true,
    "datetime": "2026-12-22T19:48:05Z",
    "when": "Yesterday at 19:48",
    "stars": 5,
    "product": "ROB RUN External 3 Day",
    "text": "dasdasdasdasd",
    "color": "#6b62c4"
  },
  {
    "id": 11,
    "name": "mokhtar ahmedddd",
    "verified": true,
    "datetime": "2026-12-22T19:25:32Z",
    "when": "Yesterday at 19:25",
    "stars": 5,
    "product": "ROB RUN External Lifetime",
    "text": "Its very very nice ❤️‍🔥❤️‍🔥",
    "color": "#62c480"
  },
  {
    "id": 12,
    "name": "Hako.0sa",
    "verified": true,
    "datetime": "2026-12-22T19:12:32Z",
    "when": "Yesterday at 19:12",
    "stars": 5,
    "product": "ROB RUN External 1 Week",
    "text": "good cheat",
    "color": "#c3c462"
  },
  {
    "id": 14,
    "name": "zackyboi67",
    "verified": true,
    "datetime": "2026-12-22T18:10:19Z",
    "when": "Yesterday at 18:10",
    "stars": 5,
    "product": "ROB RUN External 1 Day",
    "text": "I have used many cheats in my day and this menu is a mixture of all good parts without the bad parts. I love these cheats so much. It makes rob run feel funner than og fortninte",
    "color": "#6289c4"
  },
  {
    "id": 15,
    "name": "ffrancesco3456",
    "verified": true,
    "datetime": "2026-12-22T18:08:54Z",
    "when": "Yesterday at 18:08",
    "stars": 5,
    "product": "ROB RUN External 1 Day",
    "text": "c36d79ef00-2a32435046-RobRunEXT",
    "color": "#9bc462"
  },
  {
    "id": 16,
    "name": "Fe3",
    "verified": true,
    "datetime": "2026-12-22T18:01:15Z",
    "when": "Yesterday at 18:01",
    "stars": 3,
    "product": "ROB RUN External 1 Week",
    "text": "The cheat works great overall. I've been playing for 2 days straight with zero bans so far. Everything does what it's supposed to. My only real complaint is the menu—the visual design feels a bit clunky and could use a UI overhaul to make it more user-friendly. Fix that, and it's a solid 10/10.",
    "color": "#6286c4"
  },
  {
    "id": 17,
    "name": "Lec_1",
    "verified": true,
    "datetime": "2026-12-22T13:02:49Z",
    "when": "Yesterday at 13:02",
    "stars": 5,
    "product": "ROB RUN External 1 Day",
    "text": "Very good cheat for robrun.",
    "color": "#c4b962"
  },
  {
    "id": 22,
    "name": "Galaxy_X",
    "verified": true,
    "datetime": "2026-12-22T04:43:23Z",
    "when": "Yesterday at 04:43",
    "stars": 5,
    "product": "ROB RUN External 3 Day",
    "text": "Great Cheat",
    "color": "#6283c4"
  },
  {
    "id": 23,
    "name": "n0stics_x",
    "verified": true,
    "datetime": "2026-12-22T03:10:20Z",
    "when": "Yesterday at 03:10",
    "stars": 5,
    "product": "ROB RUN External 1 Day",
    "text": "its good and nice",
    "color": "#c47662"
  },
  {
    "id": 24,
    "name": "TNT123",
    "verified": true,
    "datetime": "2026-12-22T01:24:09Z",
    "when": "Yesterday at 01:24",
    "stars": 5,
    "product": "ROB RUN External 1 Week",
    "text": "Very easy and simple to use.",
    "color": "#c4b162"
  },
  {
    "id": 25,
    "name": "Wings",
    "verified": true,
    "datetime": "2026-12-21T13:42:33Z",
    "when": "Monday at 13:42",
    "stars": 5,
    "product": "ROB RUN External 1 Day",
    "text": "never have done this before but its bad ass and fun, if ya cant beat them join them and thats why we are all here",
    "color": "#62c48a"
  },
  {
    "id": 26,
    "name": "Noah333",
    "verified": true,
    "datetime": "2026-12-21T04:13:12Z",
    "when": "Monday at 04:13",
    "stars": 5,
    "product": "ROB RUN External 3 Day",
    "text": "you should add car skin",
    "color": "#c3c462"
  },
  {
    "id": 27,
    "name": "soozi",
    "verified": true,
    "datetime": "2026-12-21T00:26:00Z",
    "when": "Monday at 00:26",
    "stars": 5,
    "product": "ROB RUN External 1 Month",
    "text": "good stuff, slap the game so hard",
    "color": "#9dc462"
  },
  {
    "id": 28,
    "name": "nomercy89",
    "verified": true,
    "datetime": "2026-12-21T00:03:52Z",
    "when": "Monday at 00:03",
    "stars": 5,
    "product": "ROB RUN External 1 Day",
    "text": "Perfect cheese",
    "color": "#c46a62"
  },
  {
    "id": 29,
    "name": "Mathismlt",
    "verified": true,
    "datetime": "2026-12-20T23:37:20Z",
    "when": "Sunday at 23:37",
    "stars": 5,
    "product": "ROB RUN External 1 Month",
    "text": "good cheat",
    "color": "#9cc462"
  },
  {
    "id": 30,
    "name": "fane",
    "verified": true,
    "datetime": "2026-12-20T23:13:59Z",
    "when": "Sunday at 23:13",
    "stars": 5,
    "product": "ROB RUN External 1 Week",
    "text": "best seller",
    "color": "#62c466"
  },
  {
    "id": 31,
    "name": "rizzler",
    "verified": true,
    "datetime": "2026-12-20T22:07:03Z",
    "when": "Sunday at 22:07",
    "stars": 5,
    "product": "ROB RUN External 1 Day",
    "text": "I used it for about 10 hours without a ban, the menu needs improvement because its hard to find stuff but the fact that you can import a friends config is very good and saved me a lot of time.",
    "color": "#62c475"
  },
  {
    "id": 33,
    "name": "kcpfake",
    "verified": true,
    "datetime": "2026-12-20T01:21:36Z",
    "when": "Sunday at 01:21",
    "stars": 3,
    "product": "ROB RUN External 3 Day",
    "text": "got banned very fast, others cheats were more effective",
    "color": "#6ec462"
  },
  {
    "id": 34,
    "name": "D3rPumb4",
    "verified": true,
    "datetime": "2026-12-18T19:22:58Z",
    "when": "Friday at 19:22",
    "stars": 3,
    "product": "ROB RUN External 1 Week",
    "text": "Was nice while it lasted, got banned after a week.",
    "color": "#6265c4"
  },
  {
    "id": 37,
    "name": "Runtzz",
    "verified": true,
    "datetime": "2026-12-16T16:08:39Z",
    "when": "December 16",
    "stars": 3,
    "product": "ROB RUN External 3 Day",
    "text": "mods doesnt like to update discord to let us know when there is an issue so at times i load in and get banned, responses are also little to none, most the time i have no idea whats goin on and have to rely on other customers for support. other than that 3/5 as most options doesnt work how they say it does",
    "color": "#c46d62"
  },
  {
    "id": 38,
    "name": "Runtzz",
    "verified": true,
    "datetime": "2026-12-16T16:08:06Z",
    "when": "December 16",
    "stars": 3,
    "product": "ROB RUN External 1 Week",
    "text": "mods doesnt like to update discord to let us know when there is an issue so at times i load in and get banned, responses are also little to none, most the time i have no idea whats goin on and have to rely on other customers for support, 3/5 as most options doesnt work how they say it does",
    "color": "#c46d62"
  },
  {
    "id": 41,
    "name": "Ernest",
    "verified": true,
    "datetime": "2026-12-14T15:18:41Z",
    "when": "December 14",
    "stars": 3,
    "product": "ROB RUN External 1 Day",
    "text": "I got ban quickly and i didn t user any aimbot services just esp i got banned like in 2 hours and i was legit cheating",
    "color": "#6271c4"
  },
  {
    "id": 42,
    "name": "marcelprkp",
    "verified": true,
    "datetime": "2026-12-13T18:43:50Z",
    "when": "December 13",
    "stars": 3,
    "product": "ROB RUN External 3 Day",
    "text": "got banned after 30h i think bc i turned too much aimbot but with good aimbot settings i think its not bannable",
    "color": "#c4a262"
  },
  {
    "id": 43,
    "name": "chakasnke",
    "verified": true,
    "datetime": "2026-12-13T01:29:59Z",
    "when": "December 13",
    "stars": 3,
    "product": "ROB RUN External 1 Month",
    "text": "Groodbut I wish you could whitelist certain people from aimbot/silent aim since I lock onto my clan members",
    "color": "#627ac4"
  },
  {
    "id": 45,
    "name": "bertlad",
    "verified": true,
    "datetime": "2026-12-10T01:13:11Z",
    "when": "December 10",
    "stars": 3,
    "product": "ROB RUN External 3 Day",
    "text": "features work, never used aim sadly got banned made new accounts they just get banned would buy the spoofer just don't trust them. Cheats did work not sure why I got banned",
    "color": "#6284c4"
  },
  {
    "id": 46,
    "name": "tymcio szef",
    "verified": true,
    "datetime": "2026-12-08T21:29:29Z",
    "when": "December 8",
    "stars": 3,
    "product": "ROB RUN External 1 Day",
    "text": "good sdawdsad",
    "color": "#c47a62"
  },
  {
    "id": 50,
    "name": "boe",
    "verified": true,
    "datetime": "2026-11-30T07:19:35Z",
    "when": "November 30",
    "stars": 1,
    "product": "ROB RUN External 1 Day",
    "text": "link to first file not working",
    "color": "#c46273"
  },
  {
    "id": 51,
    "name": "green",
    "verified": true,
    "datetime": "2026-11-29T02:55:15Z",
    "when": "November 29",
    "stars": 1,
    "product": "ROB RUN External 1 Day",
    "text": "does not work at all",
    "color": "#c47162"
  },
  {
    "id": 52,
    "name": "mny",
    "verified": true,
    "datetime": "2026-11-19T17:32:27Z",
    "when": "November 19",
    "stars": 5,
    "product": "ROB RUN External 1 Week",
    "text": "WWWWWWWWWW",
    "color": "#c4bc62"
  },
  {
    "id": 53,
    "name": "minntyy",
    "verified": true,
    "datetime": "2026-11-15T11:53:35Z",
    "when": "November 15",
    "stars": 5,
    "product": "ROB RUN External 1 Month",
    "text": "THE BEST CHEAT",
    "color": "#c4a562"
  },
  {
    "id": 54,
    "name": "dalbajkobas",
    "verified": true,
    "datetime": "2026-11-14T14:26:42Z",
    "when": "November 14",
    "stars": 5,
    "product": "ROB RUN External 3 Day",
    "text": "very fast support",
    "color": "#6264c4"
  }
];
