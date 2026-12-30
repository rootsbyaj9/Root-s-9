import type { Metadata } from 'next';
import TransformationsClient from '@/components/sections/transformations/TransformationsClient';
import { client } from '@/sanity/client';
import { getTransformationsQuery } from '@/sanity/lib/queries';

export const metadata: Metadata = {
  title: "Client Results Gallery | Root's The Family Salon Hyderabad",
  description:
    "Browse real client results from Root's The Family Salon: hair colour, balayage, facials, bridal makeovers and fine-line tattoos in Hyderabad.",
  openGraph: {
    title: "Client Results Gallery | Root's The Family Salon",
    description:
      "Real client results across hair, skin, bridal and tattoo services at Root's The Family Salon.",
    type: 'website',
  },
};

export const revalidate = 60;

export default async function TransformationsPage() {
  const transformations = await client?.fetch(getTransformationsQuery).catch(() => null) ?? [];

  return (
    <>
      <TransformationsClient cmsTransformations={transformations} />
    </>
  );
}

