// Status board data and update timeline captured from the public status page of the reference site.
export type StatusTone = "undetected" | "testing" | "maintenance" | "down";

export type StatusProduct = {
  slug: string;
  name: string;
  category: string;
  image: string;
  tone: StatusTone;
  label: string;
  /** 30 daily bars, oldest first. Empty note = no incident. */
  days: { day: string; tone: StatusTone; label: string; note: string }[];
};

export type StatusUpdate = {
  product: string;
  slug: string;
  image: string;
  datetime: string;
  when: string;
  text: string;
  tags: string[];
  timestamp: number;
};

function days(count: number, endISO: string): StatusProduct["days"] {
  const end = new Date(endISO + "T00:00:00Z");
  const out: StatusProduct["days"] = [];
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(end.getTime() - i * 86400000);
    const day = d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
    out.push({ day, tone: "undetected", label: "Undetected", note: "" });
  }
  return out;
}

export const statusProducts: StatusProduct[] = [
{
    slug: "rob-run-external-cheat",
    name: "ROB RUN External",
    category: "ROB RUN Cheats",
    image: "/images/products/rob-run-external.jpg",
    tone: "undetected",
    label: "Undetected",
    days: days(30, "2026-12-23"),
  },
];

export const statusUpdates: StatusUpdate[] = [
{
    "product": "Rob Run External",
    "slug": "rob-run-external-cheat",
    "image": "/images/products/rob-run-external.jpg",
    "datetime": "2026-12-22T20:20:13Z",
    "when": "Yesterday at 20:20",
    "text": "Updated for latest game version",
    "tags": [
      "+5 Hours Compensation"
    ],
    "timestamp": 1797970813
  },
{
    "product": "ROB RUN External",
    "slug": "rob-run-external-cheat",
    "image": "/images/products/rob-run-external.jpg",
    "datetime": "2026-12-19T04:29:29Z",
    "when": "Saturday at 04:29",
    "text": "Added preview loot feature to see hidden items before they are revealed.",
    "tags": [],
    "timestamp": 1797654569
  },
];
