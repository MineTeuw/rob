import type { Metadata } from "next";
import BlogHub from "./BlogHub";
import "./blog-hub.css";

export const metadata: Metadata = {
  title: "Blogs & Guides",
  description:
    "RobRunCheats blogs and guides: setup help, feature explainers and quick fixes for the ROB RUN external cheat.",
};

export default function BlogsPage() {
  return (
    <main id="main">
      <div id="ipsLayout_mainArea">
        <div className="wrap" style={{ paddingBottom: 72 }}>
          <BlogHub />
        </div>
      </div>
    </main>
  );
}
