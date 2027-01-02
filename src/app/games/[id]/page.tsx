import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductPage, productMetadata } from "@/components/product-page";
import { KINDS, getProduct } from "@/lib/products";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return KINDS.game.items.map((p) => ({ id: p.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const game = getProduct("game", (await params).id);
  return game ? productMetadata(game) : {};
}

export default async function Page({ params }: Props) {
  const game = getProduct("game", (await params).id);
  if (!game) notFound();
  return <ProductPage product={game} />;
}
