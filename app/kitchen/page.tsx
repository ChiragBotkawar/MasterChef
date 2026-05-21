import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { KitchenWorkbench } from "@/components/kitchen/kitchen-workbench";

export const metadata: Metadata = {
  title: "Kitchen",
  description: "Generate smart recipe recommendations from your available ingredients."
};

export default function KitchenPage() {
  return (
    <main className="surface-grid min-h-screen px-4 pb-16 pt-28">
      <SiteHeader />
      <KitchenWorkbench />
    </main>
  );
}
