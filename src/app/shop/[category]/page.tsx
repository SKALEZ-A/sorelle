import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NewsletterStrip } from "@/components/shop/NewsletterStrip";
import { ShopHero } from "@/components/shop/ShopHero";
import { ShopView } from "@/components/shop/ShopView";
import { categories, getCategory } from "@/lib/site";

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  return { title: getCategory(category)?.name ?? "Shop" };
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  return (
    <>
      <ShopHero eyebrow={`Shop ${category.name}`} />
      <ShopView key={category.slug} initialCategory={category.slug} />
      <NewsletterStrip />
    </>
  );
}
