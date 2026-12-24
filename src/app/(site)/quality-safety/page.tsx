import type { Metadata } from "next";
import { QualityPage } from "@/components/quality3/QualityPage";

export const metadata: Metadata = {
  title: "Electrical Testing, Quality & Safety",
  description: "How Marriotz tests transformers, HT cables, panels and earthing before power goes on: megger, BDV, relay and earth resistance tests, plus safety on site.",
};

export default function Page() {
  return <QualityPage />;
}
