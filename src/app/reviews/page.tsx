import type { Metadata } from "next";
import "./dx.css";
import "./reviews.css";
import ReviewsClient from "@/components/ReviewsClient";

export const metadata: Metadata = {
  title: "Customer reviews",
  description:
    "Read real RobRunCheats reviews from ROB RUN customers. Explore feedback on cheat performance, features, reliability, and support.",
};

export default function ReviewsPage() {
  return (
    <main id="main">
      <div id="ipsLayout_mainArea">
        <ReviewsClient />
      </div>
    </main>
  );
}
