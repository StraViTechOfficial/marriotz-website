import type { Metadata } from "next";
import { QualityPage } from "@/components/quality3/QualityPage";

export const metadata: Metadata = {
  title: "Quality & Safety | Marriotz Electromech & Engineering Projects",
  description: "The tests every transformer, cable, panel and earthing system goes through, the checks before charging, safety on site and the documents handed over.",
};

export default function Page() {
  return <QualityPage />;
}
