export type Quote = {
  name: string;
  product: string;
  when: string;
  text: string;
  stars: number;
  color: string;
};

/** "Their words. Not ours." carousel on the home page (reference site snapshot). */
export const homeQuotes: Quote[] = [
  {
      name: "UGAboy",
      product: "ROB RUN External 3 Day",
      when: "55 minutes ago",
      text: "W cheat. only time i got banned is when i decided to full rage out. i had 400+ hours no ban until i went full rage. just use recommended settings and you will be fine.",
      stars: 5,
      color: "#6283c4",
    },
  {
      name: "goatturtlz",
      product: "ROB RUN External 1 Day",
      when: "1 hour ago",
      text: "Using 0.27 smoothing for 3.7hrs so far and no ban yet",
      stars: 5,
      color: "#626fc4",
    },
  {
      name: "asher312",
      product: "ROB RUN External 1 Week",
      when: "14 hours ago",
      text: "nice cheat",
      stars: 5,
      color: "#c47362",
    },
  {
      name: "pelegro122",
      product: "ROB RUN External 1 Month",
      when: "16 hours ago",
      text: "BEST CHEAT",
      stars: 5,
      color: "#c4b662",
    },
];

/** Initial-letter avatar as an inline SVG data URI (same approach as the reference site). */
export function avatarDataUri(name: string, color: string): string {
  const letter = (name.trim()[0] || "?").toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" style="background:${color}"><g><text text-anchor="middle" dy=".35em" x="512" y="512" fill="#ffffff" font-size="700" font-family="-apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif">${letter}</text></g></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
