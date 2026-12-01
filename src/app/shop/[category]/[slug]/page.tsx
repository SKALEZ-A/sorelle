import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { ProductAccordion } from "@/components/product/ProductAccordion";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductInfo } from "@/components/product/ProductInfo";
import { RelatedProducts } from "@/components/product/RelatedProducts";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { SloganStrip } from "@/components/ui/SloganStrip";
import { TrustStrip } from "@/components/ui/TrustStrip";
import { getProductBySlugFrontend, getRelatedProductsFrontend, fallbackProducts } from "@/lib/products-db";
import { getCategory, siteConfig } from "@/lib/site";

type Props = { params: Promise<{ category: string; slug: string }> };

export const dynamicParams = true;

const trustItems = [
  { Icon: ShieldCheck, title: "Secure Payment", subtitle: "Your information is safe" },
  { Icon: RotateCcw, title: "Easy Returns", subtitle: "Hassle-free within 7 days" },
  { Icon: Truck, title: "Fast Shipping", subtitle: "Track your order" },
];

export function generateStaticParams() {
  return fallbackProducts.map((p) => ({ category: p.categorySlug, slug: p.slug }));
}

async function getPageData(params: Props["params"]) {
  const { category, slug } = await params;
  const product = await getProductBySlugFrontend(slug);
  if (!product || product.categorySlug !== category) notFound();
  return { product, category: getCategory(category) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { product } = await getPageData(params);
  return { title: product.name, description: product.description };
}

export default async function ProductPage({ params }: Props) {
  const { product, category } = await getPageData(params);

  return (
    <>
      <Container className="py-6 sm:py-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/shop" },
            ...(category ? [{ label: category.name, href: `/shop/${category.slug}` }] : []),
            { label: product.name },
          ]}
        />

        <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12">
          <ProductGallery images={product.images} name={product.name} />
          <ProductInfo product={product} categoryName={category?.name} />
        </div>

        <TrustStrip items={trustItems} className="mt-12" />

        <ProductAccordion
          className="mt-6"
          items={[
            {
              title: "Product Details",
              content: (
                <ul className="space-y-3">
                  {product.details?.map((d) => (
                    <li key={d.label}>
                      <span className="font-medium text-cocoa-900">{d.label}:</span> {d.value}
                    </li>
                  ))}
                </ul>
              ),
            },
            {
              title: "Shipping & Returns",
              content: (
                <ul className="space-y-3">
                  {siteConfig.shippingReturns.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              ),
            },
          ]}
        />

        <RelatedProducts
          products={await getRelatedProductsFrontend(product)}
          viewAllHref={category ? `/shop/${category.slug}` : "/shop"}
        />
      </Container>
      <div className="mt-14">
        <SloganStrip />
      </div>
    </>
  );
}
