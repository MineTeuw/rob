import type { Metadata } from "next";
import "./status.css";
import StatusClient from "@/components/StatusClient";

export const metadata: Metadata = {
  title: "Product status",
  description:
    "Check the current status of the RobRunCheats ROB RUN product, including availability, maintenance, and development updates.",
};

export default function StatusPage() {
  return (
    <main id="main">
      <div id="ipsLayout_mainArea">
        <StatusClient />
      </div>
    </main>
  );
}
