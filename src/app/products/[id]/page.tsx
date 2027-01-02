import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductPage, productMetadata } from "@/components/product-page";
import { KINDS, getProduct } from "@/lib/products";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return KINDS.product.items.map((p) => ({ id: p.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct("product", (await params).id);
  return product ? productMetadata(product) : {};
}

export default async function Page({ params }: Props) {
  const product = getProduct("product", (await params).id);
  if (!product) notFound();
  return <ProductPage product={product} />;
}
