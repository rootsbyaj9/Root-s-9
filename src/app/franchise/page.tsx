import FranchiseClient from "@/components/sections/franchise/FranchiseClient";
import type { Metadata } from "next";
import { client } from "@/sanity/client";
import { getFranchisePageQuery } from "@/sanity/lib/queries";

export const metadata: Metadata = {
  title: "Franchise Opportunity | Root's The Family Salon",
  description:
    "Own a Root's The Family Salon franchise in Hyderabad or beyond. ₹15L to ₹30L investment, 12 to 18 month break-even, full training and support.",
};

export const revalidate = 60;

export default async function FranchisePage() {
  const franchiseData = await client?.fetch(getFranchisePageQuery).catch(() => null) ?? {};

  return (
    <main className="min-h-screen">
      <FranchiseClient cmsData={franchiseData} />
    </main>
  );
}
